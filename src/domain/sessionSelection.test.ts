import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';
import App from '../App';
import { corpus } from '../data/corpus';
import { LEGACY_CORPUS_VERSION } from './legacy';
import { pilotStorageKey } from './pilotSession';
import {
  createEmptySession, formatSessionExport, LEGACY_SESSION_STORAGE_KEY, migrateLegacySession,
  parseSession, readSession, saveSession, SESSION_STORAGE_KEY,
} from './session';

const party = corpus.actors.filter(actor => actor.kind === 'party').map(actor => actor.id);
const candidate = corpus.actors.filter(actor => actor.kind === 'candidate').map(actor => actor.id);
const mixed = [party[0], candidate[0]];

function sample(ids: string[]) {
  // Neutral, skipped and outside the 30-item path; all data is synthetic.
  return {
    ...createEmptySession(corpus), selectedActorIds: ids,
    answers: { [corpus.questions[0].id]: 0 as const, [corpus.questions[1].id]: null, [corpus.questions[80].id]: -0.5 as const },
    priorityTopicIds: [corpus.topics[0].id], currentQuestion: 11,
    updatedAt: '2026-01-02T03:04:05.000Z',
  };
}

function storage(entries: Record<string, string>) {
  const values = new Map(Object.entries(entries));
  return { values, getItem: (key: string) => values.get(key) ?? null,
    setItem: (key: string, value: string) => { values.set(key, value); },
    removeItem: (key: string) => { values.delete(key); } };
}

describe('restored actor selections stay within a single comparison scope', () => {
  it('clears only mixed IDs, without changing input, saved bytes or pilot notes', () => {
    const raw = sample(mixed);
    const entries = { [SESSION_STORAGE_KEY]: JSON.stringify(raw), [pilotStorageKey]: '{"notes":{"synthetic":{"issue":"test"}}}' };
    const db = storage(entries);
    const result = readSession(corpus, db);
    expect(result.session).toEqual({ ...raw, selectedActorIds: [] });
    expect(parseSession(raw, corpus).session).toEqual(result.session);
    expect(raw.selectedActorIds).toEqual(mixed);
    expect(Object.fromEntries(db.values)).toEqual(entries);
  });

  it('produces the same empty comparison in either order, even with a majority in one scope', () => {
    for (const ids of [[...mixed].reverse(), [party[0], party[1], candidate[0]], [candidate[0], party[0], candidate[1]]]) {
      expect(parseSession(sample(ids), corpus).session?.selectedActorIds).toEqual([]);
      expect(createEmptySession(corpus, ids).selectedActorIds).toEqual([]);
    }
  });

  it('preserves valid empty, partial and homogeneous selections, including their order', () => {
    for (const ids of [[], [candidate[0]], party.slice(0, 4).reverse(), candidate.slice(0, 4).reverse()]) {
      const original = sample(ids);
      expect(parseSession(original, corpus).session).toEqual(original);
      expect(createEmptySession(corpus, ids).selectedActorIds).toEqual(ids);
    }
  });

  it('keeps strict rejection for malformed selections rather than treating them as repairable', () => {
    for (const ids of [[party[0], party[0]], [party[0], 'unknown'], party.slice(0, 5)]) {
      expect(parseSession(sample(ids), corpus)).toEqual({ status: 'invalid', session: null });
    }
  });

  it('normalizes direct exports and subsequent saves without touching pilot data; accepts deliberate reselection', () => {
    const original = sample(mixed);
    const db = storage({ [SESSION_STORAGE_KEY]: JSON.stringify(original), [pilotStorageKey]: 'synthetic-note' });
    const parsed = JSON.parse(formatSessionExport(corpus, original));
    expect(parsed.session).toEqual({ ...original, selectedActorIds: [] });
    expect(saveSession(corpus, original, db)).toBe(true);
    expect(readSession(corpus, db).session).toMatchObject({ answers: original.answers, selectedActorIds: [] });
    const chosen = candidate.slice(0, 2);
    expect(saveSession(corpus, { ...original, selectedActorIds: chosen }, db)).toBe(true);
    expect(readSession(corpus, db).session?.selectedActorIds).toEqual(chosen);
    expect(db.getItem(pilotStorageKey)).toBe('synthetic-note');
  });

  it('retains the established v1 migration rules and original bytes; only mixed actors differ', () => {
    const { questionnaireSize: _size, ...v2 } = sample(mixed);
    const legacy = { ...v2, schemaVersion: 1, corpusVersion: LEGACY_CORPUS_VERSION, answers: { E01: 0.5, E02: null } };
    const db = storage({ [LEGACY_SESSION_STORAGE_KEY]: JSON.stringify(legacy) });
    const baseline = migrateLegacySession({ ...legacy, selectedActorIds: [] }, corpus);
    expect(baseline.status).toBe('migrated');
    expect(readSession(corpus, db)).toEqual(baseline);
    expect(db.getItem(LEGACY_SESSION_STORAGE_KEY)).toBe(JSON.stringify(legacy));
    expect(db.getItem(SESSION_STORAGE_KEY)).toBeNull();
  });

  it('renders the empty comparison and no checked actors or scores, for a stored mixed selection', () => {
    const db = storage({ [SESSION_STORAGE_KEY]: JSON.stringify(sample(mixed)) });
    vi.stubGlobal('window', { location: { hash: '#/resultats' }, localStorage: db });
    try {
      const html = renderToStaticMarkup(createElement(App));
      expect(html).toMatch(/0(?:<!-- -->)? \/ 4 sélectionnés/);
      expect(html).toContain('À vous de choisir la comparaison.');
      const actorOptions = html.split('<div class="party-options">')[1].split('</div>')[0];
      expect(actorOptions).toContain('type="checkbox"');
      expect(actorOptions).not.toContain('checked=""');
      expect(html).not.toContain('class="score-row"');
    } finally { vi.unstubAllGlobals(); }
  });
});
