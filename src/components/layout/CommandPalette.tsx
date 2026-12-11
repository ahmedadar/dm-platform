import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search } from 'lucide-react';
import { KIND_LABELS, searchEntries } from '../../lib/searchIndex';
import { Badge } from '../ui/Badge';
import { Kbd } from '../ui/Kbd';
import { useFocusTrap } from './useFocusTrap';

interface Props {
  open: boolean;
  onClose: () => void;
}

/** Ctrl+K ile açılan arama paneli: makale, yetkinlik, egzersiz ve sözlük terimleri. */
export function CommandPalette({ open, onClose }: Props) {
  const navigate = useNavigate();
  const dialogRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [active, setActive] = useState(0);
  const listId = useId();

  useFocusTrap(dialogRef, open, onClose);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActive(0);
      inputRef.current?.focus();
    }
  }, [open]);

  const results = useMemo(() => searchEntries(query), [query]);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    document.getElementById(`${listId}-opt-${active}`)?.scrollIntoView({ block: 'nearest' });
  }, [active, listId]);

  if (!open) return null;

  const go = (i: number) => {
    const r = results[i];
    if (!r) return;
    onClose();
    navigate(r.to);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      go(active);
    }
  };

  return (
    <div className="palette">
      <div className="palette__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="palette__dialog" ref={dialogRef} role="dialog" aria-modal="true" aria-label="Ara" tabIndex={-1}>
        <div className="palette__search">
          <Search size={18} aria-hidden="true" />
          <input
            ref={inputRef}
            className="palette__input"
            type="text"
            role="combobox"
            aria-label="Makale, yetkinlik, egzersiz veya terim ara"
            aria-expanded={results.length > 0}
            aria-controls={listId}
            aria-activedescendant={results.length ? `${listId}-opt-${active}` : undefined}
            aria-autocomplete="list"
            placeholder="Makale, yetkinlik, egzersiz veya terim ara"
            autoComplete="off"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
          />
          <Kbd>Esc</Kbd>
        </div>
        <ul className="palette__list" id={listId} role="listbox" aria-label="Arama sonuçları">
          {results.map((r, i) => (
            <li
              key={`${r.kind}-${r.to}`}
              id={`${listId}-opt-${i}`}
              role="option"
              aria-selected={i === active}
              className="palette__item"
              onMouseEnter={() => setActive(i)}
              onClick={() => go(i)}
            >
              <span className="palette__item-main">
                <span className="palette__item-title">{r.title}</span>
                {r.subtitle && <span className="palette__item-sub">{r.subtitle}</span>}
              </span>
              <Badge>{KIND_LABELS[r.kind]}</Badge>
            </li>
          ))}
        </ul>
        <p className="palette__status" role="status" aria-live="polite">
          {query.trim() === ''
            ? 'Aramak için yazmaya başlayın.'
            : results.length === 0
              ? 'Sonuç bulunamadı.'
              : `${results.length} sonuç`}
        </p>
      </div>
    </div>
  );
}
