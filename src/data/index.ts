import type { CaseStudy, Competency, Exercise, ExerciseId, Article, Level, LevelId, Template } from './types';
import { articles } from './articles';
import { cases } from './cases';
import { competencies } from './competencies';
import { exercises } from './exercises';
import { levels } from './levels';
import { templates } from './templates';

export * from './types';
export { articles } from './articles';
export { cases } from './cases';
export { competencies } from './competencies';
export { exercises } from './exercises';
export { glossary } from './glossary';
export { levels } from './levels';
export {
  barsCases,
  decisionOutcomes,
  decisionQuestions,
  feedbackStartId,
  feedbackTree,
  orceItems,
} from './sims';
export { templates } from './templates';

export const getCompetency = (id: string): Competency | undefined => competencies.find((c) => c.id === id);
export const getExercise = (id: ExerciseId | string): Exercise | undefined => exercises.find((e) => e.id === id);
export const getArticle = (slug: string): Article | undefined => articles.find((a) => a.slug === slug);
export const getLevel = (id: LevelId | string): Level | undefined => levels.find((l) => l.id === id);
export const getCase = (id: string): CaseStudy | undefined => cases.find((c) => c.id === id);
export const getTemplate = (id: string): Template | undefined => templates.find((t) => t.id === id);
