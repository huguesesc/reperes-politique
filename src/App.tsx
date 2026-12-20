import { coveragePreflight, describePreflight } from './domain/coveragePreflight';
import { getFollowupQuestions } from './domain/followupQuestions';
import { ComparisonStory } from './components/ComparisonStory';
import { answerLabel, answerOptions } from './domain/answerLabels';
import './components/Pilot.css';
import { lazy, Suspense, useEffect, useMemo, useRef, useState } from 'react';
import { Check, Coins, Download, Globe2, Landmark, Leaf, LockKeyhole, RotateCcw, Users, X } from 'lucide-react';
import { corpus as corpusBank, withPublishedPartyPlans } from './data/corpus';
import { calculateComparison, getActorCoverage, getAnsweredCount } from './domain/scoring';
import { clearSession, createEmptySession, formatSessionExport, readSession, saveSession } from './domain/session';
import { changeQuestionnaireSize, getNextUnansweredIndex, getQuestionnaireCorpus, QUESTIONNAIRE_PROFILES } from './domain/questionnaire';
import type { AnswerValue, QuestionnaireSize, Session } from './domain/types';
import { Evidence } from './components/Evidence';
import { Method, Programmes } from './components/ResearchPages';
import { QuestionnairePicker } from './components/QuestionnairePicker';

const Pilot = lazy(() => import('./components/Pilot').then(module => ({ default: module.Pilot })));
const routes = ['accueil', 'questionnaire', 'resultats', 'programmes', 'methode', 'pilote'] as const;
type Route = typeof routes[number];
type PatchSession = (patch: Partial<Session> | ((current: Session) => Partial<Session>)) => void;
const orderedActors = [...corpusBank.actors].sort((a, b) => a.name.localeCompare(b.name, 'fr'));
const topicIcons = { economy: Coins, democracy: Landmark, ecology: Leaf, society: Users, international: Globe2 };

