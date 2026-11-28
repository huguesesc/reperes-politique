import type { ComparisonReport } from './types';

interface PairChange { first: string; second: string; value: -1 | 1; tie: boolean }

function direction(difference: number) {
  return Math.abs(difference) < 1e-8 ? 0 : Math.sign(difference);
}

export function describeComparison(report: ComparisonReport) {
  const consensus: string[] = [];
  const differences: { id: string; changes: PairChange[] }[] = [];
  const missing = report.answeredCount - report.commonQuestionIds.length;
  if (report.results.length < 2) return { consensus, differences, missing };
  for (const id of report.commonQuestionIds) {
    const items = report.results.map(result => result.items.find(item => item.questionId === id)!);
    if (items.every(item => item.position.value === items[0].position.value)) {
      consensus.push(id);
      continue;
    }
    const changes: PairChange[] = [];
    if (report.eligible) {
      const themes = report.results[0].themeScores;
      const theme = themes.find(theme => theme.topicId === items[0].topicId)!;
      const family = theme.familyScores.find(family => family.familyId === items[0].familyId)!;
      const weight = theme.weight / themes.reduce((sum,t) => sum + t.weight, 0) / theme.familyCount / family.count;
      for (let i = 0; i < items.length; i++) {
        for (let j = i + 1; j < items.length; j++) {
          if (items[i].position.value === items[j].position.value) continue;
          const gap = report.results[i].score! - report.results[j].score!;
          for (const value of [-1, 1] as const) {
            if (value === items[i].userAnswer) continue;
            const delta = (k: number) => weight * (100 * (1 - Math.abs(value - items[k].position.value!) / 2) - items[k].agreement);
            const after = direction(gap + delta(i) - delta(j));
            if (after && after !== direction(gap)) {
              changes.push({ first: report.results[i].actorId, second: report.results[j].actorId, value, tie: direction(gap) === 0 });
            }
          }
        }
      }
    }
    differences.push({ id, changes });
  }
  return { consensus, differences, missing };
}
