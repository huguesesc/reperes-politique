import type { ComparisonReport, Corpus } from './types';
import { getQuestionPosition } from './scoring';

export type CoverageState =
  | 'no-common-evidence' | 'insufficient-breadth' | 'no-documented-difference' | 'difference-available';

export interface CoveragePreflight {
  state: CoverageState;
  questions: number;
  families: number;
  topics: number;
  differentQuestions: number;
}

/**
 * Use the report and the SAME active corpus (path + source filter).
 * Only considers the available evidence, never answers, priorities, or actor scores.
 * Absence of documented disagreement is not a claim that the actors agree generally.
 */
export function coveragePreflight(corpus: Corpus, report: ComparisonReport): CoveragePreflight | null {
  if (report.reasonCode === 'selection' || report.reasonCode === 'unknown-actor') return null;
  const shared = new Set(report.commonAvailableQuestionIds);
  const families = report.commonAvailableFamilyIds.length;
  const topics = new Set(corpus.questions.filter(q => shared.has(q.id)).map(q => q.topicId)).size;
  let differentQuestions = 0;
  for (const id of shared) {
    // All actor/item records passed the production scorer's common evidence check.
    const values = report.selectedActorIds.map(a => getQuestionPosition(corpus, a, id)?.value);
    if (values.includes(1) && values.includes(-1)) differentQuestions++;
  }
  const state: CoverageState = shared.size === 0 ? 'no-common-evidence'
    : families < report.minimumFamilies || topics < report.minimumTopics ? 'insufficient-breadth'
    : differentQuestions === 0 ? 'no-documented-difference' : 'difference-available';
  return { state, questions: shared.size, families, topics, differentQuestions };
}

export function describePreflight(p: CoveragePreflight, report: ComparisonReport): string {
  const count = (n: number, one: string, many: string) => n + ' ' + (n === 1 ? one : many);
  const base = count(p.questions, 'question commune', 'questions communes') + ' sur '
    + count(p.families, 'enjeu', 'enjeux') + ' et ' + count(p.topics, 'thème', 'thèmes') + '. ';
  switch (p.state) {
    case 'no-common-evidence': return 'Aucune question de ce parcours ne dispose d’une position comparable pour chacun des acteurs sélectionnés. Cela ne permet pas de conclure à un accord ou à un désaccord.';
    case 'insufficient-breadth': return base + 'Même en répondant à tout, la couverture reste sous le seuil de ' + report.minimumFamilies + ' enjeux sur ' + report.minimumTopics + ' thèmes. Les positions documentées restent consultables.';
    case 'no-documented-difference': return base + 'Le seuil de couverture est atteint, mais aucune de ces questions ne distingue les positions documentées. Cela ne signifie pas que les acteurs sont d’accord sur tout.';
    case 'difference-available': return base + 'Sur au moins une question commune, les positions documentées diffèrent. L’affichage des indices dépendra de vos réponses.';
  }
}
