import { useId, useMemo, useState } from 'react';
import { ChevronDown, Search } from 'lucide-react';
import { getActorCoverage, getQuestionPosition, isEligiblePosition } from '../domain/scoring';
import type { Corpus, Position, Question } from '../domain/types';
import { Evidence, SourceReference, formatEvidenceDate, positionLabel } from './Evidence';
import './ResearchPages.css';

type ResearchPageProps = { corpus: Corpus; onStart: () => void };

function normalise(value: string): string {
  return value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('fr').trim();
}

function eligibilityLabel(corpus: Corpus, position: Position | undefined): string {
  if (!position) return 'Non documenté';
  if (position.reviewStatus === 'historical') return 'Historique · hors calcul';
  return isEligiblePosition(corpus, position) ? positionLabel(position) : `${positionLabel(position)} · hors calcul`;
}

function questionMatches(corpus: Corpus, question: Question, actorId: string, query: string): boolean {
  if (!query) return true;
  const positions = corpus.positions.filter((position) => position.questionId === question.id && (actorId === 'all' || position.actorId === actorId));
  const sourceIds = new Set(positions.flatMap((position) => position.sourceIds));
  const sources = corpus.sources.filter((source) => sourceIds.has(source.id));
  const text = [question.statement, question.context, question.tradeoff, question.sourceHint ?? '',
    ...positions.flatMap((position) => [position.summary, position.locator, position.note ?? '']),
    ...sources.flatMap((source) => [source.title, source.publisher, source.note ?? '', source.url]),
  ].join(' ');
  return normalise(text).includes(query);
}

