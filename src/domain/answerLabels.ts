import type { AnswerValue } from './types';

export const answerOptions: { value: AnswerValue; label: string }[] = [
  { value: -1, label: 'Pas du tout d’accord' },
  { value: -0.5, label: 'Plutôt pas d’accord' },
  { value: 0, label: 'Partagé·e' },
  { value: 0.5, label: 'Plutôt d’accord' },
  { value: 1, label: 'Tout à fait d’accord' },
];

export function answerLabel(answer: AnswerValue | null | undefined) {
  if (answer === null) return 'Question passée';
  if (answer === undefined) return 'Pas encore de réponse';
  return answerOptions.find((option) => option.value === answer)!.label;
}
