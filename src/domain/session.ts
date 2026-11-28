import { isAnswerValue, MAX_PRIORITY_TOPICS, MAX_SELECTED_ACTORS } from './scoring';
import type { Answers, Corpus, Session, StorageLike } from './types';

export const SESSION_SCHEMA_VERSION = 1 as const;
export const SESSION_STORAGE_KEY = 'reperes.session.v1';
const MAX_SESSION_LENGTH = 100_000;
const unsafeKeys = new Set(['__proto__', 'constructor', 'prototype']);

export type SessionReadStatus = 'ok' | 'empty' | 'invalid' | 'incompatible' | 'unavailable';
export interface SessionReadResult { session: Session | null; status: SessionReadStatus }

function plainObject(value: unknown): value is Record<string, unknown> {
  if (value === null || typeof value !== 'object' || Array.isArray(value)) return false;
  const prototype = Object.getPrototypeOf(value);
  return (prototype === Object.prototype || prototype === null) && !Object.keys(value).some((key) => unsafeKeys.has(key));
}

function selectedIds(value: unknown, allowed: Set<string>, maximum: number): value is string[] {
  return Array.isArray(value) && value.length <= maximum && new Set(value).size === value.length &&
    value.every((id) => typeof id === 'string' && !unsafeKeys.has(id) && allowed.has(id));
}

function browserStorage(): StorageLike | undefined {
  try { return typeof window === 'undefined' ? undefined : window.localStorage; }
  catch { return undefined; }
}

/** Reject corrupt/foreign state instead of silently mixing questionnaire versions. */
export function parseSession(value: unknown, corpus: Corpus): SessionReadResult {
  if (!plainObject(value)) return { session: null, status: 'invalid' };
  if (value.schemaVersion !== SESSION_SCHEMA_VERSION || value.corpusVersion !== corpus.version) {
    return { session: null, status: 'incompatible' };
  }
  const allowedFields = new Set(['schemaVersion', 'corpusVersion', 'answers', 'selectedActorIds', 'priorityTopicIds', 'currentQuestion', 'updatedAt']);
  if (Object.keys(value).some((key) => !allowedFields.has(key)) || !plainObject(value.answers)) return { session: null, status: 'invalid' };
  const questionIds = new Set(corpus.questions.map((question) => question.id));
  const actorIds = new Set(corpus.actors.map((actor) => actor.id));
  const topicIds = new Set(corpus.topics.map((topic) => topic.id));
  if (
    Object.entries(value.answers).some(([id, answer]) => !questionIds.has(id) || (answer !== null && !isAnswerValue(answer))) ||
    !selectedIds(value.selectedActorIds, actorIds, MAX_SELECTED_ACTORS) ||
    !selectedIds(value.priorityTopicIds, topicIds, MAX_PRIORITY_TOPICS) ||
    !Number.isInteger(value.currentQuestion) ||
    (value.currentQuestion as number) < 0 ||
    (value.currentQuestion as number) >= Math.max(corpus.questions.length, 1) ||
    typeof value.updatedAt !== 'string' ||
    !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value.updatedAt) ||
    !Number.isFinite(Date.parse(value.updatedAt))
  ) return { session: null, status: 'invalid' };

  return {
    status: 'ok',
    session: {
      schemaVersion: SESSION_SCHEMA_VERSION,
      corpusVersion: corpus.version,
      answers: Object.fromEntries(Object.entries(value.answers)) as Answers,
      selectedActorIds: [...value.selectedActorIds],
      priorityTopicIds: [...value.priorityTopicIds],
      currentQuestion: value.currentQuestion as number,
      updatedAt: value.updatedAt,
    },
  };
}

export function createEmptySession(corpus: Corpus, selectedActorIds: string[] = []): Session {
  const allowed = new Set(corpus.actors.map((actor) => actor.id));
  return {
    schemaVersion: SESSION_SCHEMA_VERSION,
    corpusVersion: corpus.version,
    answers: {},
    selectedActorIds: [...new Set(selectedActorIds)].filter((id) => allowed.has(id)).slice(0, MAX_SELECTED_ACTORS),
    priorityTopicIds: [],
    currentQuestion: 0,
    updatedAt: new Date().toISOString(),
  };
}

export function readSession(corpus: Corpus, storage: StorageLike | undefined = browserStorage()): SessionReadResult {
  if (!storage) return { session: null, status: 'unavailable' };
  let serialized: string | null;
  try { serialized = storage.getItem(SESSION_STORAGE_KEY); }
  catch { return { session: null, status: 'unavailable' }; }
  if (serialized === null) return { session: null, status: 'empty' };
  if (serialized.length > MAX_SESSION_LENGTH) return { session: null, status: 'invalid' };
  try {
    return parseSession(JSON.parse(serialized) as unknown, corpus);
  } catch {
    return { session: null, status: 'invalid' };
  }
}

export function loadSession(corpus: Corpus, storage: StorageLike | undefined = browserStorage()): Session | null {
  return readSession(corpus, storage).session;
}

export function saveSession(corpus: Corpus, session: Session, storage: StorageLike | undefined = browserStorage()): boolean {
  if (!storage) return false;
  try {
    const parsed = parseSession({ ...session, updatedAt: new Date().toISOString() }, corpus);
    if (!parsed.session) return false;
    storage.setItem(SESSION_STORAGE_KEY, JSON.stringify(parsed.session));
    return true;
  } catch { return false; }
}

/** Removes this questionnaire's session only, leaving unrelated site data alone. */
export function clearSession(storage: StorageLike | undefined = browserStorage()): boolean {
  if (!storage) return false;
  try { storage.removeItem(SESSION_STORAGE_KEY); return true; }
  catch { return false; }
}

/** Export is generated locally; no answers or identifiers are sent to a server. */
export function formatSessionExport(corpus: Corpus, session: Session): string {
  const parsed = parseSession(session, corpus);
  if (!parsed.session) throw new Error('Cette session ne correspond pas à la version du questionnaire.');
  return JSON.stringify({
    application: 'Repères',
    exportedAt: new Date().toISOString(),
    methodVersion: 'common-evidence-v1',
    corpus: { version: corpus.version, checkedAt: corpus.checkedAt, researchCutoff: corpus.researchCutoff, reviewStatus: corpus.reviewStatus },
    session: parsed.session,
    answerScale: { '-1': 'Pas du tout d’accord', '-0.5': 'Plutôt pas d’accord', '0': 'Partagé·e', '0.5': 'Plutôt d’accord', '1': 'Tout à fait d’accord', 'null': 'Question passée' },
    questions: corpus.questions.map((question) => ({ id: question.id, topicId: question.topicId, statement: question.statement })),
  }, null, 2);
}
