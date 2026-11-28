import { describe, expect, it } from 'vitest';
import {
  changeQuestionnaireSize,
  getNextUnansweredIndex,
  getQuestionnaireCorpus,
  getQuestionnaireQuestions,
} from './questionnaire';
import { calculateComparison, getActorCoverage, getQuestionPosition, isEligiblePosition } from './scoring';
import {
  clearSession,
  createEmptySession,
  formatSessionExport,
  LEGACY_SESSION_STORAGE_KEY,
  migrateLegacySession,
  parseSession,
  readSession,
  saveSession,
  SESSION_RECOVERY_STORAGE_KEY,
  SESSION_STORAGE_KEY,
} from './session';
import { LEGACY_CORPUS_VERSION, LEGACY_QUESTION_STATEMENTS } from './legacy';
import type { Answers, Corpus, Position, QuestionnaireSize, StorageLike } from './types';

/** Synthetic issues and actors only; this fixture makes no real political claim. */
function bankFixture(): Corpus {
  const topics = ['a', 'b', 'c', 'd', 'e'].map((id) => ({
    id, title: `Thème ${id}`, shortTitle: id, description: 'Fixture', color: '#123456',
  }));
  const families = Array.from({ length: 6 }, (_, ordinal) => topics.map((topic) => ({
    id: `${topic.id}-${ordinal}`, topicId: topic.id, title: `Enjeu ${topic.id}-${ordinal}`, description: 'Fixture',
  }))).flat();
  const questions = ([30, 60, 90] as QuestionnaireSize[]).flatMap((tier) => families.map((family) => ({
    id: `${family.id}-${tier}`,
    topicId: family.topicId,
    familyId: family.id,
    tier,
    kind: tier === 90 ? 'application' as const : tier === 60 ? 'tradeoff' as const : 'principle' as const,
    statement: `Proposition de test ${family.id}-${tier}`,
    context: 'Fixture', tradeoff: 'Fixture',
  })));
  const actors = ['alpha', 'beta'].map((id) => ({
    id, name: `Acteur fictif ${id}`, shortName: id, kind: 'party' as const, color: '#123456', description: 'Fixture',
  }));
  const positions: Position[] = actors.flatMap((actor) => questions.map((question) => ({
    actorId: actor.id,
    questionId: question.id,
    value: actor.id === 'alpha' ? 1 : -1,
    status: 'supported',
    reviewStatus: 'assistant-reviewed',
    mappingKind: 'direct',
    rationale: 'Fictitious explicit statement for the fixture.',
    sourceIds: ['source'], summary: 'Fixture', locator: 'Fixture',
  })));
  return {
    version: '0.3.0-preview', checkedAt: '2026-11-28', researchCutoff: '2026-11-28', reviewStatus: 'Fixture',
    topics, families, questions, actors, positions,
    sources: [{ id: 'source', title: 'Synthetic source', url: 'https://example.org/synthetic', publisher: 'Fixture', documentDate: null, checkedAt: '2026-11-28', kind: 'synthetic' }],
  };
}

function allAnswers(corpus: Corpus, value: Answers[string] = 1): Answers {
  return Object.fromEntries(corpus.questions.map((question) => [question.id, value]));
}

function memoryStorage(): StorageLike & { values: Map<string, string> } {
  const values = new Map<string, string>();
  return {
    values,
    getItem: (key) => values.get(key) ?? null,
    setItem: (key, value) => { values.set(key, value); },
    removeItem: (key) => { values.delete(key); },
  };
}

function replaceQuestion(corpus: Corpus, index: number, id: string, statement: string) {
  const oldId = corpus.questions[index].id;
  corpus.questions[index] = { ...corpus.questions[index], id, statement };
  corpus.positions.forEach((position) => { if (position.questionId === oldId) position.questionId = id; });
}

function legacyValue(overrides: Record<string, unknown> = {}) {
  return {
    schemaVersion: 1,
    corpusVersion: LEGACY_CORPUS_VERSION,
    answers: { E01: 0.5, E02: null },
    selectedActorIds: ['alpha', 'beta'],
    priorityTopicIds: ['a'],
    currentQuestion: 19,
    updatedAt: '2026-11-28T15:00:00.000Z',
    ...overrides,
  };
}

