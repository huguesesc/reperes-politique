import { describe, expect, it } from 'vitest';
import { calculateComparison, getActorCoverage, getAnsweredCount, getQuestionPosition, isEligiblePosition } from './scoring';
import { clearSession, createEmptySession, formatSessionExport, loadSession, parseSession, readSession, saveSession, SESSION_STORAGE_KEY } from './session';
import type { Answers, Corpus, Position, StorageLike } from './types';

/** Deliberately fictitious actors and proposals: these fixtures assert no party position. */
function fixture(): Corpus {
  const topics = ['a', 'b', 'c'].map((id) => ({ id, title: `Thème ${id}`, shortTitle: id, description: 'Thème fictif', color: '#123456' }));
  const questions = Array.from({ length: 9 }, (_, index) => ({
    id: `q${index + 1}`, topicId: topics[Math.floor(index / 3)].id,
    statement: `Proposition fictive ${index + 1}`, context: 'Test uniquement', tradeoff: 'Test uniquement',
  }));
  const actors = ['alpha', 'beta', 'gamma', 'delta', 'epsilon'].map((id) => ({
    id, name: `Acteur fictif ${id}`, shortName: id, kind: 'party' as const, color: '#123456', description: 'Test uniquement',
  }));
  const sources = [{ id: 's1', title: 'Source fictive', url: 'https://example.org/test-fixture', publisher: 'Test', documentDate: null, checkedAt: '2026-11-28', kind: 'synthetic' }];
  const positions: Position[] = actors.flatMap((actor) => questions.map((question) => ({
    actorId: actor.id, questionId: question.id, value: actor.id === 'beta' ? -1 : 1,
    status: 'supported', sourceIds: ['s1'], summary: 'Interprétation de test', locator: 'Fixture', reviewStatus: 'assistant-reviewed',
  })));
  return { version: 'test-v1', checkedAt: '2026-11-28', researchCutoff: '2026-11-27', reviewStatus: 'synthetic fixture', topics, questions, actors, sources, positions };
}

function answers(corpus: Corpus, value: Answers[string] = 1): Answers {
  return Object.fromEntries(corpus.questions.map((question) => [question.id, value]));
}

function memoryStorage(): StorageLike & { values: Map<string, string> } {
  const values = new Map<string, string>();
  return { values, getItem: (key) => values.get(key) ?? null, setItem: (key, value) => { values.set(key, value); }, removeItem: (key) => { values.delete(key); } };
}

