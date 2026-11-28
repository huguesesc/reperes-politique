import { getQuestionPosition, isEligiblePosition } from './scoring';
import type { Answers, Corpus } from './types';

export function getFollowupQuestions(bank: Corpus, answers: Answers, actors: string[]) {
  if (actors.length < 2 || actors.length > 4) return [];
  return bank.questions.filter(q => {
    if (Object.hasOwn(answers, q.id)) return false;
    const positions = actors.map(id => getQuestionPosition(bank,id,q.id));
    if (!positions.every(p => isEligiblePosition(bank,p))) return false;
    return new Set(positions.map(p=>p!.value)).size > 1;
  });
}
