import { isAnswerValue, MAX_PRIORITY_TOPICS, MAX_SELECTED_ACTORS } from './scoring';
import {
  DEFAULT_QUESTIONNAIRE_SIZE,
  getNextUnansweredIndex,
  getQuestionFamilyId,
  getQuestionnaireQuestions,
  isQuestionnaireSize,
} from './questionnaire';
import { LEGACY_CORPUS_VERSION, LEGACY_QUESTION_STATEMENTS } from './legacy';
import type { Answers, Corpus, QuestionnaireSize, Session, StorageLike } from './types';

export const SESSION_SCHEMA_VERSION = 2 as const;
export const SESSION_STORAGE_KEY = 'reperes.session.v2';
export const LEGACY_SESSION_STORAGE_KEY = 'reperes.session.v1';
/** A malformed/incompatible v2 value is preserved before a deliberate new save. */
export const SESSION_RECOVERY_STORAGE_KEY = 'reperes.session.recovery.v2';
const MAX_SESSION_LENGTH = 100_000;
const unsafeKeys = new Set(['__proto__', 'constructor', 'prototype']);
const sessionFields = new Set(['schemaVersion', 'corpusVersion', 'questionnaireSize', 'answers', 'selectedActorIds', 'priorityTopicIds', 'currentQuestion', 'updatedAt']);
const legacyFields = new Set([...sessionFields].filter((field) => field !== 'questionnaireSize'));

export type SessionReadStatus = 'ok' | 'migrated' | 'empty' | 'invalid' | 'incompatible' | 'unavailable';
export interface SessionReadResult {
  session: Session | null;
  status: SessionReadStatus;
  migratedAnswerCount?: number;
}

function plainObject(value: unknown): value is Record<string, unknown> {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return false;
  const prototype = Object.getPrototypeOf(value);
  return (prototype === Object.prototype || prototype === null) && !Object.keys(value).some((key) => unsafeKeys.has(key));
}

function selectedIds(value: unknown, allowed: Set<string>, maximum: number): value is string[] {
  return Array.isArray(value) && value.length <= maximum && new Set(value).size === value.length &&
    value.every((id) => typeof id === 'string' && !unsafeKeys.has(id) && allowed.has(id));
}

/** IDs have already passed membership validation. Never guess which side of a mixed selection the respondent intended. */
function singleScopeSelection(ids: readonly string[], corpus: Corpus): string[] {
  const kinds = new Set(corpus.actors.filter(actor => ids.includes(actor.id)).map(actor => actor.kind));
  return kinds.size > 1 ? [] : [...ids];
}

function validTimestamp(value: unknown): value is string {
  return typeof value === 'string' && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value) &&
    Number.isFinite(Date.parse(value));
}

function validAnswers(value: unknown, allowed: Set<string>): value is Answers {
  return plainObject(value) && Object.entries(value).every(([id, answer]) =>
    allowed.has(id) && (answer === null || isAnswerValue(answer)),
  );
}

function browserStorage(): StorageLike | undefined {
  try { return typeof window === 'undefined' ? undefined : window.localStorage; }
  catch { return undefined; }
}

