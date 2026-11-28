import { describe, expect, it } from 'vitest';
import { corpus } from './corpus';
import bank from './question-bank.json';
import { LEGACY_QUESTION_STATEMENTS } from '../domain/legacy';
import { getQuestionnaireCorpus, getQuestionnaireQuestions } from '../domain/questionnaire';
import { isEligiblePosition } from '../domain/scoring';

describe('published editorial bank', () => {
  it('contains 90 unique questions around 30 issues in five themes', () => {
    expect(corpus.questions).toHaveLength(90);
    expect(corpus.families).toHaveLength(30);
    expect(corpus.topics).toHaveLength(5);
    expect(new Set(corpus.questions.map((question) => question.id)).size).toBe(90);
    expect(new Set(corpus.questions.map((question) => question.statement)).size).toBe(90);
    expect(new Set(corpus.families!.map((family) => family.id)).size).toBe(30);
    expect(corpus.version).toBe(bank.version);
  });

  it('gives every issue one principle, one trade-off and one application', () => {
    for (const family of corpus.families!) {
      const questions = corpus.questions.filter((question) => question.familyId === family.id);
      expect(questions, family.id).toHaveLength(3);
      expect(questions.map((question) => question.kind).sort(), family.id).toEqual(['application', 'principle', 'tradeoff']);
      expect(questions.map((question) => question.tier).sort(), family.id).toEqual([30, 60, 90]);
      expect(questions.every((question) => question.topicId === family.topicId), family.id).toBe(true);
    }
  });

  it('keeps the requested core balance and all five themes in each tier', () => {
    const core = getQuestionnaireQuestions(corpus, 30);
    expect(core.filter((question) => question.kind === 'principle')).toHaveLength(15);
    expect(core.filter((question) => question.kind === 'tradeoff')).toHaveLength(10);
    expect(core.filter((question) => question.kind === 'application')).toHaveLength(5);
    const middle = getQuestionnaireQuestions(corpus, 60);
    expect(middle.filter((question) => question.kind === 'principle')).toHaveLength(27);
    expect(middle.filter((question) => question.kind === 'tradeoff')).toHaveLength(18);
    expect(middle.filter((question) => question.kind === 'application')).toHaveLength(15);
    for (const topic of corpus.topics) {
      expect(corpus.families!.filter((family) => family.topicId === topic.id), topic.id).toHaveLength(6);
      for (const tier of [30, 60, 90]) {
        expect(corpus.questions.filter((question) => question.topicId === topic.id && question.tier === tier), `${topic.id}/${tier}`).toHaveLength(6);
      }
    }
  });

  it.each([30, 60, 90] as const)('offers an ordered, nested %i-question path with exactly 30 issues', (size) => {
    const active = getQuestionnaireCorpus(corpus, size);
    expect(active.questions).toHaveLength(size);
    expect(active.questions).toEqual(corpus.questions.slice(0, size));
    expect(new Set(active.questions.map((question) => question.familyId)).size).toBe(30);
    const activeIds = new Set(active.questions.map((question) => question.id));
    expect(active.positions.every((position) => activeIds.has(position.questionId))).toBe(true);
  });

  it('retains all 20 released policy questions verbatim for safe answer migration', () => {
    expect(Object.keys(LEGACY_QUESTION_STATEMENTS)).toHaveLength(20);
    for (const [id, statement] of Object.entries(LEGACY_QUESTION_STATEMENTS)) {
      const question = corpus.questions.find((item) => item.id === id);
      expect(question?.statement, id).toBe(statement);
      expect(question?.kind, id).toBe('application');
    }
  });

  it('connects every record to an existing unique actor, question, family and source', () => {
    const actorIds = new Set(corpus.actors.map((actor) => actor.id));
    const questionIds = new Set(corpus.questions.map((question) => question.id));
    const familyIds = new Set(corpus.families!.map((family) => family.id));
    const topicIds = new Set(corpus.topics.map((topic) => topic.id));
    const sourceIds = new Set(corpus.sources.map((source) => source.id));
    expect(actorIds.size).toBe(corpus.actors.length);
    expect(sourceIds.size).toBe(corpus.sources.length);
    const actorQuestions = corpus.positions.map((position) => `${position.actorId}/${position.questionId}`);
    expect(new Set(actorQuestions).size).toBe(corpus.positions.length);
    for (const question of corpus.questions) {
      expect(familyIds.has(question.familyId!), question.id).toBe(true);
      expect(topicIds.has(question.topicId), question.id).toBe(true);
      expect(question.statement.trim().length, question.id).toBeGreaterThan(0);
      expect(question.context.trim().length, question.id).toBeGreaterThan(0);
      expect(question.tradeoff.trim().length, question.id).toBeGreaterThan(0);
    }
    for (const position of corpus.positions) {
      expect(actorIds.has(position.actorId), position.actorId).toBe(true);
      expect(questionIds.has(position.questionId), position.questionId).toBe(true);
      expect(position.sourceIds.every((id) => sourceIds.has(id)), `${position.actorId}/${position.questionId}`).toBe(true);
    }
  });

  it('shows interpretive links with a rationale but never scores them', () => {
    const interpretive = corpus.positions.filter((position) => position.mappingKind === 'interpretive');
    expect(interpretive.length).toBeGreaterThan(0);
    for (const position of interpretive) {
      expect(position.rationale?.trim().length, `${position.actorId}/${position.questionId}`).toBeGreaterThan(0);
      expect(isEligiblePosition(corpus, position)).toBe(false);
    }
  });
});
