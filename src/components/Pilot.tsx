import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { corpus } from '../data/corpus';
import { pilotQuestions, pilotEvidence, pilotReview, topicNames } from '../data/pilot';
import { answerOptions } from '../domain/answerLabels';
import { blankNote, blankPilot, parsePilot, pilotFeedback, pilotStorageKey } from '../domain/pilotSession';
import type { PilotState } from '../domain/pilotSession';
import type { AnswerValue } from '../domain/types';
import { formatEvidenceDate } from './Evidence';

const sourceLabels: Record<string,string> = {'endorsed-programme':'Programme collectif repris par une candidature', programme:'Programme', resolution:'Résolution', convention:'Convention', 'party-statement':'Prise de position du parti', 'candidate-programme':'Programme de candidature', 'candidate-speech':'Intervention de candidature'};
const ids = pilotQuestions.map(q => q.id);
function PilotSources() {
  const [id,setId] = useState(ids[0]);
  const [kind,setKind] = useState('party');
  const [sourceKind,setSourceKind] = useState('');
  const eligibleEvidence = pilotEvidence.filter(e => !sourceKind || e.sourceKind === sourceKind);
  const question = pilotQuestions.find(q => q.id === id)!;
  const actors = corpus.actors.filter(a => a.kind === kind).sort((a,b)=>a.name.localeCompare(b.name,'fr'));
  const count = actors.filter(a => eligibleEvidence.some(e=>e.actorId===a.id && e.questionId===id)).length;
  return <section className="pilot-work">
    <h2>Qui s’est prononcé sur cette question ?</h2>
    <label>Question <select value={id} onChange={e=>setId(e.target.value)}>{pilotQuestions.map(q=><option value={q.id} key={q.id}>{topicNames[q.id[0]]} · {q.statement}</option>)}</select></label>
    <p>{question.context}</p>
    <div className="scope-tabs">{['party','candidate'].map(k=><button key={k} className="button button-secondary" aria-pressed={kind===k} onClick={()=>setKind(k)}>{k==='party'?'Partis':'Candidatures'}</button>)}</div>
    <label>Sources affichées <select value={sourceKind} onChange={e=>setSourceKind(e.target.value)}><option value="">Toutes les sources retenues</option>{[...new Set(pilotEvidence.map(e=>e.sourceKind).filter((k): k is string=>!!k))].sort().map(k=><option value={k} key={k}>{sourceLabels[k] ?? k}</option>)}</select></label>
    <p aria-live="polite"><strong>{count} sur {actors.length}</strong> avec une position directement étayée. Une case vide laisse la question ouverte.</p>
    {actors.map(actor=>{
      const evidence=eligibleEvidence.filter(e=>e.actorId===actor.id && e.questionId===id);
      const reviews=pilotReview.filter(r=>r.actorId===actor.id && r.topic===question.topic);
      return <details key={actor.id+'-'+id} className="pilot-source"><summary>{actor.name} · {evidence.length ? (evidence[0].value===1?'En faveur':'En opposition'):sourceKind?'Aucune position dans ce filtre':'Position non établie'}</summary>
        {evidence.map((e,i)=><div key={i}><p>{e.summary}</p><small>{e.author} · {formatEvidenceDate(e.date)}{e.sourceKind && ` · ${sourceLabels[e.sourceKind] ?? e.sourceKind}`}</small><p>Passage · {e.locator}</p><a className="text-link" href={e.url} target="_blank" rel="noreferrer">Lire la source</a>
          {e.corroboration?.map(c=><p key={c.url}>Pièce complémentaire · {c.author} · {formatEvidenceDate(c.date)}. {c.locator} <a className="text-link" href={c.url} target="_blank" rel="noreferrer">Vérifier l’attribution</a></p>)}</div>)}
        {!evidence.length && !reviews.length && <p>{sourceKind ? "Le filtre sélectionné ne contient aucune preuve pour cet acteur et cette question." : "Aucun passage suffisamment précis n’a été retenu pour cet acteur et cette question."}</p>}
        {reviews.length>0 && <details className="story-source"><summary>Notes de recherche sur ce thème</summary>{reviews.map((r,i)=><p key={i}>{r.reason} {r.url && <a className="text-link" href={r.url} target="_blank" rel="noreferrer">Document examiné</a>}</p>)}</details>}
      </details>;
    })}
  </section>;
}

