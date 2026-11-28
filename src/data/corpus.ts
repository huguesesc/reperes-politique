import evidence from './corpus.json';
import bank from './question-bank.json';
import campaigns from './campaigns.json';
import review from './source-review.json';
import type { Corpus } from '../domain/types';

const register = new Map(review.map(row => [row.id,row]));
export const corpus: Corpus = {
  ...evidence,
  questions: bank.questions,
  families: bank.families,
  actors: [...evidence.actors, ...campaigns.actors],
  sources: [...evidence.sources, ...campaigns.sources].map(source => ({
    ...source, author: register.get(source.id)?.author ?? source.publisher,
  })),
  positions: [...evidence.positions, ...campaigns.positions],
} as Corpus;

const publishedPlans = new Set(['Projet collectif / plan publié', 'Plan thématique', 'Projet collectif']);
export function withPublishedPartyPlans(input: Corpus): Corpus {
  const positions = input.positions.filter(p => p.sourceIds.some(id => publishedPlans.has(register.get(id)?.type ?? ''))
    && p.sourceIds.every(id => publishedPlans.has(register.get(id)?.type ?? '') || register.get(id)?.type === 'Pièce d’attribution'));
  return { ...input, positions };
}
