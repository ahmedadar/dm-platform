import './ProgressBar.css';

interface ProgressBarProps {
  value: number;
  max?: number;
  /** Ekran okuyucu ve görünür etiket */
  label: string;
  showLabel?: boolean;
}

export function ProgressBar({ value, max = 100, label, showLabel = false }: ProgressBarProps) {
  const safeMax = max > 0 ? max : 1;
  const pct = Math.min(100, Math.max(0, (value / safeMax) * 100));
  return (
    <div className="ui-progress">
      {showLabel && (
        <div className="ui-progress__label">
          <span>{label}</span>
          <span>
            {value}/{safeMax}
          </span>
        </div>
      )}
      <div
        className="ui-progress__track"
        role="progressbar"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        aria-valuenow={Math.min(value, safeMax)}
      >
        <div className="ui-progress__fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