export function Pilot() {
  const [state,setState] = useState<PilotState>(()=>{try{return parsePilot(localStorage.getItem(pilotStorageKey),ids);}catch{return blankPilot();}});
  const [saveFailed,setSaveFailed] = useState(false);
  const [view,setView] = useState<'questions'|'sources'>('questions');
  const [includeOpinions,setIncludeOpinions] = useState(false);
  const [exported,setExported] = useState(false);
  const [confirmReset,setConfirmReset] = useState(false);
  const [resetFailed,setResetFailed] = useState(false);
  const dirty = useRef(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const resetPromptId = useId();
  const resetTrigger = useRef<HTMLButtonElement>(null);
  const cancelReset = useRef<HTMLButtonElement>(null);
  const afterReset = useRef<'trigger'|'heading'|null>(null);
  useLayoutEffect(() => {
    if (confirmReset) {
      cancelReset.current?.focus();
    } else if (afterReset.current) {
      (afterReset.current === 'heading' ? heading.current : resetTrigger.current)?.focus();
      afterReset.current = null;
    }
  }, [confirmReset]);
  function update(fn: (current: PilotState) => PilotState) {dirty.current=true;setExported(false);setState(fn);}
  useEffect(()=>{if(!dirty.current)return;try{localStorage.setItem(pilotStorageKey,JSON.stringify(state));setSaveFailed(false);}catch{setSaveFailed(true);}},[state]);
  const q = pilotQuestions[state.step];
  const note = q ? state.notes[q.id] ?? blankNote : blankNote;
  const complete = Object.keys(state.answers).length;
  function go(step:number) {update(s=>({...s,step})); requestAnimationFrame(()=>heading.current?.focus());}
  function answer(value: AnswerValue|null) {update(s=>({...s,answers:{...s.answers,[q.id]:value}}));}
  function annotate(field:keyof typeof blankNote,value:string) {update(s=>({...s,notes:{...s.notes,[q.id]:{...blankNote,...s.notes[q.id],[field]:value}}}));}
  function exportFeedback() {
    const url=URL.createObjectURL(new Blob([JSON.stringify(pilotFeedback(state,ids,includeOpinions),null,2)],{type:'application/json'}));
    const link=document.createElement('a');link.href=url;link.download='reperes-retour-atelier.json';link.click();setTimeout(()=>URL.revokeObjectURL(url),1000);setExported(true);
  }
  function reset() {
    try { localStorage.removeItem(pilotStorageKey); }
    catch { setResetFailed(true); return; }
    dirty.current=false;
    setSaveFailed(false);setResetFailed(false);setState(blankPilot());setView('questions');
    afterReset.current = 'heading';
    setConfirmReset(false);setExported(false);setIncludeOpinions(false);
  }
  return <div className="pilot-page container">
    <div className="page-intro"><div><h1 className="page-heading">L’atelier des questions.</h1><p className="page-description">Logement, pouvoir d’achat, soins et électricité. Essayez douze questions et dites-nous ce qu’elles veulent dire pour vous.</p></div></div>
    <div className="pilot-switch"><button className="button button-secondary" aria-pressed={view==='questions'} onClick={()=>setView('questions')}>Essayer les questions</button><button className="button button-secondary" aria-pressed={view==='sources'} onClick={()=>{setView('sources');update(s=>({...s,sawSources:true}));}}>Explorer les sources</button></div>
    {view==='sources' ? <PilotSources/> : q ? <section className="pilot-work">
      <p className="topic-label">{topicNames[q.id[0]]} · Question {state.step+1} sur {ids.length}</p>
      <h2 ref={heading} tabIndex={-1}>{q.statement}</h2><p>{q.context}</p>
      <fieldset className="answer-fieldset"><legend>Votre point de vue</legend><div className="answer-options">{answerOptions.map(o=><label key={q.id+o.value} className={'answer-option '+(state.answers[q.id]===o.value?'selected':'')}><input type="radio" name={'pilot-'+q.id} checked={state.answers[q.id]===o.value} onChange={()=>answer(o.value)}/><span className="answer-circle" aria-hidden="true">{state.answers[q.id]===o.value?'✓':''}</span><span>{o.label}</span></label>)}</div>
        <button className="text-link skip-answer" aria-pressed={state.answers[q.id]===null} onClick={()=>answer(null)}>{state.answers[q.id]===null?'✓ ':''}Je ne sais pas / passer</button></fieldset>
      <details className="pilot-feedback" key={q.id}><summary>Comment avez-vous compris cette question ?</summary>
        <label>Avec vos propres mots, quel choix vous demande-t-on de faire ?<textarea value={note.paraphrase} onChange={e=>annotate('paraphrase',e.target.value)}/></label>
        <label>Ce choix compte-t-il pour vous ? <select value={note.relevance} onChange={e=>annotate('relevance',e.target.value)}><option value="">Sans réponse</option>{['Beaucoup','Un peu','Très peu'].map(v=><option key={v}>{v}</option>)}</select></label>
        <label>Un mot peu clair, une option manquante ou un parti auquel la formulation vous fait penser ?<textarea value={note.issue} onChange={e=>annotate('issue',e.target.value)}/></label>
      </details>
      <div className="pilot-actions"><button className="button button-secondary" disabled={state.step===0} onClick={()=>go(state.step-1)}>Précédente</button><button className="button button-primary" disabled={!Object.hasOwn(state.answers,q.id)} onClick={()=>go(state.step+1)}>{state.step+1===ids.length?'Terminer l’atelier':'Question suivante'}</button></div>
      <p>{complete} / {ids.length} questions parcourues. Les réponses sont conservées sur cet appareil.</p>
    </section> : <section className="pilot-work"><h2 ref={heading} tabIndex={-1}>Quels choix manquent encore ?</h2>
      <p>Vous avez parcouru {complete} questions. Ces quatre sujets servent à évaluer les formulations. Leurs sources se consultent question par question.</p>
      <label>Quel autre choix politique vous concerne dans la vie quotidienne ?<textarea value={state.missingTopic} onChange={e=>update(s=>({...s,missingTopic:e.target.value}))}/></label>
      <p>L’export contient vos remarques et les questions parcourues. Vous choisissez ensuite à qui le transmettre.</p>
      <label><input type="checkbox" checked={includeOpinions} onChange={e=>setIncludeOpinions(e.target.checked)}/> Inclure aussi mes réponses politiques</label>
      <div className="pilot-actions"><button className="button button-primary" onClick={exportFeedback}>Exporter mon retour</button><button className="button button-secondary" onClick={()=>go(0)}>Relire mes réponses</button></div>
      {exported && <p role="status">Votre fichier de retour a été préparé.</p>}
    </section>}
    {saveFailed && <p role="status">Le stockage local est indisponible. Vous pouvez poursuivre dans cet onglet et exporter votre retour à la fin.</p>}
    <div className="pilot-shelf">{confirmReset ? <>
      <p id={resetPromptId}>Effacer les réponses et les remarques de cet atelier sur cet appareil ? Les données du questionnaire sont conservées.</p>
      {resetFailed && <p role="alert">Les données de l’atelier n’ont pas pu être effacées de cet appareil. Vous pouvez réessayer.</p>}
      <div className="pilot-actions">
        <button ref={cancelReset} aria-describedby={resetPromptId} className="button button-secondary" onClick={()=>{afterReset.current='trigger';setConfirmReset(false);}}>Annuler</button>
        <button className="button button-secondary" onClick={reset}>Effacer l’atelier</button>
      </div>
    </>:<button ref={resetTrigger} className="text-link" onClick={()=>{setResetFailed(false);setConfirmReset(true);}}>Réinitialiser cet atelier</button>}</div>
  </div>;
}