describe('shared-evidence comparison', () => {
  it('uses endpoint agreement of 100 and opposition of 0 without changing the item base', () => {
    const corpus = fixture();
    const report = calculateComparison(corpus, answers(corpus), ['alpha', 'beta']);
    expect(report.eligible).toBe(true);
    expect(report.results.map((result) => result.score)).toEqual([100, 0]);
    expect(report.results[0].items.map((item) => item.questionId)).toEqual(report.results[1].items.map((item) => item.questionId));
    expect(report.commonQuestionIds).toHaveLength(9);
  });

  it('treats the midpoint as a substantive mixed answer while a skip contributes nothing', () => {
    const corpus = fixture();
    const responses = answers(corpus, 0);
    responses.q1 = null;
    const report = calculateComparison(corpus, responses, ['alpha', 'beta']);
    expect(report.results.map((result) => result.score)).toEqual([50, 50]);
    expect(report.answeredCount).toBe(8);
    expect(report.skippedCount).toBe(1);
    expect(report.commonQuestionIds).not.toContain('q1');
    expect(report.commonAvailableQuestionIds).toHaveLength(9);
  });

  it('makes five-level answers a linear distance from documented endpoints', () => {
    const corpus = fixture();
    const report = calculateComparison(corpus, answers(corpus, 0.5), ['alpha', 'beta']);
    expect(report.results.map((result) => result.score)).toEqual([75, 25]);
  });

  it('removes a missing item for every selected actor, without rewarding the gap', () => {
    const corpus = fixture();
    corpus.positions = corpus.positions.filter((position) => !(position.actorId === 'beta' && position.questionId === 'q1'));
    const report = calculateComparison(corpus, answers(corpus), ['alpha', 'beta']);
    expect(report.eligible).toBe(true);
    expect(report.commonQuestionIds).toHaveLength(8);
    expect(report.commonQuestionIds).not.toContain('q1');
    expect(report.results.map((result) => result.commonCount)).toEqual([8, 8]);
    expect(report.results.map((result) => result.answeredEligibleCount)).toEqual([9, 8]);
    expect(getActorCoverage(corpus, 'beta').missingCount).toBe(1);
  });

  it.each(['conditional', 'unclear', 'historical', 'interpretive', 'midpoint', 'missing-source', 'unsafe-source', 'duplicate'] as const)(
    'excludes %s evidence and keeps sparse overall scores hidden', (caseName) => {
      const corpus = fixture();
      for (const id of ['q1', 'q2']) {
        const position = getQuestionPosition(corpus, 'beta', id)!;
        if (caseName === 'conditional' || caseName === 'unclear') position.status = caseName;
        else if (caseName === 'historical') position.reviewStatus = 'historical';
        else if (caseName === 'interpretive') position.mappingKind = 'interpretive';
        else if (caseName === 'midpoint') position.value = 0;
        else if (caseName === 'missing-source') position.sourceIds = ['missing'];
        else if (caseName === 'unsafe-source') {
          corpus.sources.push({ ...corpus.sources[0], id: `unsafe-${id}`, url: 'javascript:alert(1)' });
          position.sourceIds = [`unsafe-${id}`];
        } else corpus.positions.push({ ...position, value: 1 });
        expect(isEligiblePosition(corpus, position)).toBe(false);
      }
      const report = calculateComparison(corpus, answers(corpus), ['alpha', 'beta']);
      expect(report.eligible).toBe(false);
      expect(report.reasonCode).toBe('insufficient-families');
      expect(report.commonQuestionIds).toHaveLength(7);
      expect(report.results.every((result) => result.score === null)).toBe(true);
      expect(report.results[0].items).toHaveLength(7);
      expect(report.results[0].themeScores).toHaveLength(3);
    },
  );

  it('requires substantive breadth as well as an item count', () => {
    const corpus = fixture();
    corpus.questions.forEach((question) => { if (question.topicId === 'c') question.topicId = 'b'; });
    const report = calculateComparison(corpus, answers(corpus), ['alpha', 'beta']);
    expect(report.commonQuestionIds).toHaveLength(9);
    expect(report.reasonCode).toBe('insufficient-themes');
    expect(report.results[0].score).toBeNull();
  });

  it('averages within themes before weighting themes, even when item counts differ', () => {
    const corpus = fixture();
    // Four a-items agree; three b-items and two c-items disagree.
    corpus.questions[3].topicId = 'a';
    corpus.questions[6].topicId = 'b';
    const responses = Object.fromEntries(corpus.questions.map((question) => [question.id, question.topicId === 'a' ? 1 : -1])) as Answers;
    const plain = calculateComparison(corpus, responses, ['alpha', 'beta']);
    const prioritised = calculateComparison(corpus, responses, ['alpha', 'beta'], ['a']);
    expect(plain.results[0].score).toBeCloseTo(100 / 3);
    expect(prioritised.results[0].score).toBe(50);
    expect(prioritised.results[0].themeScores.map((topic) => topic.count)).toEqual([4, 3, 2]);
    expect(prioritised.commonQuestionIds).toEqual(plain.commonQuestionIds);
  });

  it('is invariant to actor selection order and duplicate priority IDs', () => {
    const corpus = fixture();
    const first = calculateComparison(corpus, answers(corpus, -0.5), ['alpha', 'beta'], ['a', 'a', 'b']);
    const second = calculateComparison(corpus, answers(corpus, -0.5), ['beta', 'alpha'], ['b', 'a']);
    expect(first.commonQuestionIds).toEqual(second.commonQuestionIds);
    for (const result of first.results) expect(result.score).toBe(second.results.find((item) => item.actorId === result.actorId)!.score);
  });

  it('does not silently accept an unknown actor or an oversized selection', () => {
    const corpus = fixture();
    expect(calculateComparison(corpus, answers(corpus), ['alpha', 'beta', 'foreign']).reasonCode).toBe('unknown-actor');
    const tooMany = calculateComparison(corpus, answers(corpus), corpus.actors.map((actor) => actor.id));
    expect(tooMany.reasonCode).toBe('selection');
    expect(tooMany.results.every((result) => result.score === null)).toBe(true);
  });

  it('does not count malformed or foreign answer keys', () => {
    const corpus = fixture();
    const responses = { q1: 0, q2: null, q3: 0.8, q4: '1', notInCorpus: 1 } as unknown as Answers;
    expect(getAnsweredCount(responses, corpus)).toBe(1);
    const report = calculateComparison(corpus, responses, ['alpha', 'beta']);
    expect(report.commonQuestionIds).toEqual(['q1']);
    expect(report.skippedCount).toBe(1);
  });

  it('returns an explicit useful empty state instead of NaN or an invented neutral score', () => {
    const corpus = fixture();
    const report = calculateComparison(corpus, {}, ['alpha', 'beta']);
    expect(report.reasonCode).toBe('no-answers');
    expect(report.results.map((result) => result.score)).toEqual([null, null]);
    expect(report.results[0].themeScores).toEqual([]);
  });
});