export function Programmes({ corpus, onStart }: ResearchPageProps) {
  const [query, setQuery] = useState('');
  const [actorId, setActorId] = useState('all');
  const [topicId, setTopicId] = useState('all');
  const [openQuestionId, setOpenQuestionId] = useState<string | null>(null);
  const filterId = useId();
  const selectedActor = corpus.actors.find((actor) => actor.id === actorId);
  const coverage = selectedActor ? getActorCoverage(corpus, selectedActor.id) : null;
  const filtered = useMemo(() => corpus.questions.filter((question) =>
    (topicId === 'all' || question.topicId === topicId) && questionMatches(corpus, question, actorId, normalise(query)),
  ), [corpus, query, actorId, topicId]);
  const eligibleCount = useMemo(() => corpus.positions.filter((position) => isEligiblePosition(corpus, position)).length, [corpus]);
  const filteredSources = useMemo(() => {
    const scopedQuestionIds = new Set(corpus.questions.filter((question) => topicId === 'all' || question.topicId === topicId).map((question) => question.id));
    const positions = corpus.positions.filter((position) => scopedQuestionIds.has(position.questionId) && (actorId === 'all' || position.actorId === actorId));
    const scopedSourceIds = new Set(positions.flatMap((position) => position.sourceIds));
    const search = normalise(query);
    return corpus.sources.filter((source) =>
      ((actorId === 'all' && topicId === 'all') || scopedSourceIds.has(source.id)) &&
      normalise([source.title, source.publisher, source.note ?? '', source.url].join(' ')).includes(search),
    );
  }, [corpus, query, actorId, topicId]);
  const clearFilters = () => { setQuery(''); setActorId('all'); setTopicId('all'); setOpenQuestionId(null); };
  return (
    <div className="research-page container">
      <section className="page-intro research-intro">
        <div><h1 className="page-heading">Des programmes,<br />des preuves.</h1><p className="page-description">Chaque rapprochement doit pouvoir se lire et se vérifier. Explorez les positions, leurs sources et ce qui reste à documenter.</p></div>
        <button className="button button-primary research-start" onClick={onStart}>Faire le questionnaire</button>
      </section>
      <p className="research-edition">Édition du {formatEvidenceDate(corpus.checkedAt)}<span aria-hidden="true"> · </span>Des documents de plusieurs échéances</p>
      <div className="notice research-notice"><p>{corpus.reviewStatus}</p></div>
      <div className="research-filters" role="search" aria-label="Explorer les programmes et les sources">
        <label className="research-filter research-search" htmlFor={`${filterId}-search`}><span>Rechercher une proposition ou une source</span><div className="research-input-wrap"><Search size={20} aria-hidden="true" /><input id={`${filterId}-search`} type="search" placeholder="Retraites, climat, proportionnelle…" value={query} onChange={(event) => { setQuery(event.target.value); setOpenQuestionId(null); }} /></div></label>
        <label className="research-filter" htmlFor={`${filterId}-actor`}><span>Acteur politique</span><div className="research-select-wrap"><select id={`${filterId}-actor`} value={actorId} onChange={(event) => { setActorId(event.target.value); setOpenQuestionId(null); }}><option value="all">Tous les acteurs</option>{corpus.actors.map((actor) => <option key={actor.id} value={actor.id}>{actor.name}</option>)}</select><ChevronDown size={18} aria-hidden="true" /></div></label>
        <label className="research-filter" htmlFor={`${filterId}-topic`}><span>Thème</span><div className="research-select-wrap"><select id={`${filterId}-topic`} value={topicId} onChange={(event) => { setTopicId(event.target.value); setOpenQuestionId(null); }}><option value="all">Tous les thèmes</option>{corpus.topics.map((topic) => <option key={topic.id} value={topic.id}>{topic.title}</option>)}</select><ChevronDown size={18} aria-hidden="true" /></div></label>
      </div>
      <section className="research-coverage" aria-label="Couverture des sources">
        {coverage && selectedActor ? <>
          <div><h2>{selectedActor.name}</h2><p>{selectedActor.description}</p></div>
          <p><strong>{coverage.eligibleCount} / {coverage.totalQuestions}</strong><span>positions utilisables</span></p>
          <p><strong>{coverage.documentedCount} / {coverage.totalQuestions}</strong><span>positions documentées</span></p>
        </> : <>
          <div><h2>Une base à explorer</h2><p>La couverture décrit nos sources, pas la richesse d’un programme.</p></div>
          <p><strong>{corpus.actors.length}</strong><span>acteurs politiques</span></p>
          <p><strong>{corpus.sources.length}</strong><span>documents référencés</span></p>
          <p><strong>{eligibleCount}</strong><span>positions utilisables</span></p>
        </>}
      </section>
      <div className="research-list-heading"><h2>Les propositions et leurs sources</h2><p aria-live="polite">{filtered.length} proposition{filtered.length !== 1 ? 's' : ''}</p></div>
      {filtered.length ? <div className="research-question-list">{filtered.map((question) => {
        const topic = corpus.topics.find((item) => item.id === question.topicId);
        const position = selectedActor ? getQuestionPosition(corpus, selectedActor.id, question.id) : undefined;
        const documented = corpus.actors.filter((actor) => getQuestionPosition(corpus, actor.id, question.id)).length;
        const current = corpus.actors.filter((actor) => isEligiblePosition(corpus, getQuestionPosition(corpus, actor.id, question.id))).length;
        const isOpen = question.id === openQuestionId;
        const panelId = `${filterId}-question-${question.id}`;
        return <section className={`research-question ${isOpen ? 'research-question-open' : ''}`} key={question.id}>
          <h3><button className="research-question-toggle" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpenQuestionId(isOpen ? null : question.id)}>
            <span className="research-question-topic">{topic?.shortTitle ?? topic?.title}</span><span className="research-question-title">{question.statement}</span><span className="research-question-status">{selectedActor ? eligibilityLabel(corpus, position) : `${current} utilisable${current > 1 ? 's' : ''} · ${documented} documentée${documented > 1 ? 's' : ''}`}</span><ChevronDown size={20} className="research-question-chevron" aria-hidden="true" />
          </button></h3>
          <div id={panelId} hidden={!isOpen} className="research-question-detail">
            {isOpen && <><p className="research-question-context">{question.context}</p>{selectedActor ? <Evidence corpus={corpus} actorId={selectedActor.id} questionId={question.id} /> : <div className="research-actor-list">{corpus.actors.map((actor) => {
              const actorPosition = getQuestionPosition(corpus, actor.id, question.id);
              return <details className="research-actor-detail" key={actor.id}><summary><span className="research-actor-name">{actor.name}</span><span className={`research-actor-position ${isEligiblePosition(corpus, actorPosition) ? 'research-actor-position-current' : ''}`}>{eligibilityLabel(corpus, actorPosition)}</span><ChevronDown size={18} aria-hidden="true" /></summary><Evidence corpus={corpus} actorId={actor.id} questionId={question.id} /></details>;
            })}</div>}</>}
          </div>
        </section>;
      })}</div> : <div className="research-empty"><h2>Aucun résultat pour ces filtres.</h2><p>Essayez un autre mot, un autre acteur ou un thème plus large.</p><button className="button button-secondary" onClick={clearFilters}>Réinitialiser les filtres</button></div>}
      <p className="research-bottom-note">Une absence de source n’est jamais traitée comme une position neutre. Les notices historiques et les interprétations incertaines restent consultables, mais ne participent pas au calcul.</p>
      <details className="research-source-register">
        <summary><span>Le registre des sources</span><span className="research-register-count" aria-live="polite">{filteredSources.length} document{filteredSources.length > 1 ? 's' : ''}</span><ChevronDown size={20} aria-hidden="true" /></summary>
        <p className="research-register-note">Les filtres s’appliquent aussi à ce registre. Un document peut être référencé avant qu’une position précise ait été établie.</p>
        {filteredSources.length ? <ul className="evidence-sources research-register-list">{filteredSources.map((source) => <li className="evidence-source" key={source.id}><SourceReference source={source} /></li>)}</ul> : <p className="research-register-note">Aucun titre ou descriptif de source ne correspond à ces filtres.</p>}
      </details>
    </div>
  );
}

