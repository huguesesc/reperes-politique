import { describe, expect, it } from 'vitest';
import { calculateComparison } from './scoring';
import { coveragePreflight, describePreflight } from './coveragePreflight';
import { getQuestionnaireCorpus } from './questionnaire';
import type { Answers, Corpus, Position } from './types';

function fixture(): Corpus {
  const topics = Array.from({ length: 3 }, (_, i) => ({ id: 't'+i, title:'', shortTitle:'', description:'', color:'' }));
  const questions = Array.from({ length: 9 }, (_, i) => ({
    id:'q'+i, topicId:topics[i % 3].id, familyId:'f'+i, tier:i < 6 ? 30 as const : 60 as const,
    statement:'', context:'', tradeoff:'',
  }));
  const actors = ['a','b','c','d','e'].map(id => ({ id, name:id, shortName:id, kind:'party' as const, color:'', description:'' }));
  const sources = [{ id:'s', title:'Synthetic', url:'https://example.org/fixture', publisher:'Fiction', documentDate:null, checkedAt:'2026-01-01', kind:'fixture' }];
  const positions: Position[] = actors.flatMap(a => questions.map(q => ({
    actorId:a.id, questionId:q.id, value:1, status:'supported', reviewStatus:'assistant-reviewed',
    summary:'Synthetic fixture', locator:'fixture', sourceIds:['s'],
  })));
  return { topics, questions, actors, sources, positions, version:'test', checkedAt:'', researchCutoff:'', reviewStatus:'fixture' };
}
function inspect(c: Corpus, ids = ['a','b'], answers: Answers = {}) {
  const r = calculateComparison(c, answers, ids);
  return coveragePreflight(c,r);
}
describe('available evidence, never a pre-answer ranking', () => {
  it('distinguishes no common evidence from no answers or joint agreement', () => {
    const c=fixture(); c.positions.filter(p=>p.actorId==='b').forEach(p=>{p.reviewStatus='historical';});
    expect(inspect(c)).toEqual({state:'no-common-evidence',questions:0,families:0,topics:0,differentQuestions:0});
  });
  it('counts unique families rather than repeated propositions', () => {
    const c=fixture(); c.questions[7].familyId='f1'; c.questions[8].familyId='f2';
    expect(inspect(c)).toMatchObject({state:'insufficient-breadth',questions:9,families:7,topics:3});
  });
  it('also enforces the distinct topic gate', () => {
    const c=fixture(); c.questions.forEach(q=>{if(q.topicId==='t2') q.topicId='t1';});
    expect(inspect(c)).toMatchObject({state:'insufficient-breadth',families:9,topics:2});
  });
  it('distinguishes adequate breadth with identical documented positions at the exact gate', () => {
    const c=fixture(); c.questions.pop();
    expect(inspect(c)).toEqual({state:'no-documented-difference',questions:8,families:8,topics:3,differentQuestions:0});
  });
  it('even one differing position among four actors is a possibility, not four rankings', () => {
    const c=fixture(), ids=['a','b','c','d'];
    c.positions.find(p=>p.actorId==='c' && p.questionId==='q8')!.value=-1;
    const r=calculateComparison(c,{},ids);
    expect(r.eligible).toBe(false); expect(r.results.every(x=>x.score===null)).toBe(true);
    expect(inspect(c,ids)).toEqual({state:'difference-available',questions:9,families:9,topics:3,differentQuestions:1});
    expect(inspect(c,ids,{q8:null,q0:0})).toEqual(inspect(c,ids));
    expect(inspect(c,[...ids].reverse())).toEqual(inspect(c,ids));
    expect(describePreflight(inspect(c,ids)!,r)).not.toMatch(/(100|%)/);
  });
  it('recomputes availability on the active path and source-filtered corpus', () => {
    const c=fixture(); c.positions.find(p=>p.actorId==='b'&&p.questionId==='q8')!.value=-1;
    expect(inspect(getQuestionnaireCorpus(c,30))).toMatchObject({state:'insufficient-breadth',questions:6,differentQuestions:0});
    expect(inspect(getQuestionnaireCorpus(c,60))?.state).toBe('difference-available');
    const filtered={...c, positions:c.positions.filter(p=>p.actorId!=='b'||p.questionId!=='q8')};
    expect(inspect(filtered)).toMatchObject({state:'no-documented-difference',questions:8});
  });
  it('does not present group evidence for unknown, too few or too many actors', () => {
    for(const ids of [[],['a'],['a','b','x'],['a','b','c','d','e']]) expect(inspect(fixture(),ids)).toBeNull();
  });
});
