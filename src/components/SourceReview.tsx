import { useState } from 'react';
import review from '../data/source-review.json';
import { formatEvidenceDate } from './Evidence';

export function SourceReview() {
  const [kind,setKind] = useState('');
  const [decision,setDecision] = useState('');
  const visible = review.filter(row => (!kind || row.type === kind) && (!decision || row.decision === decision));
  const options = (items: string[]) => [...new Set(items)].sort((a,b) => a.localeCompare(b,'fr')).map(item => <option key={item}>{item}</option>);
  return <details className="research-source-register"><summary>Examiner les décisions de revue des sources des partis</summary>
    <p>Chaque décision porte sur un document. Une source retenue doit encore établir la position sur la question précise.</p>
    <div className="pilot-switch"><label>Type de document <select value={kind} onChange={e=>setKind(e.target.value)}><option value="">Tous les types</option>{options(review.map(row=>row.type))}</select></label>
    <label>Décision <select value={decision} onChange={e=>setDecision(e.target.value)}><option value="">Toutes les décisions</option>{options(review.map(row=>row.decision))}</select></label></div>
    <p aria-live="polite">{visible.length} documents sur {review.length}</p>
    {visible.map(row=><details key={row.id} className="pilot-source"><summary>{row.title} · {row.decision}</summary><p>{row.author} · {row.type} · {formatEvidenceDate(row.date)}</p><p>{row.reason}</p><a className="text-link" href={row.url} target="_blank" rel="noreferrer">Consulter le document</a></details>)}
  </details>;
}