/** Validate against the full bank; answers outside the active path remain intact. */
export function parseSession(value: unknown, corpus: Corpus): SessionReadResult {
  if (!plainObject(value)) return { session: null, status: 'invalid' };
  if (value.schemaVersion !== SESSION_SCHEMA_VERSION || value.corpusVersion !== corpus.version) {
    return { session: null, status: 'incompatible' };
  }
  if (Object.keys(value).some((key) => !sessionFields.has(key)) || !isQuestionnaireSize(value.questionnaireSize)) {
    return { session: null, status: 'invalid' };
  }
  const questionIds = new Set(corpus.questions.map((question) => question.id));
  const actorIds = new Set(corpus.actors.map((actor) => actor.id));
  const topicIds = new Set(corpus.topics.map((topic) => topic.id));
  const activeCount = getQuestionnaireQuestions(corpus, value.questionnaireSize).length;
  if (
    !validAnswers(value.answers, questionIds) ||
    !selectedIds(value.selectedActorIds, actorIds, MAX_SELECTED_ACTORS) ||
    !selectedIds(value.priorityTopicIds, topicIds, MAX_PRIORITY_TOPICS) ||
    !Number.isInteger(value.currentQuestion) ||
    (value.currentQuestion as number) < 0 ||
    (value.currentQuestion as number) >= Math.max(activeCount, 1) ||
    !validTimestamp(value.updatedAt)
  ) return { session: null, status: 'invalid' };

  return {
    status: 'ok',
    session: {
      schemaVersion: SESSION_SCHEMA_VERSION,
      corpusVersion: corpus.version,
      questionnaireSize: value.questionnaireSize,
      answers: Object.fromEntries(Object.entries(value.answers)) as Answers,
      selectedActorIds: singleScopeSelection(value.selectedActorIds, corpus),
      priorityTopicIds: [...value.priorityTopicIds],
      currentQuestion: value.currentQuestion as number,
      updatedAt: value.updatedAt,
    },
  };
}

/** Only the released v1 shape and unchanged ID+statement pairs can migrate. */
export function migrateLegacySession(value: unknown, corpus: Corpus): SessionReadResult {
  if (!plainObject(value)) return { session: null, status: 'invalid' };
  if (value.schemaVersion !== 1 || value.corpusVersion !== LEGACY_CORPUS_VERSION) {
    return { session: null, status: 'incompatible' };
  }
  if (
    Object.keys(value).some((key) => !legacyFields.has(key)) ||
    !validAnswers(value.answers, new Set(Object.keys(LEGACY_QUESTION_STATEMENTS))) ||
    !selectedIds(value.selectedActorIds, new Set(corpus.actors.map((actor) => actor.id)), MAX_SELECTED_ACTORS) ||
    !selectedIds(value.priorityTopicIds, new Set(corpus.topics.map((topic) => topic.id)), MAX_PRIORITY_TOPICS) ||
    !Number.isInteger(value.currentQuestion) || (value.currentQuestion as number) < 0 || (value.currentQuestion as number) >= 20 ||
    !validTimestamp(value.updatedAt)
  ) return { session: null, status: 'invalid' };

  const unchangedIds = new Set(corpus.questions.filter((question) =>
    Object.hasOwn(LEGACY_QUESTION_STATEMENTS, question.id) && LEGACY_QUESTION_STATEMENTS[question.id] === question.statement,
  ).map((question) => question.id));
  const answers = Object.fromEntries(Object.entries(value.answers).filter(([id]) => unchangedIds.has(id))) as Answers;
  const session: Session = {
    schemaVersion: SESSION_SCHEMA_VERSION,
    corpusVersion: corpus.version,
    questionnaireSize: DEFAULT_QUESTIONNAIRE_SIZE,
    answers,
    selectedActorIds: singleScopeSelection(value.selectedActorIds, corpus),
    priorityTopicIds: [...value.priorityTopicIds],
    currentQuestion: getNextUnansweredIndex(corpus, answers, DEFAULT_QUESTIONNAIRE_SIZE),
    updatedAt: value.updatedAt,
  };
  return { status: 'migrated', session, migratedAnswerCount: Object.keys(answers).length };
}

export function createEmptySession(
  corpus: Corpus,
  selectedActorIds: string[] = [],
  questionnaireSize: QuestionnaireSize = DEFAULT_QUESTIONNAIRE_SIZE,
): Session {
  const allowed = new Set(corpus.actors.map((actor) => actor.id));
  return {
    schemaVersion: SESSION_SCHEMA_VERSION,
    corpusVersion: corpus.version,
    questionnaireSize,
    answers: {},
    selectedActorIds: singleScopeSelection([...new Set(selectedActorIds)].filter((id) => allowed.has(id)).slice(0, MAX_SELECTED_ACTORS), corpus),
    priorityTopicIds: [],
    currentQuestion: 0,
    updatedAt: new Date().toISOString(),
  };
}