export function Method({ corpus, onStart }: ResearchPageProps) {
  return (
    <div className="research-page research-method container">
      <section className="page-intro research-intro"><div><h1 className="page-heading">Ce que mesure Repères.</h1><p className="page-description">Un rapprochement entre vos réponses et des propositions documentées. Chaque résultat a un périmètre, des sources et des limites.</p></div><button className="button button-primary research-start" onClick={onStart}>Faire le questionnaire</button></section>
      <div className="research-method-body">
        <section className="research-method-section"><h2>Des choix concrets, avant les étiquettes.</h2><div><p>Le questionnaire rassemble {corpus.questions.length} propositions dans {corpus.topics.length} thèmes. Il vous invite à exprimer votre accord, votre désaccord ou une position partagée. Vous pouvez passer une question et modifier vos réponses.</p><p>« Partagé·e » est une réponse de milieu. « Passer » signifie que vous ne souhaitez pas répondre : cette question n’entre alors pas dans votre comparaison.</p><div className="research-scale" aria-label="Les cinq réponses possibles"><span>Pas du tout<br />d’accord</span><span>Plutôt pas<br />d’accord</span><span>Partagé·e</span><span>Plutôt<br />d’accord</span><span>Tout à fait<br />d’accord</span></div><p>Ces thèmes organisent les questions. Ils ne prétendent pas mesurer des dimensions psychologiques ni déterminer votre identité politique.</p></div></section>
        <section className="research-method-section"><h2>La même base pour tout le monde.</h2><div><p>Vous choisissez <strong>de deux à quatre acteurs</strong>. Repères ne conserve pour la comparaison que les questions auxquelles vous avez répondu et pour lesquelles chacun des acteurs sélectionnés dispose d’une position utilisable.</p><p>Un indice global apparaît à partir de <strong>huit questions communes, réparties dans au moins trois thèmes</strong>. En dessous, les accords, désaccords et sources restent consultables, avec une explication de la couverture disponible.</p><p>Ajouter ou retirer un acteur peut changer les questions communes, donc les résultats des autres acteurs. Deux indices calculés sur des sélections différentes ne sont pas directement interchangeables.</p><aside className="research-method-note">Le seuil de huit questions et trois thèmes est une règle de prudence du projet. Il n’a pas été validé comme un seuil scientifique de représentativité.</aside></div></section>
        <section className="research-method-section"><h2>Un calcul que l’on peut suivre.</h2><div><p>Pour chaque question retenue, une réponse identique à la position documentée vaut 100 points, une réponse opposée vaut 0. Les réponses intermédiaires donnent 25, 50 ou 75 points.</p><div className="research-formula"><span>Accord sur une question</span><p>100 × (1 − distance ÷ 2)</p><small>Vos réponses vont de −1 à +1. La distance est l’écart absolu avec la position documentée.</small></div><div className="research-table-scroll"><table className="research-method-table"><caption>Exemple face à un acteur favorable à une proposition</caption><thead><tr><th scope="col">Votre réponse</th><th scope="col">Points d’accord</th></tr></thead><tbody><tr><th scope="row">Pas du tout d’accord</th><td>0</td></tr><tr><th scope="row">Plutôt pas d’accord</th><td>25</td></tr><tr><th scope="row">Partagé·e</th><td>50</td></tr><tr><th scope="row">Plutôt d’accord</th><td>75</td></tr><tr><th scope="row">Tout à fait d’accord</th><td>100</td></tr></tbody></table></div><p>Repères calcule ensuite la moyenne dans chaque thème, puis la moyenne des thèmes. Un thème ne pèse donc pas plus lourd simplement parce qu’il contient davantage de questions. Vous pouvez choisir jusqu’à <strong>trois priorités</strong> : chacune compte alors double.</p><p>Un indice de 70 sur 100 n’est pas une probabilité de vote, ni la proportion de tout un programme que vous approuvez. Si vous répondez « Partagé·e » à toutes les questions communes, chaque acteur obtient 50 : cela ne permet pas de les départager.</p></div></section>
        <section className="research-method-section"><h2>Les sources gardent leurs nuances.</h2><div><p>Une position doit être reliée à un document attribuable, à un passage précis et à une interprétation explicite. Un programme de parti, une proposition de candidat et un texte de groupe parlementaire ne sont pas automatiquement interchangeables.</p><p>Les positions sous conditions, les interprétations incertaines et les notices historiques sont signalées et exclues du calcul. Une source manquante ne devient jamais un désaccord ou une position moyenne.</p><p>Cette version rassemble aussi des documents issus de campagnes et d’échéances antérieures. Consultez la date du document et sa date de consultation : une consultation récente ne transforme pas un texte ancien en programme nouveau.</p><aside className="research-method-note">{corpus.reviewStatus}</aside><p>Les tests du logiciel vérifient les calculs et le fonctionnement. Ils ne prouvent ni la représentativité des questions, ni l’exactitude de chaque lecture politique.</p></div></section>
        <section className="research-method-section"><h2>Vos réponses restent dans votre navigateur.</h2><div><p>Vous pouvez reprendre votre questionnaire sur ce navigateur, exporter vos réponses et les effacer. L’application calcule les résultats sur votre appareil et n’envoie pas vos réponses à un serveur.</p><p>L’accès à cette version privée du site dépend de son hébergement. Cette connexion éventuelle est distincte de l’enregistrement de vos réponses. « Enregistré localement » ne signifie pas « chiffré » : une personne qui utilise votre profil de navigateur peut retrouver votre session.</p><p>Effacer vos réponses retire la session Repères. Cela ne déconnecte pas vos autres comptes et ne supprime pas les données des autres sites.</p></div></section>
        <section className="research-method-section"><h2>Un projet ouvert à la vérification.</h2><div><p>Repères est un développement original, inspiré de l’idée des questionnaires politiques multidimensionnels, notamment <a className="text-link" href="https://12axes.vercel.app/en" target="_blank" rel="noopener noreferrer">12axes</a>. Les questions et le calcul présentés ici ont été conçus pour ce projet français.</p><p>Le choix des questions, la couverture des acteurs et les interprétations peuvent faire évoluer le résultat. Cette première version aide à explorer des propositions ; elle ne donne pas de consigne de vote.</p><p><a className="text-link" href="https://github.com/huguesesc/reperes-politique" target="_blank" rel="noopener noreferrer">Consulter le projet et ses documents de méthode</a></p><p className="muted">Version {corpus.version} · Édition du {formatEvidenceDate(corpus.checkedAt)}</p></div></section>
      </div>
      <div className="research-method-ending"><h2>À vous de vous situer.</h2><p>Exprimez vos choix, puis regardez ce qui les rapproche des propositions documentées.</p><button className="button button-primary" onClick={onStart}>Commencer le questionnaire</button></div>
    </div>
  );
}
