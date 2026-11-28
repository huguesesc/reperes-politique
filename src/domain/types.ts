/** Editorial data is separate from respondent answers and calculated results. */
export type AnswerValue = -1 | -0.5 | 0 | 0.5 | 1;
/** null means deliberately skipped; an absent key means not yet answered. */
export type Answers = Record<string, AnswerValue | null>;

export interface Topic {
  id: string;
  title: string;
  shortTitle: string;
  description: string;
  color: string;
}

export interface Question {
  id: string;
  topicId: string;
  statement: string;
  context: string;
  tradeoff: string;
  sourceHint?: string;
}

export interface Actor {
  id: string;
  name: string;
  shortName: string;
  kind: 'party' | 'candidate' | 'group';
  color: string;
  description: string;
}

export interface Source {
  id: string;
  title: string;
  url: string;
  publisher: string;
  documentDate: string | null;
  checkedAt: string;
  kind: string;
  note?: string;
}

export interface Position {
  actorId: string;
  questionId: string;
  value: -1 | 0 | 1 | null;
  status: 'supported' | 'conditional' | 'unclear';
  sourceIds: string[];
  summary: string;
  locator: string;
  reviewStatus: 'assistant-reviewed' | 'historical';
  note?: string;
}

export interface Corpus {
  version: string;
  checkedAt: string;
  researchCutoff: string;
  reviewStatus: string;
  topics: Topic[];
  questions: Question[];
  actors: Actor[];
  sources: Source[];
  positions: Position[];
}

export interface TopicCoverage {
  topicId: string;
  eligibleCount: number;
  documentedCount: number;
  totalQuestions: number;
}

export interface ActorCoverage {
  actorId: string;
  eligibleCount: number;
  documentedCount: number;
  totalQuestions: number;
  missingCount: number;
  excludedCount: number;
  historicalCount: number;
  eligibleTopicCount: number;
  eligibleQuestionIds: string[];
  documentedQuestionIds: string[];
  topics: TopicCoverage[];
}

export interface ItemComparison {
  questionId: string;
  topicId: string;
  userAnswer: AnswerValue;
  position: Position;
  agreement: number;
  sourceIds: string[];
}

export interface ThemeScore {
  topicId: string;
  score: number;
  count: number;
  weight: number;
}

export interface ActorResult {
  actorId: string;
  /** null when the shared comparison fails the breadth or selection gate. */
  score: number | null;
  themeScores: ThemeScore[];
  items: ItemComparison[];
  coverage: ActorCoverage;
  answeredEligibleCount: number;
  commonCount: number;
}

export type ComparisonReasonCode =
  | 'ready'
  | 'selection'
  | 'unknown-actor'
  | 'no-answers'
  | 'no-common-evidence'
  | 'insufficient-questions'
  | 'insufficient-themes';

export interface ComparisonReport {
  eligible: boolean;
  reason: string;
  reasonCode: ComparisonReasonCode;
  selectedActorIds: string[];
  priorityTopicIds: string[];
  answeredCount: number;
  skippedCount: number;
  /** Shared eligible items, whether or not the respondent has answered them. */
  commonAvailableQuestionIds: string[];
  /** The exact same answered item set used for every selected actor. */
  commonQuestionIds: string[];
  representedTopicIds: string[];
  results: ActorResult[];
  minimumQuestions: number;
  minimumTopics: number;
}

export interface Session {
  schemaVersion: 1;
  corpusVersion: string;
  answers: Answers;
  selectedActorIds: string[];
  priorityTopicIds: string[];
  currentQuestion: number;
  updatedAt: string;
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}
