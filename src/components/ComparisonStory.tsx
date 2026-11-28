import { useMemo } from 'react';
import { describeComparison } from '../domain/comparisonInsights';
import type { Actor, ComparisonReport, Corpus } from '../domain/types';
import { Evidence } from './Evidence';

export function ComparisonStory({ corpus, report, actors, answerLabel }: {
  corpus: Corpus; report: ComparisonReport; actors: Actor[]; answerLabel: (value: -1 | -0.5 | 0 | 0.5 | 1) => string;
}) {
  const story = useMemo(() => describeComparison(report), [report]);
  if (actors.length < 2 || !report.answeredCount) return null;
  const name = (id: string) => actors.find(actor => actor.id === id)!.shortName;
  return <section className="comparison-story" aria-labelledby="story-heading">
    <h2 id="story-heading">{!report.commonQuestionIds.length ? 'Aucune réponse comparable pour cette sélection' : story.differences.length ? 'Les choix qui distinguent votre sélection' : 'La même position sur chaque réponse comparable'}</h2>
    <p>Positions concordantes sur {story.consensus.length} {story.consensus.length > 1 ? 'questions' : 'question'}. <strong>Positions divergentes sur {story.differences.length} {story.differences.length > 1 ? 'questions' : 'question'}.</strong> {story.missing > 0 ? `Preuve directe manquante pour au moins un acteur sur ${story.missing} de vos réponses.` : 'Chaque réponse exprimée dispose d’une preuve commune.'}</p>
    {report.commonQuestionIds.length > 0 && !story.differences.length && <p>Vos réponses sur ces questions donnent autant de points à chaque acteur. Leurs positions sur les autres questions peuvent différer.</p>}
    {story.differences.map(({ id, changes }) => {
      const question = corpus.questions.find(item => item.id === id)!;
      const item = report.results[0].items.find(item => item.questionId === id)!;
      return <details key={id} className="story-question"><summary>{question.statement}</summary>
        <p>Votre réponse · <strong>{answerLabel(item.userAnswer)}</strong></p>
        {actors.map(actor => <details className="story-source" key={actor.id}><summary>{actor.shortName} · {report.results.find(r => r.actorId === actor.id)!.items.find(i => i.questionId === id)!.position.value === 1 ? 'En faveur' : 'En opposition'}</summary><Evidence corpus={corpus} actorId={actor.id} questionId={id}/></details>)}
        {report.eligible && <div className="story-sensitivity"><strong>Si vous changiez cette seule réponse</strong>{changes.length ? <ul>{changes.map(change => <li key={change.first + change.second + change.value}>« {answerLabel(change.value)} » {change.tie ? 'départagerait' : 'inverserait l’ordre entre'} {name(change.first)} et {name(change.second)}.</li>)}</ul> : <p>Aucune des deux réponses extrêmes n’inverserait l’ordre de deux indices. Les écarts peuvent évoluer.</p>}</div>}
      </details>;
    })}
    {story.consensus.length > 0 && <details className="story-question"><summary>Voir {story.consensus.length === 1 ? 'la question où les acteurs concordent' : `les ${story.consensus.length} questions où les acteurs concordent`}</summary><ul>{story.consensus.map(id => <li key={id}>{corpus.questions.find(q => q.id === id)!.statement} <strong>{report.results[0].items.find(i => i.questionId === id)!.position.value === 1 ? 'Tous en faveur.' : 'Tous en opposition.'}</strong></li>)}</ul></details>}
  </section>;
}
