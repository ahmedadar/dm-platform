import type {
  Article,
  CaseStudy,
  Competency,
  Exercise,
  ExerciseId,
  Level,
  LevelId,
  RoleCaseStudy,
  RolePlayScenario,
  RolePlayVersion,
  RolePlayVersionId,
  Template,
} from './types';
import { articles } from './articles';
import { cases } from './cases';
import { competencies } from './competencies';
import { exercises } from './exercises';
import { levels } from './levels';
import { roleCases } from './roleCases';
import { rolePlayScenarios, rolePlayVersions } from './roleplays';
import { templates } from './templates';

export * from './types';
export { articles } from './articles';
export { cases } from './cases';
export { competencies } from './competencies';
export { exercises } from './exercises';
export { glossary } from './glossary';
export { levels } from './levels';
export { roleCases } from './roleCases';
export { rolePlayScenarios, rolePlayVersions } from './roleplays';
export {
  barsCases,
  decisionOutcomes,
  decisionQuestions,
  feedbackStartId,
  feedbackTree,
  orceItems,
} from './sims';
export { templates } from './templates';
export {
  aviationCompetencies,
  corpCompetencies,
  corpDimensions,
  corpModelTerms,
  corporateValues,
  crossThemeMappings,
  dmApplicationGuides,
  jobPostingConcepts,
  leadershipApproaches,
  MODEL_SOURCE_NOTES,
} from './candidateModel';
export {
  baseCandidateRoleplays,
  buildCandidateDebriefPrompt,
  candidateRoleplays,
  derivedCandidateRoleplays,
  getCandidateRoleplay,
} from './candidateRoleplays';
export {
  INBASKET_ACTION_LABELS,
  INBASKET_PRIORITY_LABELS,
  stationInbasketScenario,
} from './candidateInbasket';
export {
  buildStarAiPrompt,
  STAR_CHECKLIST_ITEMS,
  starImprovementQuestions,
  starProbePatterns,
  starQuestions,
} from './candidateStar';
export { DM_DAY_TOTAL_MINUTES, dmDayStages } from './candidateSchedule';
export { crisisScenarios, getCrisisScenario } from './candidateCrisis';
export {
  consistencyDimensions,
  consistencyItems,
  PSYCHOMETRIC_ETHICS_NOTE,
  sjtScenarios,
} from './candidatePsychometric';
export {
  AVIATION_QUIZ_TOPICS,
  aviationQuizQuestions,
  DOMAIN_TRANSPARENCY_NOTE,
  standardDelayCodes,
  stationProcessCards,
} from './candidateDomainKnowledge';

export const getCompetency = (id: string): Competency | undefined => competencies.find((c) => c.id === id);
export const getExercise = (id: ExerciseId | string): Exercise | undefined => exercises.find((e) => e.id === id);
export const getArticle = (slug: string): Article | undefined => articles.find((a) => a.slug === slug);
export const getLevel = (id: LevelId | string): Level | undefined => levels.find((l) => l.id === id);
export const getCase = (id: string): CaseStudy | undefined => cases.find((c) => c.id === id);
export const getTemplate = (id: string): Template | undefined => templates.find((t) => t.id === id);
export const getRolePlayVersion = (id: RolePlayVersionId | string): RolePlayVersion | undefined =>
  rolePlayVersions.find((v) => v.id === id);
export const getRolePlayScenario = (id: string): RolePlayScenario | undefined =>
  rolePlayScenarios.find((s) => s.id === id);
export const getRoleCase = (id: string): RoleCaseStudy | undefined => roleCases.find((c) => c.id === id);