describe('nested questionnaires and retained answers', () => {
  it('returns ordered 30/60/90 prefixes and scopes evidence to the chosen path', () => {
    const corpus = bankFixture();
    const short = getQuestionnaireQuestions(corpus, 30);
    const medium = getQuestionnaireQuestions(corpus, 60);
    const full = getQuestionnaireQuestions(corpus, 90);
    expect(short).toHaveLength(30);
    expect(medium).toHaveLength(60);
    expect(full).toHaveLength(90);
    expect(medium.slice(0, 30)).toEqual(short);
    expect(full.slice(0, 60)).toEqual(medium);
    const active = getQuestionnaireCorpus(corpus, 30);
    expect(active.positions).toHaveLength(60);
    expect(active.positions.every((position) => short.some((question) => question.id === position.questionId))).toBe(true);
    expect(getActorCoverage(active, 'alpha').eligibleCount).toBe(30);
    expect(getActorCoverage(active, 'alpha').totalQuestions).toBe(30);
    expect(corpus.questions).toHaveLength(90);
  });

  it('retains answers outside the shortened path but does not score them there', () => {
    const corpus = bankFixture();
    const session = createEmptySession(corpus, ['alpha', 'beta'], 90);
    session.answers = allAnswers(corpus, 1);
    const short = changeQuestionnaireSize(corpus, session, 30);
    expect(short.answers).toEqual(session.answers);
    expect(parseSession(short, corpus).status).toBe('ok');
    const report = calculateComparison(getQuestionnaireCorpus(corpus, 30), short.answers, short.selectedActorIds);
    expect(report.answeredCount).toBe(30);
    expect(report.commonQuestionIds).toHaveLength(30);
    expect(changeQuestionnaireSize(corpus, short, 90).answers).toEqual(session.answers);
  });

  it('resumes an extended path at its first unvisited item and respects deliberate skips', () => {
    const corpus = bankFixture();
    const session = createEmptySession(corpus);
    session.answers = allAnswers(getQuestionnaireCorpus(corpus, 30), null);
    session.currentQuestion = 29;
    const medium = changeQuestionnaireSize(corpus, session, 60);
    expect(medium.currentQuestion).toBe(30);
    expect(medium.answers).toEqual(session.answers);
    expect(getNextUnansweredIndex(corpus, allAnswers(corpus), 90)).toBe(0);
    expect(changeQuestionnaireSize(corpus, medium, 60)).toBe(medium);
  });

  it.each([30, 60, 90] as const)('validates the current index against the %i-question path', (size) => {
    const corpus = bankFixture();
    const session = createEmptySession(corpus, [], size);
    session.currentQuestion = size - 1;
    expect(parseSession(session, corpus).status).toBe('ok');
    session.currentQuestion = size;
    expect(parseSession(session, corpus).status).toBe('invalid');
  });

  it('exports inactive retained responses with explicit scope and issue metadata', () => {
    const corpus = bankFixture();
    const session = createEmptySession(corpus);
    session.answers = { [corpus.questions[0].id]: 0, [corpus.questions[60].id]: null };
    const exported = JSON.parse(formatSessionExport(corpus, session));
    expect(exported.questionnaireSize).toBe(30);
    expect(exported.activeQuestionIds).toHaveLength(30);
    expect(exported.answerRecords).toEqual([
      { questionId: corpus.questions[0].id, value: 0, active: true },
      { questionId: corpus.questions[60].id, value: null, active: false },
    ]);
    expect(exported.questions[60]).toMatchObject({ kind: 'application', tier: 90, familyId: 'a-0', active: false });
  });
});

