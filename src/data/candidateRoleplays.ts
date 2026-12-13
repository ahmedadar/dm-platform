import { baseCandidateRoleplays, buildCandidateDebriefPrompt } from './candidateRoleplaysBase';
import { derivedCandidateRoleplays } from './candidateRoleplaysDerived';
import type { CandidateRpScenario } from './types';

export const candidateRoleplays: CandidateRpScenario[] = [
  ...baseCandidateRoleplays,
  ...derivedCandidateRoleplays,
];

export function getCandidateRoleplay(id: string | undefined): CandidateRpScenario | undefined {
  return id ? candidateRoleplays.find((s) => s.id === id) : undefined;
}

export { baseCandidateRoleplays, derivedCandidateRoleplays, buildCandidateDebriefPrompt };
