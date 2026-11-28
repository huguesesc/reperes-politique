import type {
  ActorCoverage,
  ActorResult,
  Answers,
  AnswerValue,
  ComparisonReasonCode,
  ComparisonReport,
  Corpus,
  ItemComparison,
  Position,
} from './types';

export const MIN_COMMON_QUESTIONS = 8;
export const MIN_COMMON_TOPICS = 3;
export const MAX_SELECTED_ACTORS = 4;
export const MAX_PRIORITY_TOPICS = 3;

export function isAnswerValue(value: unknown): value is AnswerValue {
  return value === -1 || value === -0.5 || value === 0 || value === 0.5 || value === 1;
}

/** A duplicate actor/item record is ambiguous and must never win by array order. */
export function getQuestionPosition(
  corpus: Corpus,
  actorId: string,
  questionId: string,
): Position | undefined {
  const matches = corpus.positions.filter(
    (position) => position.actorId === actorId && position.questionId === questionId,
  );
  return matches.length === 1 ? matches[0] : undefined;
}

function hasPublicSourceUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return (parsed.protocol === 'https:' || parsed.protocol === 'http:') && !parsed.username && !parsed.password;
  } catch {
    return false;
  }
}

/** Eligibility is about documented evidence, never an actor's political label. */
export function isEligiblePosition(corpus: Corpus, position: Position | undefined): position is Position & { value: -1 | 1 } {
  if (
    !position ||
    position.status !== 'supported' ||
    position.reviewStatus !== 'assistant-reviewed' ||
    (position.value !== -1 && position.value !== 1) ||
    !position.summary.trim() ||
    !position.locator.trim() ||
    !position.sourceIds.length ||
    !corpus.actors.some((actor) => actor.id === position.actorId)
  ) return false;

  const question = corpus.questions.find((item) => item.id === position.questionId);
  if (!question || !corpus.topics.some((topic) => topic.id === question.topicId)) return false;
  if (getQuestionPosition(corpus, position.actorId, position.questionId) !== position) return false;

  return position.sourceIds.every((id) => {
    const sources = corpus.sources.filter((source) => source.id === id);
    return sources.length === 1 && hasPublicSourceUrl(sources[0].url);
  });
}

export function getAnsweredCount(answers: Answers, corpus?: Corpus): number {
  const known = corpus ? new Set(corpus.questions.map((question) => question.id)) : undefined;
  return Object.entries(answers).filter(([id, value]) => (!known || known.has(id)) && isAnswerValue(value)).length;
}

export function getActorCoverage(corpus: Corpus, actorId: string): ActorCoverage {
  const documentedQuestionIds = corpus.questions
    .filter((question) => corpus.positions.some((position) => position.actorId === actorId && position.questionId === question.id))
    .map((question) => question.id);
  const eligibleQuestionIds = corpus.questions
    .filter((question) => isEligiblePosition(corpus, getQuestionPosition(corpus, actorId, question.id)))
    .map((question) => question.id);
  const documented = new Set(documentedQuestionIds);
  const eligible = new Set(eligibleQuestionIds);
  const topics = corpus.topics.map((topic) => {
    const questions = corpus.questions.filter((question) => question.topicId === topic.id);
    return {
      topicId: topic.id,
      eligibleCount: questions.filter((question) => eligible.has(question.id)).length,
      documentedCount: questions.filter((question) => documented.has(question.id)).length,
      totalQuestions: questions.length,
    };
  });
  return {
    actorId,
    eligibleCount: eligible.size,
    documentedCount: documented.size,
    totalQuestions: corpus.questions.length,
    missingCount: corpus.questions.length - documented.size,
    excludedCount: documented.size - eligible.size,
    historicalCount: corpus.questions.filter((question) =>
      corpus.positions.some((position) => position.actorId === actorId && position.questionId === question.id && position.reviewStatus === 'historical'),
    ).length,
    eligibleTopicCount: topics.filter((topic) => topic.eligibleCount > 0).length,
    eligibleQuestionIds,
    documentedQuestionIds,
    topics,
  };
}

function reasonFor(code: ComparisonReasonCode, count: number, themes: number): string {
  switch (code) {
    case 'selection': return 'Choisissez de 2 à 4 acteurs pour comparer leurs positions sur les mêmes questions.';
    case 'unknown-actor': return 'Un acteur sélectionné ne figure pas dans cette version des sources.';
    case 'no-answers': return 'Répondez à quelques propositions pour explorer vos points d’accord et de désaccord.';
    case 'no-common-evidence': return 'Aucune de vos réponses ne dispose encore d’une position comparable pour tous les acteurs sélectionnés.';
    case 'insufficient-questions': return `${count} question${count > 1 ? 's' : ''} commune${count > 1 ? 's' : ''} documentée${count > 1 ? 's' : ''} : il en faut au moins ${MIN_COMMON_QUESTIONS} dans ${MIN_COMMON_TOPICS} thèmes pour afficher un indice global.`;
    case 'insufficient-themes': return `Les ${count} questions communes couvrent ${themes} thème${themes > 1 ? 's' : ''}. Il en faut au moins ${MIN_COMMON_TOPICS} pour afficher un indice global.`;
    case 'ready': return `Comparaison sur ${count} questions communes, réparties dans ${themes} thèmes.`;
  }
}

