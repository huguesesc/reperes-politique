import housingHealth from './pilot-housing-health.json';
import incomePower from './pilot-income-power.json';

export interface PilotQuestion { id:string; topic:string; kind:string; statement:string; context:string }
interface Corroboration {url:string; date:string|null; author:string; sourceKind:string; locator:string}
export interface PilotEvidence { questionId:string; actorId:string; value:number; corroboration?:Corroboration[]; sourceKind?:string; summary:string; locator:string; author:string; date:string|null; url:string }
export interface PilotReview { actorId:string; topic:string; reason:string; url?:string }
export const pilotQuestions: PilotQuestion[] = [...housingHealth.questions,...incomePower.questions].sort((a,b) => 'HPMN'.indexOf(a.id[0]) - 'HPMN'.indexOf(b.id[0]) || a.id.localeCompare(b.id));
export const pilotEvidence: PilotEvidence[] = [...housingHealth.evidence,...incomePower.evidence];
export const pilotReview: PilotReview[] = [...housingHealth.review,...incomePower.review];
export const topicNames: Record<string,string> = {H:'Logement', P:'Pouvoir d’achat', M:'Accès aux soins', N:'Électricité'};