describe('family-balanced evidence scoring', () => {
  it('does not increase an issue’s influence merely by repeating the same answered angle', () => {
    const corpus = bankFixture();
    const responses = allAnswers(corpus, 0);
    responses['a-0-30'] = 1;
    responses['a-0-60'] = 1;
    responses['a-0-90'] = 1;
    // Other a-family questions are available only once, creating an unbalanced item count.
    const uneven = { ...corpus, questions: corpus.questions.filter((question) => question.tier === 30 || question.familyId === 'a-0') };
    const once = getQuestionnaireCorpus(corpus, 30);
    const original = calculateComparison(once, responses, ['alpha', 'beta']);
    const repeated = calculateComparison(uneven, responses, ['alpha', 'beta']);
    expect(repeated.results.map((result) => result.score)).toEqual(original.results.map((result) => result.score));
    const a = repeated.results[0].themeScores.find((theme) => theme.topicId === 'a')!;
    expect(a.count).toBe(8);
    expect(a.familyCount).toBe(6);
    expect(a.familyScores.find((family) => family.familyId === 'a-0')).toMatchObject({ count: 3, score: 100 });
  });

  it('does not count multiple angles of one issue toward the eight-issue breadth threshold', () => {
    const corpus = bankFixture();
    const fewIssues = new Set(corpus.families!.slice(0, 5).map((family) => family.id));
    const limited = { ...corpus, questions: corpus.questions.filter((question) => fewIssues.has(question.familyId!)) };
    const report = calculateComparison(limited, allAnswers(limited), ['alpha', 'beta']);
    expect(report.commonQuestionIds).toHaveLength(15);
    expect(report.commonFamilyIds).toHaveLength(5);
    expect(report.representedTopicIds).toHaveLength(5);
    expect(report.reasonCode).toBe('insufficient-families');
    expect(report.results.every((result) => result.score === null)).toBe(true);
    expect(report.minimumFamilies).toBe(8);
  });

  it('averages conflicting angles within an issue before averaging issues', () => {
    const corpus = bankFixture();
    const responses = allAnswers(corpus, 0);
    responses['a-0-30'] = 1;
    responses['a-0-60'] = -1;
    responses['a-0-90'] = 0;
    const report = calculateComparison(corpus, responses, ['alpha', 'beta']);
    expect(report.results.map((result) => result.score)).toEqual([50, 50]);
    expect(report.commonFamilyIds).toHaveLength(30);
  });

  it('keeps a skipped angle out of its issue average and leaves all-neutral answers neutral', () => {
    const corpus = bankFixture();
    const responses = allAnswers(corpus, 0);
    responses['a-0-30'] = null;
    const report = calculateComparison(corpus, responses, ['alpha', 'beta']);
    expect(report.results.map((result) => result.score)).toEqual([50, 50]);
    expect(report.commonQuestionIds).toHaveLength(89);
    expect(report.commonFamilyIds).toHaveLength(30);
    const a = report.results[0].themeScores.find((theme) => theme.topicId === 'a')!;
    expect(a.familyScores.find((family) => family.familyId === 'a-0')?.count).toBe(2);
  });

  it('excludes an interpretive principle bridge even if its underlying measure is documented', () => {
    const corpus = bankFixture();
    const bridge = getQuestionPosition(corpus, 'beta', 'a-0-30')!;
    bridge.mappingKind = 'interpretive';
    bridge.rationale = 'A policy instrument alone does not explicitly establish this general principle.';
    expect(isEligiblePosition(corpus, bridge)).toBe(false);
    const report = calculateComparison(corpus, allAnswers(corpus), ['alpha', 'beta']);
    expect(report.commonQuestionIds).not.toContain('a-0-30');
    expect(report.commonQuestionIds).toContain('a-0-90');
    expect(report.results[0].items.every((item) => item.questionId !== 'a-0-30')).toBe(true);
  });

  it('rejects evidence whose declared issue family belongs to another theme', () => {
    const corpus = bankFixture();
    corpus.families![0].topicId = 'b';
    expect(isEligiblePosition(corpus, getQuestionPosition(corpus, 'alpha', 'a-0-30'))).toBe(false);
  });
});