function currentRoute(): Route {
  const candidate = window.location.hash.replace(/^#\/?/, '');
  return routes.includes(candidate as Route) ? candidate as Route : 'accueil';
}

function TopicIcon({ topicId, size = 23 }: { topicId: string; size?: number }) {
  const Icon = topicIcons[topicId as keyof typeof topicIcons] ?? Globe2;
  return <Icon size={size} strokeWidth={1.65} aria-hidden="true" />;
}

function Header({ route }: { route: Route }) {
  return <header className="site-header">
    <div className="container header-inner">
      <a className="wordmark" href="#/accueil" aria-label="Repères, accueil">repères</a>
      <nav aria-label="Navigation principale">
        <a href="#/questionnaire" aria-current={route === 'questionnaire' || route === 'resultats' ? 'page' : undefined}>Le questionnaire</a>
        <a href="#/programmes" aria-current={route === 'programmes' ? 'page' : undefined}>Les programmes</a>
        <a href="#/methode" aria-current={route === 'methode' ? 'page' : undefined}>La méthode</a>
      </nav>
    </div>
  </header>;
}

function Home({ session, onStart, onChoose }: { session: Session; onStart: () => void; onChoose: (size: QuestionnaireSize) => void }) {
  const corpus = useMemo(() => getQuestionnaireCorpus(corpusBank, session.questionnaireSize), [session.questionnaireSize]);
  const visited = corpus.questions.filter((question) => Object.hasOwn(session.answers, question.id)).length;
  const savedElsewhere = Object.keys(session.answers).length - visited;
  const completed = visited === corpus.questions.length;
  return <>
    <section className="hero container" aria-labelledby="home-heading">
      <div className="hero-copy">
        <h1 id="home-heading">Vos idées méritent<br /> plus qu’une <em>étiquette.</em></h1>
        <p>Qu’est-ce qui guide vos choix ? Explorez vos convictions et les arbitrages qui comptent pour vous, puis confrontez-les aux propositions des partis français.</p>
        <QuestionnairePicker size={session.questionnaireSize} onChange={onChoose} />
        <div className="hero-actions">
          <button className="button button-primary" onClick={onStart}>{completed ? 'Voir mes résultats' : visited ? 'Reprendre le questionnaire' : 'Commencer le questionnaire'}</button>
          <a href="#/programmes" className="text-link">Découvrir les programmes</a>
          <a href="#/resultats" className="text-link">Vérifier la couverture avant de répondre</a>
        </div>
        <div className="hero-meta">
          <span>{session.questionnaireSize} questions · 5 thèmes</span>
          <span className="privacy-note"><LockKeyhole size={16} aria-hidden="true" />Vos réponses restent sur cet appareil</span>
        </div>
        {visited > 0 && <p className="resume-note">{visited} / {session.questionnaireSize} questions parcourues. <a className="text-link" href="#/resultats">Retrouver mes résultats</a></p>}
        {savedElsewhere > 0 && <p className="saved-elsewhere">{savedElsewhere} autre{savedElsewhere > 1 ? 's' : ''} réponse{savedElsewhere > 1 ? 's' : ''} conservée{savedElsewhere > 1 ? 's' : ''} pour les parcours plus longs.</p>}
      </div>
      <aside className="topic-panel" aria-label="Les cinq thèmes du questionnaire">
        <h2>Cinq regards<br /> sur la politique</h2>
        <ul>{corpus.topics.map((topic) => <li key={topic.id}>
          <TopicIcon topicId={topic.id} size={25} />
          <span>{topic.id === 'international' ? 'Europe & monde' : topic.shortTitle}</span>
          <small>{corpus.questions.filter((question) => question.topicId === topic.id).length} questions</small>
        </li>)}</ul>
      </aside>
    </section>
    <section className="how-it-works container" aria-label="Comment fonctionne Repères">
      <div><h2>Répondre</h2><p>Des principes, des choix collectifs et des situations concrètes. Toute la place pour la nuance.</p></div>
      <div><h2>Comparer</h2><p>Choisissez les partis et explorez vos points d’accord sur une même base documentée.</p></div>
      <div><h2>Comprendre</h2><p>Remontez à chaque source. Les désaccords et les zones d’ombre font aussi partie du résultat.</p></div>
    </section>
    <section className="container pilot-invite"><h2>Le logement, le salaire, les soins, l’électricité</h2><p>Douze questions à essayer. Dites-nous comment vous les comprenez, puis découvrez où les sources font apparaître un désaccord.</p><a className="text-link" href="#/pilote">Essayer l’atelier de 12 questions</a></section>
    <section className="editorial-note container" aria-label="À propos de cette première version">
      <span className="editorial-dot" aria-hidden="true" />
      <p><strong>Un projet en construction, des limites visibles.</strong> {corpus.actors.filter(a=>a.kind === 'party').length} partis et {corpus.actors.filter(a=>a.kind === 'candidate').length} candidatures sont représentés, avec une couverture inégale. Les textes relus, les archives et les questions sans position établie restent distingués.</p>
      <a className="text-link" href="#/methode">Notre méthode</a>
    </section>
  </>;
}

function Questionnaire({ session, patch, navigate, storageAvailable }: { session: Session; patch: PatchSession; navigate: (route: Route) => void; storageAvailable: boolean }) {
  const corpus = useMemo(() => getQuestionnaireCorpus(corpusBank, session.questionnaireSize), [session.questionnaireSize]);
  const profile = QUESTIONNAIRE_PROFILES.find((item) => item.size === session.questionnaireSize)!;
  const question = corpus.questions[session.currentQuestion];
  const topic = corpus.topics.find((item) => item.id === question.topicId)!;
  const selected = session.answers[question.id];
  const visited = corpus.questions.filter((item) => Object.hasOwn(session.answers, item.id)).length;
  const hasAnswer = Object.hasOwn(session.answers, question.id);
  const heading = useRef<HTMLHeadingElement>(null);
  const previousQuestion = useRef(session.currentQuestion);
  const isLast = session.currentQuestion === corpus.questions.length - 1;
  useEffect(() => {
    if (previousQuestion.current !== session.currentQuestion && window.matchMedia('(max-width: 800px)').matches) {
      heading.current?.scrollIntoView({ block: 'start', behavior: 'instant' });
    }
    heading.current?.focus({ preventScroll: true });
    previousQuestion.current = session.currentQuestion;
  }, [session.currentQuestion]);
  const setAnswer = (value: AnswerValue | null) => patch((state) => ({ answers: { ...state.answers, [question.id]: value } }));
  function next() {
    if (!hasAnswer) return;
    if (isLast) navigate('resultats');
    else patch({ currentQuestion: session.currentQuestion + 1 });
  }
  function jumpToTopic(topicId: string) {
    const indices = corpus.questions.flatMap((item, index) => item.topicId === topicId ? [index] : []);
    const nextIndex = indices.find((index) => !Object.hasOwn(session.answers, corpus.questions[index].id)) ?? indices[0];
    patch({ currentQuestion: nextIndex });
  }
  return <div className="container questionnaire-page">
    <div className="questionnaire-topline"><a href="#/accueil" className="text-link exit-link">Quitter le questionnaire</a><div><span>{profile.label} · {session.questionnaireSize} questions</span><a href="#/accueil" className="text-link">Changer de parcours</a></div></div>
    <div className="questionnaire-layout">
      <aside className="journey-rail" aria-label="Progression du questionnaire">
        <h2>Votre parcours</h2>
        <p className="journey-count">Question {session.currentQuestion + 1} sur {corpus.questions.length}</p>
        <progress value={visited} max={corpus.questions.length} aria-label={`${visited} propositions parcourues sur ${corpus.questions.length}`} />
        <nav className="topic-nav" aria-label="Aller à un thème">{corpus.topics.map((item) => {
          const questions = corpus.questions.filter((q) => q.topicId === item.id);
          const count = questions.filter((q) => Object.hasOwn(session.answers, q.id)).length;
          return <button key={item.id} className={item.id === topic.id ? 'active' : ''} aria-current={item.id === topic.id ? 'step' : undefined} onClick={() => jumpToTopic(item.id)}>
            <TopicIcon topicId={item.id} /><span>{item.shortTitle}</span><small>{count} / {questions.length}</small>
          </button>;
        })}</nav>
        <div className="journey-note"><LockKeyhole size={17} aria-hidden="true" /><span>{storageAvailable ? 'Enregistré sur cet appareil' : 'Session ouverte uniquement'}</span></div>
        {visited > 0 && <a href="#/resultats" className="text-link early-results">Voir mes premiers résultats</a>}
      </aside>
      <section className="question-content" aria-labelledby="question-heading">
        <p className="topic-label">{topic.shortTitle}</p>
        <h1 id="question-heading" ref={heading} tabIndex={-1}>{question.statement}</h1>
        <p className="question-context">{question.context}</p>
        <details className="context-details" key={question.id}><summary>Comprendre les enjeux<span className="disclosure-mark" aria-hidden="true" /></summary><p>{question.tradeoff}</p></details>
        <fieldset className="answer-fieldset">
          <legend>Votre point de vue</legend>
          <div className="answer-options">{answerOptions.map((option) => <label key={`${question.id}-${option.value}`} className={`answer-option ${selected === option.value ? 'selected' : ''}`}>
            <input type="radio" name={`answer-${question.id}`} value={option.value} checked={selected === option.value} onChange={() => setAnswer(option.value)} />
            <span className="answer-circle" aria-hidden="true">{selected === option.value && <Check size={16} strokeWidth={2.5} />}</span>
            <span>{option.label}</span>
          </label>)}</div>
          <button className={`skip-answer text-link ${selected === null ? 'selected' : ''}`} aria-pressed={selected === null} onClick={() => setAnswer(null)}>
            {selected === null && <Check size={16} aria-hidden="true" />}Je ne sais pas / passer
          </button>
          {selected === null && <p className="skip-explanation" role="status">Cette question sera laissée en dehors de la comparaison.</p>}
        </fieldset>
        <div className="question-controls">
          <button className="button button-secondary" disabled={session.currentQuestion === 0} onClick={() => patch({ currentQuestion: session.currentQuestion - 1 })}>Précédente</button>
          <span className="question-counter">{session.currentQuestion + 1} / {corpus.questions.length}</span>
          <button className="button button-primary" disabled={!hasAnswer} onClick={next}>{isLast ? 'Voir mes résultats' : 'Question suivante'}</button>
        </div>
        <p className="question-help">Vous pouvez revenir sur chaque réponse. « Partagé·e » exprime une position intermédiaire ; passer laisse la question sans réponse.</p>
      </section>
    </div>
  </div>;
}

function Results({ session, patch, onExport, onReset, onExtend }: { session: Session; patch: PatchSession; onExport: () => void; onReset: () => void; onExtend: (size: QuestionnaireSize) => void }) {
  const [scope,setScope] = useState<'party'|'candidate'>(() => orderedActors.some(a => a.kind === 'candidate' && session.selectedActorIds.includes(a.id)) ? 'candidate' : 'party');
  const [plansOnly,setPlansOnly] = useState(()=>{try{return sessionStorage.getItem('reperes.plansOnly')==='true';}catch{return false;}});
  function choosePlansOnly(value:boolean) {
    setPlansOnly(value);
    try {sessionStorage.setItem('reperes.plansOnly',String(value));} catch { /* The current view remains usable. */ }
  }
  const corpus = useMemo(() => {
    const active = getQuestionnaireCorpus(corpusBank, session.questionnaireSize);
    return scope === 'party' && plansOnly ? withPublishedPartyPlans(active) : active;
  }, [session.questionnaireSize, scope, plansOnly]);
  function changeScope(next: 'party'|'candidate') {
    if (next !== scope) {
      setScope(next);
      patch({ selectedActorIds: [] });
    }
  }
  const nextProfile = QUESTIONNAIRE_PROFILES.find((profile) => profile.size > session.questionnaireSize);
  const [topicFilter, setTopicFilter] = useState('all');
  const report = useMemo(() => calculateComparison(corpus, session.answers, session.selectedActorIds, session.priorityTopicIds), [corpus, session]);
  const preflight = useMemo(() => coveragePreflight(corpus, report), [corpus, report]);
  const selectedActors = orderedActors.filter((actor) => session.selectedActorIds.includes(actor.id));
  const followups = useMemo(() => getFollowupQuestions(scope === 'party' && plansOnly ? withPublishedPartyPlans(corpusBank) : corpusBank, session.answers, session.selectedActorIds), [scope, plansOnly, session.answers, session.selectedActorIds]);
  const showIndices = report.eligible && report.commonQuestionIds.some(id => new Set(report.results.map(r=>r.items.find(i=>i.questionId===id)?.position.value)).size > 1);
  const commonSet = new Set(report.commonQuestionIds);
  const visibleQuestions = corpus.questions.filter((question) => topicFilter === 'all' || question.topicId === topicFilter);
  function toggleActor(id: string) {
    patch((state) => ({ selectedActorIds: state.selectedActorIds.includes(id) ? state.selectedActorIds.filter((actorId) => actorId !== id) : state.selectedActorIds.length < 4 ? [...state.selectedActorIds, id] : state.selectedActorIds }));
  }
  function togglePriority(id: string) {
    patch((state) => ({ priorityTopicIds: state.priorityTopicIds.includes(id) ? state.priorityTopicIds.filter((topicId) => topicId !== id) : state.priorityTopicIds.length < 3 ? [...state.priorityTopicIds, id] : state.priorityTopicIds }));
  }
  function showActorEvidence(actorId: string) {
    const target = document.getElementById(`evidence-${actorId}`);
    if (target instanceof HTMLDetailsElement) target.open = true;
    target?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    target?.querySelector('summary')?.focus({ preventScroll: true });
  }
  return <div className="container results-page">
    <div className="page-intro results-intro">
      <div><h1 className="page-heading">Vos points d’accord,<br />et vos différences.</h1><p className="page-description">Une comparaison fondée sur vos réponses et les propositions documentées.</p></div>
      <div className="results-actions"><button className="button button-secondary" onClick={onExport}><Download size={16} aria-hidden="true" />Exporter mes réponses</button><a className="button button-secondary" href="#/questionnaire">Modifier mes réponses</a></div>
    </div>
    <div className="result-profile-bar"><p><strong>Parcours {session.questionnaireSize} questions</strong><span>{getAnsweredCount(session.answers, corpus)} réponses exprimées · Les réponses des autres parcours restent conservées.</span></p>{nextProfile && <button className="button button-secondary" onClick={() => onExtend(nextProfile.size)}>Continuer avec {nextProfile.size} questions</button>}</div>
    <div className="results-layout">
      <aside className="party-selector" aria-labelledby="party-selector-title">
        <h2 id="party-selector-title">Choisir qui comparer</h2>
        <div className="scope-tabs">{(['party','candidate'] as const).map(kind=><button key={kind} className="button button-secondary" aria-pressed={kind===scope} onClick={()=>changeScope(kind)}>{kind==='party'?'Partis':'Candidatures'}</button>)}</div>
        <p>Choisissez 2 à 4 {scope === 'party' ? 'partis' : 'candidatures'}.</p>
        {scope === 'party' && <label className="filter-label">Sources pour la comparaison<select value={plansOnly?'plans':'reviewed'} onChange={e=>choosePlansOnly(e.target.value==='plans')}><option value="reviewed">Toutes les sources retenues</option><option value="plans">Plans publiés seuls</option></select></label>}
        <div className="party-options">{orderedActors.filter(actor=>actor.kind===scope).map((actor) => {
          const selected = session.selectedActorIds.includes(actor.id);
          const coverage = getActorCoverage(corpus, actor.id);
          return <label key={actor.id} className={`party-option ${selected ? 'selected' : ''}`}>
            <input type="checkbox" checked={selected} disabled={!selected && session.selectedActorIds.length >= 4} onChange={() => toggleActor(actor.id)} />
            <span><span className="party-name">{actor.name}</span><small>{coverage.eligibleCount} / {corpus.questions.length} positions explicites</small></span>
          </label>;
        })}</div>
        <p className="selector-help" aria-live="polite">{session.selectedActorIds.length} / 4 sélectionnés · Ordre alphabétique</p>
        <a className="text-link" href="#/programmes">Explorer toutes les sources</a>
      </aside>
      <section className="results-main" aria-label="Votre comparaison">
        <div className="comparison-notice notice">
          <h2>Les questions que vous pouvez comparer</h2>
          <p>Seules les questions documentées pour <strong>tous les acteurs sélectionnés</strong> entrent dans la comparaison.</p>
        </div>
        <div className="comparison-status" aria-live="polite">
          {preflight && <p><strong>Ce que les sources permettent : </strong>{describePreflight(preflight, report)}</p>}
          {(!preflight || report.answeredCount > 0) && <p>{report.reason}</p>}
          {selectedActors.length >= 2 && <div className="evidence-counts"><span><strong>{report.commonQuestionIds.length}</strong> réponses communes</span><span><strong>{report.commonFamilyIds.length}</strong> enjeux distincts</span><span><strong>{report.representedTopicIds.length}</strong> thèmes couverts</span></div>}
        </div>
        <ComparisonStory corpus={corpus} report={report} actors={selectedActors} answerLabel={answerLabel} />
        {selectedActors.length === 0 ? <div className="comparison-empty"><Landmark size={32} strokeWidth={1.4} aria-hidden="true" /><h2>À vous de choisir la comparaison.</h2><p>Sélectionnez les partis ou les candidatures qui vous intéressent. Les sources disponibles déterminent ce qui peut être comparé.</p></div> : showIndices && <div className="score-list" aria-label="Indices de proximité">{selectedActors.map((actor) => {
          const result = report.results.find((item) => item.actorId === actor.id)!;
          return <div className="score-row" key={actor.id}>
            <div className="score-name"><strong>{actor.shortName}</strong><small>{actor.name !== actor.shortName ? actor.name : 'Position documentée'}</small></div>
            <div className={`score-track ${result.score === null ? 'unavailable' : ''}`} aria-hidden="true"><span style={{ width: result.score === null ? 0 : `${result.score}%` }} /></div>
            <span className="score-value" aria-label={result.score === null ? 'Indice global indisponible' : `Indice de proximité : ${Math.round(result.score)} sur 100`}>{result.score === null ? '—' : <>{Math.round(result.score)}<small>/100</small></>}</span>
            <button className="text-link score-source-link" onClick={() => showActorEvidence(actor.id)}>Voir les propositions</button>
          </div>;
        })}</div>}
        {selectedActors.length > 0 && <p className="score-note">{showIndices ? 'Un indice de proximité sur cet échantillon, pas une probabilité de vote. Les questions liées à un même enjeu se partagent son poids. Changer les partis peut changer la base commune et les indices.' : `Les indices ne sont affichés que si vos réponses couvrent au moins ${report.minimumFamilies} enjeux communs sur ${report.minimumTopics} thèmes et si les positions documentées diffèrent sur au moins une question à laquelle vous avez répondu.`}</p>}
        {followups.length > 0 && <details className="theme-comparison"><summary>Approfondir un désaccord documenté ({followups.length})<span className="disclosure-mark" aria-hidden="true" /></summary>
          <p>Sur ces questions encore à découvrir, les acteurs sélectionnés ont pris des positions différentes. Vous pouvez choisir celle qui vous intéresse.</p>
          <ul>{followups.map(q => <li key={q.id}><button className="text-link" onClick={()=>{
            const size = Math.max(session.questionnaireSize, q.tier ?? 30) as QuestionnaireSize;
            patch({questionnaireSize:size,currentQuestion:getQuestionnaireCorpus(corpusBank,size).questions.findIndex(item=>item.id===q.id)});
            window.location.hash='/questionnaire';
          }}>{q.statement}</button> · Parcours {Math.max(session.questionnaireSize,q.tier ?? 30)}</li>)}</ul></details>}
        <details className="theme-comparison"><summary>Relire mes convictions par thème<span className="disclosure-mark" aria-hidden="true" /></summary>
          {corpus.topics.map(topic => {
            const expressed = corpus.questions.filter(q => q.topicId === topic.id && typeof session.answers[q.id] === 'number');
            if (!expressed.length) return null;
            return <section key={topic.id}><h3>{topic.shortTitle}</h3><ul>{expressed.map(q => <li key={q.id}>{q.statement} <strong>{answerLabel(session.answers[q.id])}</strong></li>)}</ul></section>;
          })}
          {!report.answeredCount && <p>Vos réponses exprimées apparaîtront ici.</p>}
        </details>
        <section className="priority-section" aria-labelledby="priorities-title">
          <h2 id="priorities-title">Ce qui compte pour vous</h2>
          <p>Donnez deux fois plus de poids à trois thèmes au maximum. Sans priorité, chaque thème couvert compte autant.</p>
          <div className="priority-options">{corpus.topics.map((topic) => <button key={topic.id} className={`priority-button ${session.priorityTopicIds.includes(topic.id) ? 'selected' : ''}`} aria-pressed={session.priorityTopicIds.includes(topic.id)} disabled={!session.priorityTopicIds.includes(topic.id) && session.priorityTopicIds.length >= 3} onClick={() => togglePriority(topic.id)}><TopicIcon topicId={topic.id} size={18} />{topic.shortTitle}{session.priorityTopicIds.includes(topic.id) && <span className="priority-weight">×2</span>}</button>)}</div>
          <span className="small muted" aria-live="polite">{session.priorityTopicIds.length} / 3 priorités</span>
        </section>
        {selectedActors.length >= 2 && report.commonQuestionIds.length > 0 && <details className="theme-comparison">
          <summary>Voir le détail par thème<span className="disclosure-mark" aria-hidden="true" /></summary>
          {!report.eligible && <p className="muted small">Aperçu partiel : les thèmes ci-dessous ne suffisent pas à établir un indice global.</p>}
          <div className="theme-table-wrap"><table><caption className="sr-only">Indices par thème sur les seules réponses communes</caption><thead><tr><th scope="col">Thème</th>{selectedActors.map((actor) => <th key={actor.id} scope="col">{actor.shortName}</th>)}</tr></thead><tbody>{corpus.topics.map((topic) => <tr key={topic.id}><th scope="row">{topic.shortTitle}<small>{report.results[0]?.themeScores.find((item) => item.topicId === topic.id)?.familyCount ?? 0} enjeu(x) · {report.results[0]?.themeScores.find((item) => item.topicId === topic.id)?.count ?? 0} question(s)</small></th>{selectedActors.map((actor) => <td key={actor.id}>{(() => { const theme = report.results.find((item) => item.actorId === actor.id)?.themeScores.find((item) => item.topicId === topic.id); return theme ? `${Math.round(theme.score)}/100` : '—'; })()}</td>)}</tr>)}</tbody></table></div>
        </details>}
        <section className="question-evidence-section" aria-labelledby="question-evidence-heading">
          <div className="section-heading-row"><h2 id="question-evidence-heading">Les propositions,<br className="mobile-break" /> une par une.</h2><label className="filter-label">Thème<select value={topicFilter} onChange={(event) => setTopicFilter(event.target.value)}><option value="all">Tous les thèmes</option>{corpus.topics.map((topic) => <option key={topic.id} value={topic.id}>{topic.shortTitle}</option>)}</select></label></div>
          <p className="muted">{getAnsweredCount(session.answers, corpus)} réponses exprimées · {report.skippedCount} question{report.skippedCount > 1 ? 's' : ''} passée{report.skippedCount > 1 ? 's' : ''}. Ouvrez une proposition pour comprendre les accords et les limites des sources.</p>
          <div className="question-evidence-list">{visibleQuestions.map((question) => <details className="question-evidence" key={question.id}>
            <summary><span><span className="question-evidence-topic">{corpus.topics.find((topic) => topic.id === question.topicId)?.shortTitle}</span><strong>{question.statement}</strong><span className="answer-summary">Votre réponse : <b>{answerLabel(session.answers[question.id])}</b></span></span><span className="disclosure-mark" aria-hidden="true" /></summary>
            <div className="question-evidence-body"><p className={`inclusion-note ${selectedActors.length >= 2 && commonSet.has(question.id) ? 'included' : ''}`}>{selectedActors.length < 2 ? 'Choisissez au moins deux acteurs pour établir une base commune de comparaison.' : commonSet.has(question.id) ? 'Incluse dans la base commune de cette comparaison.' : 'Hors de la base commune : réponse absente ou preuve insuffisante pour au moins un acteur sélectionné.'}</p>
              {selectedActors.length ? selectedActors.map((actor) => <div className="actor-question-evidence" key={actor.id}><h3>{actor.name}</h3><Evidence corpus={corpus} actorId={actor.id} questionId={question.id} /></div>) : <p>Faites une sélection pour afficher leurs propositions et leurs sources.</p>}
              <button className="text-link" onClick={() => { patch({ currentQuestion: corpus.questions.findIndex((item) => item.id === question.id) }); window.location.hash = '/questionnaire'; }}>Modifier cette réponse</button>
            </div>
          </details>)}</div>
        </section>
        {selectedActors.length > 0 && <section className="actor-evidence-section" aria-labelledby="actor-evidence-title"><h2 id="actor-evidence-title">Parcourir un dossier</h2><p className="muted">Toutes les notices du dossier, y compris celles exclues du calcul.</p>{selectedActors.map((actor) => <details className="actor-evidence" id={`evidence-${actor.id}`} key={actor.id}><summary>{actor.name}<span className="disclosure-mark" aria-hidden="true" /></summary><div>{corpus.questions.map((question) => <details className="actor-evidence-question" key={question.id}><summary>{question.statement}<span className="disclosure-mark" aria-hidden="true" /></summary><Evidence corpus={corpus} actorId={actor.id} questionId={question.id} /></details>)}</div></details>)}</section>}
        <div className="results-bottom"><a href="#/methode" className="text-link">Comprendre la méthode</a><button className="text-link reset-link" onClick={onReset}><RotateCcw size={16} aria-hidden="true" />Effacer les données du questionnaire</button></div>
      </section>
    </div>
  </div>;
}

function Footer() {
  return <footer className="site-footer container"><a className="wordmark" href="#/accueil" aria-label="Repères, accueil">repères</a><p>Des propositions. Des sources. Votre regard.</p><div><a href="#/pilote">Atelier</a><a href="#/methode">Méthode & confidentialité</a><span>Version exploratoire</span></div></footer>;
}

export default function App() {
  const [initial] = useState(() => readSession(corpusBank));
  const [session, setSession] = useState<Session>(() => initial.session ?? createEmptySession(corpusBank));
  const sessionChanged = useRef(initial.status === 'migrated');
  const [route, setRoute] = useState<Route>(currentRoute);
  const [storageAvailable, setStorageAvailable] = useState(initial.status !== 'unavailable');
  const [notice, setNotice] = useState(initial.status === 'migrated' ? 'Le questionnaire s’enrichit. Vos réponses aux propositions inchangées ont été conservées ; les nouvelles questions explorent les idées qui les sous-tendent.' : initial.status === 'incompatible' ? 'La session enregistrée correspond à une autre version. Elle est conservée séparément lorsque vous commencez une nouvelle session.' : initial.status === 'invalid' ? 'La session enregistrée n’a pas pu être restaurée. Elle est conservée séparément lorsque vous commencez une nouvelle session.' : initial.status === 'unavailable' ? 'L’enregistrement local est indisponible. Vos réponses restent utilisables dans cet onglet ; pensez à les exporter.' : '');
  const [resetFailed, setResetFailed] = useState(false);
  const resetDialog = useRef<HTMLDialogElement>(null);
  const main = useRef<HTMLElement>(null);
  const patch: PatchSession = (change) => {
    sessionChanged.current = true;
    setSession((state) => ({ ...state, ...(typeof change === 'function' ? change(state) : change), updatedAt: new Date().toISOString() }));
  };
  function navigate(destination: Route) { window.location.hash = `/${destination}`; }
  function chooseSize(size: QuestionnaireSize) {
    patch((current) => changeQuestionnaireSize(corpusBank, current, size));
  }
  function startQuestionnaire() {
    const activeQuestions = getQuestionnaireCorpus(corpusBank, session.questionnaireSize).questions;
    if (activeQuestions.every((question) => Object.hasOwn(session.answers, question.id))) {
      navigate('resultats');
      return;
    }
    patch({ currentQuestion: getNextUnansweredIndex(corpusBank, session.answers, session.questionnaireSize) });
    navigate('questionnaire');
  }
  function extendQuestionnaire(size: QuestionnaireSize) {
    chooseSize(size);
    navigate('questionnaire');
  }
  useEffect(() => { const handler = () => setRoute(currentRoute()); window.addEventListener('hashchange', handler); return () => window.removeEventListener('hashchange', handler); }, []);
  useEffect(() => {
    const titles: Record<Route, string> = { accueil: 'Vos idées, en perspective', questionnaire: 'Le questionnaire', resultats: 'Votre comparaison', programmes: 'Les programmes', methode: 'La méthode', pilote: 'Atelier de douze questions' };
    document.title = `Repères — ${titles[route]}`;
    window.scrollTo({ top: 0, behavior: 'instant' });
    // The question owns its heading focus; don't replace it with the page landmark
    // when an answered question is opened from results, history, or a reload.
    if (route !== 'questionnaire') main.current?.focus({ preventScroll: true });
  }, [route]);
  useEffect(() => {
    if (!sessionChanged.current) return;
    const saved = saveSession(corpusBank, session);
    setStorageAvailable(saved);
    if (!saved) setNotice('Le navigateur ne permet pas d’enregistrer vos réponses. Elles restent disponibles dans cet onglet ; pensez à les exporter.');
  }, [session]);
  function exportAnswers() {
    const content = formatSessionExport(corpusBank, session);
    const objectUrl = URL.createObjectURL(new Blob([content], { type: 'application/json;charset=utf-8' }));
    const link = document.createElement('a');
    link.href = objectUrl;
    link.download = `reperes-mes-reponses-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link); link.click(); link.remove();
    window.setTimeout(() => URL.revokeObjectURL(objectUrl), 1000);
    setNotice('L’export de vos réponses a été préparé sur cet appareil.');
  }
  function resetAnswers() {
    if (!clearSession()) {
      // Deletion can fail partway through. Keep the open session and allow retry.
      setResetFailed(true);
      return;
    }
    setResetFailed(false);
    sessionChanged.current = false;
    setSession(createEmptySession(corpusBank));
    resetDialog.current?.close();
    setNotice('Les données du questionnaire ont été effacées de cet appareil. L’atelier n’a pas été modifié.');
    navigate('accueil');
  }
  return <>
    <a href="#main-content" className="skip-link" onClick={(event) => { event.preventDefault(); main.current?.focus(); }}>Aller au contenu</a>
    <Header route={route} />
    {notice && <div className="global-notice container" role="status"><p>{notice}</p><button onClick={() => setNotice('')} aria-label="Fermer le message"><X size={18} /></button></div>}
    <main id="main-content" ref={main} tabIndex={-1}>
      {route === 'accueil' && <Home session={session} onStart={startQuestionnaire} onChoose={chooseSize} />}
      {route === 'questionnaire' && <Questionnaire session={session} patch={patch} navigate={navigate} storageAvailable={storageAvailable} />}
      {route === 'resultats' && <Results session={session} patch={patch} onExport={exportAnswers} onReset={() => { setResetFailed(false); resetDialog.current?.showModal(); }} onExtend={extendQuestionnaire} />}
      {route === 'programmes' && <Programmes corpus={corpusBank} onStart={startQuestionnaire} />}
      {route === 'pilote' && <Suspense fallback={<p className="container" role="status">Chargement de l’atelier…</p>}><Pilot /></Suspense>}
      {route === 'methode' && <Method corpus={corpusBank} onStart={startQuestionnaire} />}
    </main>
    <Footer />
    <dialog ref={resetDialog} className="reset-dialog" aria-labelledby="reset-heading" aria-describedby="reset-description">
      <h2 id="reset-heading">Effacer les données du questionnaire ?</h2>
      <p id="reset-description">Sur cet appareil, les réponses de tous vos parcours, les partis sélectionnés, les priorités et les anciennes sessions du questionnaire seront effacés. Les réponses et remarques de l’atelier sont conservées. Vous pouvez exporter vos réponses avant de les effacer.</p>
      {resetFailed && <p role="alert">La suppression n’a pas pu être terminée. Certaines données du questionnaire peuvent rester sur cet appareil. Vous pouvez réessayer.</p>}
      <div className="dialog-actions">
        <button className="button button-secondary" onClick={() => resetDialog.current?.close()}>Annuler</button>
        <button className="button button-primary" onClick={resetAnswers}>Effacer le questionnaire</button>
      </div>
    </dialog>
  </>;
}
