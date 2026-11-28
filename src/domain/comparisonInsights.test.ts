import { describe, expect, it } from 'vitest';
import { corpus, withPublishedPartyPlans } from '../data/corpus';
import { calculateComparison } from './scoring';
import { describeComparison } from './comparisonInsights';
import { blankPilot, parsePilot, pilotFeedback } from './pilotSession';
import type { Answers } from './types';

describe('explaining the real comparison',()=>{
  const ids=['lfi','ps'];
  const all: Answers = Object.fromEntries(corpus.questions.map(q=>[q.id,1]));
  it('shows agreements and missing evidence without filling gaps',()=>{
    const r=calculateComparison(corpus,all,ids);
    const s=describeComparison(r);
    expect(r.eligible).toBe(true);
    expect(s.consensus.length+s.differences.length+s.missing).toBe(90);
    expect(s.consensus.length).toBeGreaterThan(0);
    expect(s.differences.length).toBeGreaterThan(0);
  });
  it.each([0,0.5,1] as const)('matches a full recalculation for each endpoint with priority weighting, answer %s',value=>{
    const answers=Object.fromEntries(corpus.questions.map(q=>[q.id,value]));
    const r=calculateComparison(corpus,answers,ids,['economy']);
    const sign=(v:number)=>Math.abs(v)<1e-8?0:Math.sign(v);
    for(const item of describeComparison(r).differences) {
      for(const next of [-1,1] as const) {
        const n=calculateComparison(corpus,{...answers,[item.id]:next},ids,['economy']);
        const oldOrder=sign(r.results[0].score!-r.results[1].score!);
        const newOrder=sign(n.results[0].score!-n.results[1].score!);
        expect(item.changes.some(c=>c.value===next)).toBe(newOrder!==0 && newOrder!==oldOrder);
      }
    }
  });
  it('withholds sensitivity when breadth is insufficient',()=>{
    const r=calculateComparison(corpus,{E01:1},ids);
    expect(r.eligible).toBe(false);
    expect(describeComparison(r).differences.flatMap(i=>i.changes)).toEqual([]);
  });
  it('limits the plan view to attributable published party plans',()=>{
    const strict=withPublishedPartyPlans(corpus);
    expect(strict.positions.length).toBeGreaterThan(0);
    expect(strict.positions.length).toBeLessThan(corpus.positions.length);
    expect(strict.positions.some(p=>p.actorId.startsWith('cand-'))).toBe(false);
  });
});
describe('locally collected pilot feedback',()=>{
  it('handles damaged data and limits records to the current questions',()=>{
    expect(parsePilot('{',['H1'])).toEqual(blankPilot());
    expect(parsePilot('{"answers":{"H1":0,"unknown":1},"step":999}',['H1']).answers).toEqual({H1:0});
  });
  it('can export feedback without supplying political answers',()=>{
    const state={...blankPilot(),answers:{H1:0 as const,H2:null}};
    const safe=pilotFeedback(state,['H1','H2','H3'],false);
    expect(safe.questions.map(q=>q.progress)).toEqual(['answered','skipped','unvisited']);
    expect(safe.questions.some(q=>'answer' in q)).toBe(false);
    expect(pilotFeedback(state,['H1'],true).questions[0].answer).toBe(0);
  });
});
