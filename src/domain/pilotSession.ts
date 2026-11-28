import { isAnswerValue } from './scoring';
import type { Answers } from './types';

export interface PilotNote { paraphrase: string; relevance: string; issue: string }
export interface PilotState {
  answers: Answers; notes: Record<string, PilotNote>; missingTopic: string; sawSources: boolean; step: number;
}
export const pilotStorageKey = 'reperes.pilot.2026-11-29.v1';
export const blankNote: PilotNote = {paraphrase:'', relevance:'', issue:''};
export function blankPilot(): PilotState {
  return {answers:{}, notes:{}, missingTopic:'', sawSources:false, step:0};
}
export function parsePilot(raw: string | null, ids: string[]): PilotState {
  const state = blankPilot();
  if (!raw) return state;
  try {
    const data = JSON.parse(raw);
    if (!data || typeof data !== 'object') return state;
    for (const id of ids) {
      const value = data.answers?.[id];
      if (value === null || isAnswerValue(value)) state.answers[id] = value;
      const note = data.notes?.[id];
      if (note && typeof note === 'object') state.notes[id] = {
        paraphrase: typeof note.paraphrase === 'string' ? note.paraphrase : '',
        relevance: typeof note.relevance === 'string' ? note.relevance : '',
        issue: typeof note.issue === 'string' ? note.issue : '',
      };
    }
    if (typeof data.missingTopic === 'string') state.missingTopic = data.missingTopic;
    if (Number.isInteger(data.step) && data.step >= 0 && data.step <= ids.length) state.step = data.step;
    state.sawSources = data.sawSources === true;
  } catch { return state; }
  return state;
}
export function pilotFeedback(state: PilotState, ids: string[], includeOpinions: boolean) {
  return { version: pilotStorageKey, subjectSuggested: state.missingTopic, openedSources: state.sawSources,
    questions: ids.map(id=>({id, progress: state.answers[id] === undefined ? 'unvisited' : state.answers[id] === null ? 'skipped' : 'answered',
      ...(state.notes[id] ?? blankNote), ...(includeOpinions && state.answers[id] !== undefined ? {answer:state.answers[id]} : {})})),
  };
}
