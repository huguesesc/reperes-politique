import { writeFileSync } from 'node:fs';
import { corpus, withPublishedPartyPlans } from '../src/data/corpus';
import { getQuestionnaireCorpus } from '../src/domain/questionnaire';
import { calculateComparison, getQuestionPosition, isEligiblePosition } from '../src/domain/scoring';
import { describeComparison } from '../src/domain/comparisonInsights';

const dir = new URL('../research/2026-11-29/', import.meta.url);
function write(name:string, rows:(string|number)[][]) {
  const data=rows.map(row=>row.map(value=>'"'+String(value).replaceAll('"','""')+'"').join(',')).join('\n');
  writeFileSync(new URL(name,dir),data+'\n');
}
const questions: (string|number)[][]=[['Question','Énoncé','Enjeu','Parcours minimal','Acteurs','Sources','Pour','Contre','Position directe manquante']];
const pairs: (string|number)[][]=[['Parcours','Acteurs','Sources','Premier','Second','Questions communes','Enjeux communs','Thèmes','Positions concordantes','Positions divergentes','Indice possible']];
for (const kind of ['party','candidate']) {
  const actors=corpus.actors.filter(a=>a.kind===kind);
  for (const sourceView of (kind==='party'?['Revue complète','Plans publiés']:['Revue complète'])) {
    const base=sourceView==='Plans publiés'?withPublishedPartyPlans(corpus):corpus;
    for (const q of base.questions) {
      const values=actors.map(a=>getQuestionPosition(base,a.id,q.id)).filter(p=>isEligiblePosition(base,p)).map(p=>p!.value);
      questions.push([q.id,q.statement,q.familyId!,q.tier!,kind,sourceView,values.filter(v=>v===1).length,values.filter(v=>v===-1).length,actors.length-values.length]);
    }
    for (const size of [30,60,90] as const) {
      const active=getQuestionnaireCorpus(base,size);
      const answers=Object.fromEntries(active.questions.map(q=>[q.id,0 as const]));
      for (const [i,a] of actors.entries()) for (const b of actors.slice(i+1)) {
        const r=calculateComparison(active,answers,[a.id,b.id]);
        const s=describeComparison(r);
        pairs.push([size,kind,sourceView,a.shortName,b.shortName,r.commonQuestionIds.length,r.commonFamilyIds.length,r.representedTopicIds.length,s.consensus.length,s.differences.length,r.eligible?'Oui':'Non']);
      }
    }
  }
}
write('audit-questions.csv',questions);
write('audit-paires.csv',pairs);
