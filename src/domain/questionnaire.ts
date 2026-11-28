import type { Answers, Corpus, Question, QuestionnaireSize, Session } from './types';

export const DEFAULT_QUESTIONNAIRE_SIZE: QuestionnaireSize = 30;

export const QUESTIONNAIRE_PROFILES = [
  {
    size: 30 as const,
    label: 'L’essentiel',
    estimatedMinutes: '10–15 min',
    description: 'Un premier regard sur 30 enjeux, en cinq thèmes.',
  },
  {
    size: 60 as const,
    label: 'Approfondir',
    estimatedMinutes: '20–25 min',
    description: 'D’autres angles pour préciser vos choix et vos arbitrages.',
  },
  {
    size: 90 as const,
    label: 'Explorer en détail',
    estimatedMinutes: '30–40 min',
    description: 'Les principes, les arbitrages et leurs applications concrètes.',
  },
] as const;

export function isQuestionnaireSize(value: unknown): value is QuestionnaireSize {
  return value === 30 || value === 60 || value === 90;
}

export function getQuestionFamilyId(question: Question): string {
  return question.familyId ?? question.id;
}

/** Preserve editorial order. The bank's tier ordering makes the versions nested. */
export function getQuestionnaireQuestions(corpus: Corpus, size: QuestionnaireSize): Question[] {
  return corpus.questions.filter((question) => question.tier === undefined || question.tier <= size);
}

/** Scoring and coverage must use this scope; persistence must use the full bank. */
export function getQuestionnaireCorpus(corpus: Corpus, size: QuestionnaireSize): Corpus {
  const questions = getQuestionnaireQuestions(corpus, size);
  const ids = new Set(questions.map((question) => question.id));
  const families = new Set(questions.map(getQuestionFamilyId));
  return {
    ...corpus,
    questions,
    positions: corpus.positions.filter((position) => ids.has(position.questionId)),
    ...(corpus.families ? { families: corpus.families.filter((family) => families.has(family.id)) } : {}),
  };
}

/** A deliberate skip is visited. It is not repeatedly offered as an unanswered item. */
export function getNextUnansweredIndex(corpus: Corpus, answers: Answers, size: QuestionnaireSize): number {
  const index = getQuestionnaireQuestions(corpus, size).findIndex((question) => !Object.hasOwn(answers, question.id));
  return index < 0 ? 0 : index;
}

/** Changing the path keeps every answer, including items outside the shorter path. */
export function changeQuestionnaireSize(corpus: Corpus, session: Session, size: QuestionnaireSize): Session {
  if (size === session.questionnaireSize) return session;
  return {
    ...session,
    questionnaireSize: size,
    currentQuestion: getNextUnansweredIndex(corpus, session.answers, size),
    updatedAt: new Date().toISOString(),
  };
}