describe('local session persistence', () => {
  it('round-trips mixed, skipped and unanswered states distinctly', () => {
    const corpus = fixture();
    const storage = memoryStorage();
    const session = createEmptySession(corpus, ['alpha', 'beta']);
    session.answers = { q1: 0, q2: null, q3: -0.5 };
    session.currentQuestion = 3;
    expect(saveSession(corpus, session, storage)).toBe(true);
    const restored = loadSession(corpus, storage)!;
    expect(restored.answers).toEqual(session.answers);
    expect(Object.hasOwn(restored.answers, 'q4')).toBe(false);
    expect(restored.currentQuestion).toBe(3);
  });

  it.each([
    { schemaVersion: 3 }, { corpusVersion: 'other-version' },
  ])('rejects incompatible schema or corpus versions: %j', (change) => {
    const corpus = fixture();
    expect(parseSession({ ...createEmptySession(corpus), ...change }, corpus).status).toBe('incompatible');
  });

  it.each([
    { answers: { unknown: 1 } }, { answers: { q1: 2 } }, { answers: { q1: '1' } },
    { selectedActorIds: ['foreign'] }, { selectedActorIds: ['alpha', 'alpha'] },
    { priorityTopicIds: ['foreign'] }, { currentQuestion: -1 }, { currentQuestion: 9 },
    { currentQuestion: 0.5 }, { updatedAt: 'yesterday' }, { unexpected: true },
    { questionnaireSize: 20 }, { questionnaireSize: '30' },
  ])('rejects invalid state rather than introducing incorrect responses: %j', (change) => {
    const corpus = fixture();
    expect(parseSession({ ...createEmptySession(corpus), ...change }, corpus).session).toBeNull();
  });

  it('rejects poisoned keys without polluting object prototypes', () => {
    const corpus = fixture();
    const session = createEmptySession(corpus);
    const poisoned = JSON.parse(JSON.stringify(session).replace('"answers":{}', '"answers":{"__proto__":{"polluted":true}}'));
    expect(parseSession(poisoned, corpus).status).toBe('invalid');
    expect(Object.hasOwn(Object.prototype, 'polluted')).toBe(false);
  });

  it('handles malformed JSON, denied storage and quota errors without crashing the questionnaire', () => {
    const corpus = fixture();
    const storage = memoryStorage();
    storage.setItem(SESSION_STORAGE_KEY, '{broken');
    expect(readSession(corpus, storage).status).toBe('invalid');
    const denied: StorageLike = { getItem: () => { throw new Error('Denied'); }, setItem: () => { throw new Error('Quota'); }, removeItem: () => { throw new Error('Denied'); } };
    expect(readSession(corpus, denied).status).toBe('unavailable');
    expect(saveSession(corpus, createEmptySession(corpus), denied)).toBe(false);
    expect(clearSession(denied)).toBe(false);
  });

  it('clears only Repères answers and exports a versioned local record', () => {
    const corpus = fixture();
    const storage = memoryStorage();
    const session = createEmptySession(corpus, ['alpha', 'beta']);
    session.answers = { q1: 1, q2: null };
    saveSession(corpus, session, storage);
    storage.setItem('another-application', 'preserve');
    const exported = JSON.parse(formatSessionExport(corpus, session));
    expect(exported.session.answers).toEqual(session.answers);
    expect(exported.corpus.version).toBe(corpus.version);
    expect(exported.questions).toHaveLength(corpus.questions.length);
    expect(exported.methodVersion).toBe('common-evidence-family-v2');
    expect(clearSession(storage)).toBe(true);
    expect(readSession(corpus, storage).status).toBe('empty');
    expect(storage.getItem('another-application')).toBe('preserve');
  });
});
