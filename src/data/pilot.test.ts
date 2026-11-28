import { expect, it } from 'vitest';
import { corpus } from './corpus';
import { pilotEvidence, pilotQuestions, pilotReview } from './pilot';
import { getFollowupQuestions } from '../domain/followupQuestions';
import { getQuestionPosition, isEligiblePosition } from '../domain/scoring';

it('has four workshop subjects with one principle, tradeoff and application each',()=>{
  expect(new Set(pilotQuestions.map(q=>q.id)).size).toBe(12);
  for(const topic of new Set(pilotQuestions.map(q=>q.topic))) {
    expect(pilotQuestions.filter(q=>q.topic===topic).map(q=>q.kind).sort()).toEqual(['application','principle','tradeoff']);
  }
});
it('only presents one attributed position per actor and question',()=>{
  const pairs=new Set<string>();
  for(const p of pilotEvidence) {
    const key=p.actorId+'/'+p.questionId;
    expect(pairs.has(key),key).toBe(false);pairs.add(key);
    expect(corpus.actors.some(a=>a.id===p.actorId),key).toBe(true);
    expect(pilotQuestions.some(q=>q.id===p.questionId),key).toBe(true);
    expect([-1,1]).toContain(p.value);
    for(const prop of [p.summary,p.locator,p.author,p.sourceKind]) expect(prop?.trim().length,key).toBeGreaterThan(0);
    expect(new URL(p.url).protocol,key).toBe('https:');
    for(const source of p.corroboration ?? []) expect(new URL(source.url).protocol,key).toBe('https:');
  }
  for(const q of pilotQuestions) expect(pilotEvidence.some(e=>e.questionId===q.id),q.id).toBe(true);
  for(const row of pilotReview) expect(corpus.actors.some(a=>a.id===row.actorId),row.actorId).toBe(true);
});
it('offers only new questions with an evidenced disagreement for the complete selection',()=>{
  const actors=['ps','lfi'];
  const choices=getFollowupQuestions(corpus,{},actors);
  expect(choices.length).toBeGreaterThan(0);
  for(const q of choices) {
    const positions=actors.map(a=>getQuestionPosition(corpus,a,q.id));
    expect(positions.every(p=>isEligiblePosition(corpus,p))).toBe(true);
    expect(new Set(positions.map(p=>p!.value)).size).toBe(2);
  }
  expect(getFollowupQuestions(corpus,{[choices[0].id]:null},actors)).not.toContain(choices[0]);
  expect(getFollowupQuestions(corpus,{},['ps'])).toEqual([]);
});