/**
 * Scores use one shared, answered, eligible intersection. Theme means receive
 * equal weight, doubled for up to three explicit respondent priorities.
 */
export function calculateComparison(
  corpus: Corpus,
  answers: Answers,
  selectedActorIds: string[],
  priorityTopicIds: string[] = [],
): ComparisonReport {
  const requestedActorIds = [...new Set(selectedActorIds)];
  const actorIds = new Set(corpus.actors.map((actor) => actor.id));
  const selected = requestedActorIds.filter((id) => actorIds.has(id));
  const unknownActor = selected.length !== requestedActorIds.length;
  const validSelection = !unknownActor && selected.length >= 2 && selected.length <= MAX_SELECTED_ACTORS;
  const topics = new Set(corpus.topics.map((topic) => topic.id));
  const priorities = [...new Set(priorityTopicIds)].filter((id) => topics.has(id)).slice(0, MAX_PRIORITY_TOPICS);
  const answeredCount = getAnsweredCount(answers, corpus);
  const skippedCount = corpus.questions.filter((question) => Object.hasOwn(answers, question.id) && answers[question.id] === null).length;

  const commonAvailable = selected.length ? corpus.questions.filter((question) =>
    selected.every((actorId) => isEligiblePosition(corpus, getQuestionPosition(corpus, actorId, question.id))),
  ) : [];
  const common = commonAvailable.filter((question) => Object.hasOwn(answers, question.id) && isAnswerValue(answers[question.id]));
  const commonQuestionIds = common.map((question) => question.id);
  const representedTopicIds = corpus.topics.filter((topic) => common.some((question) => question.topicId === topic.id)).map((topic) => topic.id);

  let reasonCode: ComparisonReasonCode = 'ready';
  if (unknownActor) reasonCode = 'unknown-actor';
  else if (!validSelection) reasonCode = 'selection';
  else if (answeredCount === 0) reasonCode = 'no-answers';
  else if (!common.length) reasonCode = 'no-common-evidence';
  else if (common.length < MIN_COMMON_QUESTIONS) reasonCode = 'insufficient-questions';
  else if (representedTopicIds.length < MIN_COMMON_TOPICS) reasonCode = 'insufficient-themes';
  const eligible = reasonCode === 'ready';

  const results: ActorResult[] = selected.map((actorId) => {
    const coverage = getActorCoverage(corpus, actorId);
    const items: ItemComparison[] = common.map((question) => {
      // These two values have passed the common-intersection checks above.
      const position = getQuestionPosition(corpus, actorId, question.id)!;
      const userAnswer = answers[question.id] as AnswerValue;
      return {
        questionId: question.id,
        topicId: question.topicId,
        userAnswer,
        position,
        agreement: 100 * (1 - Math.abs(userAnswer - position.value!) / 2),
        sourceIds: [...position.sourceIds],
      };
    });
    const themeScores = representedTopicIds.map((topicId) => {
      const themeItems = items.filter((item) => item.topicId === topicId);
      return {
        topicId,
        score: themeItems.reduce((sum, item) => sum + item.agreement, 0) / themeItems.length,
        count: themeItems.length,
        weight: priorities.includes(topicId) ? 2 : 1,
      };
    });
    const totalWeight = themeScores.reduce((sum, theme) => sum + theme.weight, 0);
    return {
      actorId,
      score: eligible && totalWeight ? themeScores.reduce((sum, theme) => sum + theme.score * theme.weight, 0) / totalWeight : null,
      themeScores,
      items,
      coverage,
      answeredEligibleCount: coverage.eligibleQuestionIds.filter((id) => Object.hasOwn(answers, id) && isAnswerValue(answers[id])).length,
      commonCount: common.length,
    };
  });

  return {
    eligible,
    reason: reasonFor(reasonCode, common.length, representedTopicIds.length),
    reasonCode,
    selectedActorIds: selected,
    priorityTopicIds: priorities,
    answeredCount,
    skippedCount,
    commonAvailableQuestionIds: commonAvailable.map((question) => question.id),
    commonQuestionIds,
    representedTopicIds,
    results,
    minimumQuestions: MIN_COMMON_QUESTIONS,
    minimumTopics: MIN_COMMON_TOPICS,
  };
}
