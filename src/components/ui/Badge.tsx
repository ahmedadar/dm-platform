import { useCallback, useEffect, useId, useRef, useState, type ReactNode } from 'react';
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

export const EVIDENCE_TIPS: Record<EvidenceLevel, string> = {
  guclu: 'Hakemli meta-analizlerle doğrulanmış bulgu.',
  standart: 'Uluslararası standart, mesleki ilke veya mevzuata dayanır.',
  uygulayici: 'Saha pratiğine dayanır; kurumuna göre uyarlaman gerekir.',
  sinirli: 'Literatür sınırlı; tek bir değer doğrulanamadı.',
};

const HOVER_DELAY_MS = 200;

/**
 * Kanıt düzeyi rozeti. `children` verilirse etiket metnini değiştirir (renk düzeyden gelir).
 * `interactive` (makale içi): tıklama/odak/hover ile tek cümlelik açıklama açar; Esc kapatır.
 * Açıklama yalnızca `<span>`/`<a>` içerir (paragraf içinde geçerli phrasing içerik).
 */
export function EvidenceBadge({
  level,
  children,
  interactive = false,
}: {
  level: EvidenceLevel;
  children?: ReactNode;
  interactive?: boolean;
}) {
  const label = children ?? EVIDENCE_LABELS[level];
  const cls = `ui-badge ui-badge--ev-${level}`;
  if (!interactive) return <span className={cls}>{label}</span>;
  return (
    <InteractiveEvidence level={level} cls={cls}>
      {label}
    </InteractiveEvidence>
  );
}

function InteractiveEvidence({ level, cls, children }: { level: EvidenceLevel; cls: string; children: ReactNode }) {
  const tipId = useId();
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLSpanElement>(null);
  const tipRef = useRef<HTMLSpanElement>(null);
  const timer = useRef<number | undefined>(undefined);

  const clear = () => {
    if (timer.current !== undefined) window.clearTimeout(timer.current);
    timer.current = undefined;
  };
  const hoverOpen = () => {
    clear();
    timer.current = window.setTimeout(() => setOpen(true), HOVER_DELAY_MS);
  };
  const close = useCallback(() => {
    clear();
    setOpen(false);
  }, []);
  useEffect(() => clear, []);

  // Açıklama ekranın dışına taşıyorsa içeri kaydır (375px mobil).
  useEffect(() => {
    const tip = tipRef.current;
    if (!open || !tip) return;
    tip.style.left = '0px';
    const r = tip.getBoundingClientRect();
    const margin = 8;
    const max = document.documentElement.clientWidth - margin;
    if (r.right > max) tip.style.left = `${Math.max(max - r.right, margin - r.left)}px`;
  }, [open]);

  // Esc kapatır; dışarı tıklama/dokunma kapatır.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
    };
    const onDown = (e: Event) => {
      if (wrapRef.current && !wrapRef.current.contains(e.target as Node)) close();
    };
    document.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onDown);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onDown);
    };
  }, [open, close]);

  const goLegend = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault(); // HashRouter'ı bozmasın
    const el = document.getElementById('legend-title');
    if (el) {
      el.scrollIntoView({ block: 'start' });
      if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
      el.focus({ preventScroll: true });
    }
    close();
  };

  return (
    <span
      ref={wrapRef}
      className="ui-ev-wrap"
      onMouseEnter={hoverOpen}
      onMouseLeave={close}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) close();
      }}
    >
      <button
        type="button"
        className={`${cls} ui-badge--btn`}
        aria-expanded={open}
        aria-describedby={open ? tipId : undefined}
        onClick={() => {
          clear();
          setOpen((o) => !o);
        }}
        onFocus={hoverOpen}
      >
        {children}
      </button>
      {open && (
        <span role="tooltip" id={tipId} className="ui-ev-tip" ref={tipRef}>
          <span className="ui-ev-tip__text">{EVIDENCE_TIPS[level]}</span>
          <a className="ui-ev-tip__link" href="#legend-title" onClick={goLegend}>
            Rozetler ne demek?
          </a>
        </span>
      )}
    </span>
  );
}
