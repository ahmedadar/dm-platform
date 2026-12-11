import type { ReactNode } from 'react';
import type { EvidenceLevel } from '../../data/types';
import './Badge.css';

export type BadgeTone = 'neutral' | 'accent' | 'success' | 'warning' | 'danger';

export function Badge({ tone = 'neutral', children }: { tone?: BadgeTone; children: ReactNode }) {
  return <span className={`ui-badge ui-badge--${tone}`}>{children}</span>;
}

export const EVIDENCE_LABELS: Record<EvidenceLevel, string> = {
  guclu: 'Güçlü Kanıt',
  standart: 'Standart',
  uygulayici: 'Uygulayıcı Deneyimi',
  sinirli: 'Sınırlı / Doğrulanamadı',
};

/** Kanıt düzeyi rozeti. `children` verilirse etiket metnini değiştirir (renk düzeyden gelir). */
export function EvidenceBadge({ level, children }: { level: EvidenceLevel; children?: ReactNode }) {
  return <span className={`ui-badge ui-badge--ev-${level}`}>{children ?? EVIDENCE_LABELS[level]}</span>;
}
