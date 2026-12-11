import type { ReactNode } from 'react';
import { Info, Lightbulb, Scale, TriangleAlert } from 'lucide-react';
import './Callout.css';

export type CalloutVariant = 'note' | 'tip' | 'warning' | 'legal';

const ICONS = { note: Info, tip: Lightbulb, warning: TriangleAlert, legal: Scale } as const;
const DEFAULT_TITLES: Record<CalloutVariant, string> = {
  note: 'Not',
  tip: 'İpucu',
  warning: 'Uyarı',
  legal: 'Hukuki Not',
};

interface CalloutProps {
  variant?: CalloutVariant;
  /** Verilmezse varsayılan başlık kullanılır; boş string başlığı gizler. */
  title?: string;
  children: ReactNode;
}

export function Callout({ variant = 'note', title, children }: CalloutProps) {
  const Icon = ICONS[variant];
  const heading = title ?? DEFAULT_TITLES[variant];
  return (
    <aside className={`ui-callout ui-callout--${variant}`} role="note">
      <Icon className="ui-callout__icon" size={20} aria-hidden="true" />
      <div className="ui-callout__body">
        {heading && <p className="ui-callout__title">{heading}</p>}
        <div className="ui-callout__content">{children}</div>
      </div>
    </aside>
  );
}
