import { afterEach, describe, expect, it, vi } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import App from './App';
import { corpus } from './data/corpus';
import { createEmptySession, SESSION_STORAGE_KEY } from './domain/session';
import type { QuestionnaireSize } from './domain/types';

// Real editorial corpus, synthetic anonymous sessions, no network or new actor judgements.
function render(size: QuestionnaireSize, selected: string[], plansOnly: boolean, hash = '#/resultats') {
  const session = { ...createEmptySession(corpus), questionnaireSize:size, selectedActorIds:selected };
  vi.stubGlobal('window', { location:{ hash }, localStorage:{
    getItem:(key: string) => key===SESSION_STORAGE_KEY ? JSON.stringify(session) : null,
  } });
  vi.stubGlobal('sessionStorage', { getItem:() => String(plansOnly) });
  return renderToStaticMarkup(<App/>);
}
afterEach(() => vi.unstubAllGlobals());
describe('real-corpus pre-answer display', () => {
  it('links from the initial screen without requiring a first answer',() => {
    expect(render(30,[],false,'#/accueil')).toContain('Vérifier la couverture avant de répondre');
  });
  const cases: [string, QuestionnaireSize, string[], boolean, string][] = [
    ['zero intersection',30,['renaissance','modem'],false,'Aucune question de ce parcours'],
    ['nonzero but insufficient',30,['renaissance','pp'],false,'Même en répondant à tout'],
    ['breadth but all identical',30,['ps','eelv'],false,'aucune de ces questions ne distingue'],
    ['differentiating evidence',60,['eelv','pcf'],false,'les positions documentées diffèrent'],
    ['same pair/path, plans only',60,['eelv','pcf'],true,'Aucune question de ce parcours'],
    ['candidate evidence is not party evidence',30,['cand-tondelier','cand-melenchon'],true,'aucune de ces questions ne distingue'],
  ];
  it.each(cases)('%s',(_label,size,actors,plans,message) => {
    const html=render(size,actors,plans);
    expect(html).toContain(message);
    expect(html).not.toContain('class="score-list"');
    expect(html).not.toContain('class="score-row"');
    expect(html).not.toContain('Répondez à quelques propositions');
  });
});
