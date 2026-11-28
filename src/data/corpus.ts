import evidence from './corpus.json';
import bank from './question-bank.json';
import type { Corpus } from '../domain/types';

/** Question wording and documentary evidence have separate editorial sources. */
export const corpus: Corpus = {
  ...evidence,
  questions: bank.questions,
  families: bank.families,
} as Corpus;