function parseStored(serialized: string, parse: (value: unknown) => SessionReadResult): SessionReadResult {
  if (serialized.length > MAX_SESSION_LENGTH) return { session: null, status: 'invalid' };
  try { return parse(JSON.parse(serialized) as unknown); }
  catch { return { session: null, status: 'invalid' }; }
}

/** Read-only: rejected or legacy records are never erased by opening the app. */
export function readSession(corpus: Corpus, storage: StorageLike | undefined = browserStorage()): SessionReadResult {
  if (!storage) return { session: null, status: 'unavailable' };
  try {
    const current = storage.getItem(SESSION_STORAGE_KEY);
    if (current !== null) return parseStored(current, (value) => parseSession(value, corpus));
    const legacy = storage.getItem(LEGACY_SESSION_STORAGE_KEY);
    return legacy === null ? { session: null, status: 'empty' } : parseStored(legacy, (value) => migrateLegacySession(value, corpus));
  } catch { return { session: null, status: 'unavailable' }; }
}

export function loadSession(corpus: Corpus, storage: StorageLike | undefined = browserStorage()): Session | null {
  return readSession(corpus, storage).session;
}

export function saveSession(corpus: Corpus, session: Session, storage: StorageLike | undefined = browserStorage()): boolean {
  if (!storage) return false;
  try {
    const parsed = parseSession({ ...session, updatedAt: new Date().toISOString() }, corpus);
    if (!parsed.session) return false;
    const previous = storage.getItem(SESSION_STORAGE_KEY);
    if (previous !== null && !parseStored(previous, (value) => parseSession(value, corpus)).session) {
      const recovered = storage.getItem(SESSION_RECOVERY_STORAGE_KEY);
      // Do not overwrite either a rejected original or a different earlier recovery.
      if (recovered !== null && recovered !== previous) return false;
      if (recovered === null) storage.setItem(SESSION_RECOVERY_STORAGE_KEY, previous);
    }
    storage.setItem(SESSION_STORAGE_KEY, JSON.stringify(parsed.session));
    return true;
  } catch { return false; }
}

/** Explicit respondent reset removes current, legacy and recovery records only. */
export function clearSession(storage: StorageLike | undefined = browserStorage()): boolean {
  if (!storage) return false;
  let cleared = true;
  for (const key of [SESSION_STORAGE_KEY, LEGACY_SESSION_STORAGE_KEY, SESSION_RECOVERY_STORAGE_KEY]) {
    try { storage.removeItem(key); } catch { cleared = false; }
  }
  return cleared;
}

/** Export is generated locally; every retained answer indicates its active scope. */
export function formatSessionExport(corpus: Corpus, session: Session): string {
  const parsed = parseSession(session, corpus);
  if (!parsed.session) throw new Error('Cette session ne correspond pas à la version du questionnaire.');
  const activeQuestionIds = getQuestionnaireQuestions(corpus, session.questionnaireSize).map((question) => question.id);
  const active = new Set(activeQuestionIds);
  return JSON.stringify({
    application: 'Repères',
    exportedAt: new Date().toISOString(),
    methodVersion: 'common-evidence-family-v2',
    corpus: { version: corpus.version, checkedAt: corpus.checkedAt, researchCutoff: corpus.researchCutoff, reviewStatus: corpus.reviewStatus },
    questionnaireSize: session.questionnaireSize,
    activeQuestionIds,
    session: parsed.session,
    answerRecords: Object.entries(parsed.session.answers).map(([questionId, value]) => ({ questionId, value, active: active.has(questionId) })),
    answerScale: { '-1': 'Pas du tout d’accord', '-0.5': 'Plutôt pas d’accord', '0': 'Partagé·e', '0.5': 'Plutôt d’accord', '1': 'Tout à fait d’accord', 'null': 'Question passée' },
    questions: corpus.questions.map((question) => ({
      id: question.id,
      topicId: question.topicId,
      familyId: getQuestionFamilyId(question),
      kind: question.kind ?? 'application',
      tier: question.tier ?? null,
      active: active.has(question.id),
      statement: question.statement,
    })),
  }, null, 2);
}