describe('safe v1 migration and recovery', () => {
  it('migrates unchanged statements, including inactive answers, without touching the original record', () => {
    const corpus = bankFixture();
    replaceQuestion(corpus, 0, 'E01', LEGACY_QUESTION_STATEMENTS.E01);
    replaceQuestion(corpus, 60, 'E02', LEGACY_QUESTION_STATEMENTS.E02);
    const storage = memoryStorage();
    const raw = JSON.stringify(legacyValue());
    storage.setItem(LEGACY_SESSION_STORAGE_KEY, raw);
    const result = readSession(corpus, storage);
    expect(result.status).toBe('migrated');
    expect(result.migratedAnswerCount).toBe(2);
    expect(result.session).toMatchObject({ schemaVersion: 2, questionnaireSize: 30, currentQuestion: 1, answers: { E01: 0.5, E02: null } });
    expect(storage.getItem(LEGACY_SESSION_STORAGE_KEY)).toBe(raw);
    expect(storage.getItem(SESSION_STORAGE_KEY)).toBeNull();
    expect(saveSession(corpus, result.session!, storage)).toBe(true);
    expect(storage.getItem(LEGACY_SESSION_STORAGE_KEY)).toBe(raw);
    expect(readSession(corpus, storage).status).toBe('ok');
  });

  it('never attaches an old answer to a changed statement with the same ID', () => {
    const corpus = bankFixture();
    replaceQuestion(corpus, 0, 'E01', 'Une nouvelle question, de sens différent.');
    replaceQuestion(corpus, 1, 'E02', LEGACY_QUESTION_STATEMENTS.E02);
    const result = migrateLegacySession(legacyValue(), corpus);
    expect(result.session?.answers).toEqual({ E02: null });
    expect(result.migratedAnswerCount).toBe(1);
  });

  it.each([
    { corpusVersion: 'unknown-old-version' },
    { schemaVersion: 7 },
    { answers: { E01: '1' } },
    { answers: { foreign: 1 } },
    { currentQuestion: 20 },
    { selectedActorIds: ['foreign'] },
    { questionnaireSize: 90 },
  ])('rejects unrecognised or invalid old shapes without deleting them: %j', (change) => {
    const corpus = bankFixture();
    const storage = memoryStorage();
    const raw = JSON.stringify(legacyValue(change));
    storage.setItem(LEGACY_SESSION_STORAGE_KEY, raw);
    expect(readSession(corpus, storage).session).toBeNull();
    expect(storage.getItem(LEGACY_SESSION_STORAGE_KEY)).toBe(raw);
  });

  it('prefers the current key and never silently falls back past an invalid current record', () => {
    const corpus = bankFixture();
    const storage = memoryStorage();
    storage.setItem(LEGACY_SESSION_STORAGE_KEY, JSON.stringify(legacyValue()));
    storage.setItem(SESSION_STORAGE_KEY, '{broken');
    expect(readSession(corpus, storage).status).toBe('invalid');
    expect(storage.getItem(SESSION_STORAGE_KEY)).toBe('{broken');
    expect(storage.getItem(SESSION_RECOVERY_STORAGE_KEY)).toBeNull();
  });

  it('preserves a rejected current record before saving a new deliberate session', () => {
    const corpus = bankFixture();
    const storage = memoryStorage();
    const raw = JSON.stringify({ ...createEmptySession(corpus), corpusVersion: 'other-edition' });
    storage.setItem(SESSION_STORAGE_KEY, raw);
    expect(readSession(corpus, storage).status).toBe('incompatible');
    expect(saveSession(corpus, createEmptySession(corpus), storage)).toBe(true);
    expect(storage.getItem(SESSION_RECOVERY_STORAGE_KEY)).toBe(raw);
    expect(readSession(corpus, storage).status).toBe('ok');
  });

  it('does not overwrite either an earlier recovery or an unbacked rejected record', () => {
    const corpus = bankFixture();
    const storage = memoryStorage();
    storage.setItem(SESSION_STORAGE_KEY, '{current broken');
    storage.setItem(SESSION_RECOVERY_STORAGE_KEY, '{earlier broken');
    expect(saveSession(corpus, createEmptySession(corpus), storage)).toBe(false);
    expect(storage.getItem(SESSION_STORAGE_KEY)).toBe('{current broken');
    expect(storage.getItem(SESSION_RECOVERY_STORAGE_KEY)).toBe('{earlier broken');
  });

  it('preserves the rejected original if quota prevents its recovery copy', () => {
    const corpus = bankFixture();
    const memory = memoryStorage();
    memory.setItem(SESSION_STORAGE_KEY, '{broken');
    const limited: StorageLike = { ...memory, setItem: (key, value) => { if (key === SESSION_RECOVERY_STORAGE_KEY) throw new Error('Quota'); memory.setItem(key, value); } };
    expect(saveSession(corpus, createEmptySession(corpus), limited)).toBe(false);
    expect(memory.getItem(SESSION_STORAGE_KEY)).toBe('{broken');
  });

  it('explicit reset removes all Repères session generations but preserves unrelated data', () => {
    const storage = memoryStorage();
    for (const key of [SESSION_STORAGE_KEY, LEGACY_SESSION_STORAGE_KEY, SESSION_RECOVERY_STORAGE_KEY, 'unrelated']) storage.setItem(key, 'value');
    expect(clearSession(storage)).toBe(true);
    expect([...storage.values.keys()]).toEqual(['unrelated']);
  });
});
