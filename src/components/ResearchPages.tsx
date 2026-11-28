import { SourceReview } from './SourceReview';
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
    ...positions.flatMap((position) => [position.summary, position.locator, position.rationale ?? '', position.note ?? '']),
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
      <p className="research-bank-note">La banque complète réunit <strong>{corpus.questions.length} questions autour de {corpus.families?.length ?? corpus.questions.length} enjeux</strong>. Un principe général, un arbitrage et une application concrète peuvent éclairer un même enjeu. Chaque question nécessite cependant sa propre preuve : une proposition précise ne suffit pas à établir toute la philosophie d’un parti.</p>
      <div className="research-filters" role="search" aria-label="Explorer les programmes et les sources">
        <label className="research-filter research-search" htmlFor={`${filterId}-search`}><span>Rechercher une proposition ou une source</span><div className="research-input-wrap"><Search size={20} aria-hidden="true" /><input id={`${filterId}-search`} type="search" placeholder="Retraites, climat, proportionnelle…" value={query} onChange={(event) => { setQuery(event.target.value); setOpenQuestionId(null); }} /></div></label>
        <label className="research-filter" htmlFor={`${filterId}-actor`}><span>Acteur politique</span><div className="research-select-wrap"><select id={`${filterId}-actor`} value={actorId} onChange={(event) => { setActorId(event.target.value); setOpenQuestionId(null); }}><option value="all">Tous les acteurs</option>{(['party','candidate'] as const).map(kind => <optgroup key={kind} label={kind === 'party' ? 'Partis' : 'Candidatures'}>{corpus.actors.filter(actor => actor.kind === kind).map(actor => <option key={actor.id} value={actor.id}>{actor.name}</option>)}</optgroup>)}</select><ChevronDown size={18} aria-hidden="true" /></div></label>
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
      <div className="research-list-heading"><h2>Les questions et leurs sources</h2><p aria-live="polite">{filtered.length} question{filtered.length !== 1 ? 's' : ''}</p></div>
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
      <SourceReview />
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
      <section className="page-intro research-intro"><div><h1 className="page-heading">Ce que mesure Repères.</h1><p className="page-description">Des opinions, des arbitrages et des propositions documentées. Chaque rapprochement a un périmètre, des sources et des limites.</p></div><button className="button button-primary research-start" onClick={onStart}>Faire le questionnaire</button></section>
      <div className="research-method-body">
        <section className="research-method-section"><h2>Éprouver les questions du quotidien.</h2><div><p>Un atelier de douze questions explore le logement, le revenu, les soins et l’électricité. Vous pouvez reformuler les questions, signaler un sujet absent et consulter les passages qui étayent chaque position.</p><p><a href="#/pilote" className="text-link">Ouvrir l’atelier</a></p></div></section>
        <section className="research-method-section">
          <h2>Des idées aux choix concrets.</h2>
          <div>
            <p>Les parcours de <strong>30, 60 et 90 questions</strong> explorent les mêmes <strong>30 enjeux dans cinq thèmes</strong>. Les 30 premières questions sont communes à tous les parcours. Les suivantes apportent d’autres angles : vous pouvez approfondir sans recommencer.</p>
            <p>Le parcours de 30 questions comprend 15 questions de principe, 10 arbitrages et 5 applications concrètes. Dans la banque complète, chaque enjeu est abordé par ces trois angles. Cette répartition cherche à faire apparaître ce qui guide vos choix tout en gardant des liens vérifiables avec les programmes.</p>
            <p>Les formulations évitent les noms de partis et les slogans. Cela ne garantit pas qu’une question sera impossible à associer à un courant politique. Les formulations et leur compréhension restent à éprouver auprès de répondants.</p>
            <p>« Partagé·e » est une réponse de milieu. « Je ne sais pas / passer » laisse la question en dehors du calcul. Vous pouvez revenir sur chaque réponse.</p>
            <div className="research-scale" aria-label="Les cinq réponses possibles"><span>Pas du tout<br />d’accord</span><span>Plutôt pas<br />d’accord</span><span>Partagé·e</span><span>Plutôt<br />d’accord</span><span>Tout à fait<br />d’accord</span></div>
            <p>Les thèmes organisent les questions. Ils ne mesurent pas des dimensions psychologiques et ne déterminent pas votre identité politique.</p>
          </div>
        </section>
        <section className="research-method-section">
          <h2>Un lien à établir pour chaque question.</h2>
          <div>
            <p>Une proposition précise ne suffit pas à prouver une opinion générale. Soutenir un mode de scrutin, par exemple, ne définit pas à lui seul toute une conception de la démocratie.</p>
            <p>Une position entre dans le calcul lorsque le texte permet d’établir explicitement un accord ou un désaccord avec la question posée. Un <strong>rapprochement à confirmer</strong> peut éclairer le lien entre un programme et une idée : il est consultable, avec sa justification, mais <strong>ne contribue pas à l’indice</strong>.</p>
            <p>Les positions sous conditions, les interprétations incertaines et les notices historiques restent également hors calcul. Une source manquante ne devient jamais un désaccord ni une position moyenne.</p>
            <p>Chaque lecture renvoie à un auteur, un document et un passage précis. Un parti, un candidat, une coalition et un groupe parlementaire ne sont pas interchangeables. Une consultation récente ne transforme pas un texte ancien en programme nouveau.</p>
            <aside className="research-method-note">{corpus.reviewStatus}</aside>
          </div>
        </section>
        <section className="research-method-section">
          <h2>Comparer des partis ou des candidatures.</h2>
          <div>
            <p>Vous choisissez <strong>de deux à quatre partis ou candidatures</strong> dans une même catégorie. Le filtre « Plans publiés seuls » utilise les positions étayées exclusivement par un plan collectif ou thématique publié et, le cas échéant, sa pièce d’attribution. Seules les questions de votre parcours auxquelles vous avez répondu et pour lesquelles chaque acteur sélectionné dispose d’une position utilisable entrent dans la comparaison.</p>
            <p>Un indice global apparaît à partir de <strong>huit enjeux distincts en commun, répartis dans au moins trois thèmes</strong>. Trois questions sur un même enjeu ne comptent donc pas comme trois enjeux. En dessous de ce seuil, les accords, désaccords et sources restent consultables.</p>
            <p>Ajouter un acteur ou changer de parcours peut changer les questions communes et les résultats. Deux indices calculés sur des périmètres différents ne sont pas directement interchangeables. Un parcours plus long ne garantit pas une meilleure couverture documentaire.</p>
            <aside className="research-method-note">Le seuil de huit enjeux et trois thèmes est une règle de prudence du projet. Il n’a pas été validé comme un seuil scientifique de représentativité.</aside>
          </div>
        </section>
        <section className="research-method-section">
          <h2>Un calcul que l’on peut suivre.</h2>
          <div>
            <p>Pour chaque question retenue, une réponse identique à la position documentée vaut 100 points, une réponse opposée vaut 0. Les réponses intermédiaires donnent 25, 50 ou 75 points.</p>
            <div className="research-formula"><span>Accord sur une question</span><p>100 × (1 − distance ÷ 2)</p><small>Vos réponses vont de −1 à +1. La distance est l’écart absolu avec la position documentée.</small></div>
            <div className="research-table-scroll"><table className="research-method-table"><caption>Exemple face à un acteur favorable à une proposition</caption><thead><tr><th scope="col">Votre réponse</th><th scope="col">Points d’accord</th></tr></thead><tbody><tr><th scope="row">Pas du tout d’accord</th><td>0</td></tr><tr><th scope="row">Plutôt pas d’accord</th><td>25</td></tr><tr><th scope="row">Partagé·e</th><td>50</td></tr><tr><th scope="row">Plutôt d’accord</th><td>75</td></tr><tr><th scope="row">Tout à fait d’accord</th><td>100</td></tr></tbody></table></div>
            <p>Repères fait d’abord la <strong>moyenne des questions d’un même enjeu</strong>, puis la moyenne des enjeux dans chaque thème, puis celle des thèmes. Ajouter des questions sur les retraites, par exemple, précise ce volet sans tripler son poids. Les questions absentes du périmètre commun ne participent à aucune de ces moyennes.</p>
            <p>Chaque thème couvert compte autant. Vous pouvez choisir jusqu’à <strong>trois priorités</strong> : chacune compte alors double.</p>
            <p>Un indice de 70 sur 100 n’est pas une probabilité de vote ni la proportion de tout un programme que vous approuvez. Répondre « Partagé·e » à toutes les questions communes donne 50 à chaque acteur : cela ne les départage pas.</p>
          </div>
        </section>
        <section className="research-method-section">
          <h2>Vous pouvez changer de parcours.</h2>
          <div>
            <p>Passer de 30 à 60 ou 90 questions conserve vos réponses et vous amène à la première question non parcourue. Revenir à un format plus court conserve aussi les autres réponses ; seules les questions du parcours choisi entrent dans ses résultats.</p>
            <p>Les réponses d’une ancienne version ne sont reprises que si l’identifiant et le texte de la question sont restés identiques. Les nouvelles formulations demandent une nouvelle réponse.</p>
            <p>Les durées affichées sont des estimations éditoriales. Les parcours longs apportent plus de matière à explorer, sans promettre une précision scientifique supérieure.</p>
          </div>
        </section>
        <section className="research-method-section">
          <h2>Vos réponses restent dans votre navigateur.</h2>
          <div>
            <p>Vous pouvez reprendre votre questionnaire sur ce navigateur, exporter toutes vos réponses et les effacer. L’application calcule les résultats sur votre appareil et n’envoie pas vos réponses à un serveur. L’export distingue les réponses du parcours actif de celles conservées pour les autres parcours.</p>
            <p>L’accès à cette version privée dépend de son hébergement. Cette connexion éventuelle est distincte de l’enregistrement des réponses. « Enregistré localement » ne signifie pas « chiffré » : une personne qui utilise votre profil de navigateur peut retrouver votre session.</p>
            <p>Effacer vos réponses retire les sessions Repères de tous les parcours, y compris les anciennes réponses conservées pour récupération. Cela ne déconnecte pas vos autres comptes et ne supprime pas les données des autres sites.</p>
          </div>
        </section>
        <section className="research-method-section">
          <h2>Un projet ouvert à la vérification.</h2>
          <div>
            <p>Repères est un développement original, inspiré de l’idée des questionnaires politiques multidimensionnels, notamment <a className="text-link" href="https://12axes.vercel.app/en" target="_blank" rel="noopener noreferrer">12axes</a>. Les questions et le calcul présentés ici ont été conçus pour ce projet français.</p>
            <p>Le choix des questions, la couverture des acteurs et les interprétations influencent le résultat. Les tests du logiciel vérifient les calculs et le fonctionnement ; ils ne prouvent ni la représentativité des questions ni l’exactitude de chaque lecture politique. Cette version aide à explorer des idées et des propositions, sans donner de consigne de vote.</p>
            <p><a className="text-link" href="https://github.com/huguesesc/reperes-politique" target="_blank" rel="noopener noreferrer">Consulter le projet et ses documents de méthode</a></p><p className="muted">Version {corpus.version} · Édition du {formatEvidenceDate(corpus.checkedAt)}</p>
          </div>
        </section>
      </div>
      <div className="research-method-ending"><h2>À vous de vous situer.</h2><p>Explorez vos idées, puis les propositions qui s’en rapprochent.</p><button className="button button-primary" onClick={onStart}>Commencer le questionnaire</button></div>
    </div>
  );
}
