import { useCallback, useEffect, useRef, useState, type ReactNode } from 'react';
import { X } from 'lucide-react';
import './shared.css';

/** Medya sorgusunu izler (SSR/jsdom'da matchMedia yoksa false). */
export function useMediaQuery(query: string): boolean {
  const get = () => (typeof window !== 'undefined' && typeof window.matchMedia === 'function' ? window.matchMedia(query).matches : false);
  const [matches, setMatches] = useState(get);
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    onChange();
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [query]);
  return matches;
}

export function useReducedMotion(): boolean {
  return useMediaQuery('(prefers-reduced-motion: reduce)');
}

/** Metin girişi yapılan bir öğede miyiz? (Tek tuşlu kısayollar devre dışı kalır.) */
export function isTypingTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  if (target.isContentEditable) return true;
  const tag = target.tagName;
  if (tag === 'TEXTAREA' || tag === 'SELECT') return true;
  if (tag === 'INPUT') {
    const type = (target as HTMLInputElement).type;
    return !['radio', 'checkbox', 'button', 'submit'].includes(type);
  }
  return false;
}

/** Enter'ın zaten yerel bir etkisi olan öğeler. */
export function isActivatable(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return target.tagName === 'BUTTON' || target.tagName === 'A' || target.tagName === 'SUMMARY';
}

export type PillTone = 'success' | 'warning' | 'danger' | 'info' | 'neutral';

/** İkon + metin durum etiketi (renk tek başına anlam taşımaz). */
export function StatusPill({ tone, icon, children }: { tone: PillTone; icon: ReactNode; children: ReactNode }) {
  return (
    <span className={`f3-pill f3-pill--${tone}`}>
      <span className="f3-pill__icon" aria-hidden="true">
        {icon}
      </span>
      <span>{children}</span>
    </span>
  );
}

/** Tam çerçeveli satır içi bildirim (ikon + metin). */
export function Notice({
  tone = 'info',
  icon,
  children,
  role,
  id,
}: {
  tone?: PillTone;
  icon: ReactNode;
  children: ReactNode;
  role?: 'status' | 'alert';
  id?: string;
}) {
  return (
    <div className={`f3-notice f3-notice--${tone}`} role={role} id={id}>
      <span className="f3-notice__icon" aria-hidden="true">
        {icon}
      </span>
      <div className="f3-notice__body">{children}</div>
    </div>
  );
}

export interface ToastState {
  id: number;
  message: string;
  undo?: () => void;
}

/** 8 sn'lik, isteğe bağlı "Geri al" bildirimi. */
export function useToast() {
  const [toast, setToast] = useState<ToastState | null>(null);
  const timer = useRef<number | undefined>(undefined);
  const counter = useRef(0);

  const dismiss = useCallback(() => {
    window.clearTimeout(timer.current);
    setToast(null);
  }, []);

  const show = useCallback((message: string, undo?: () => void, ms = 8000) => {
    window.clearTimeout(timer.current);
    counter.current += 1;
    setToast({ id: counter.current, message, undo });
    timer.current = window.setTimeout(() => setToast(null), ms);
  }, []);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  return { toast, show, dismiss };
}

export function Toast({ toast, onDismiss }: { toast: ToastState | null; onDismiss: () => void }) {
  return (
    <div className="f3-toast-host" role="status" aria-live="polite">
      {toast && (
        <div className="f3-toast" key={toast.id}>
          <span className="f3-toast__msg">{toast.message}</span>
          {toast.undo && (
            <button
              type="button"
              className="f3-toast__btn"
              onClick={() => {
                toast.undo?.();
                onDismiss();
              }}
            >
              Geri al
            </button>
          )}
          <button type="button" className="f3-toast__close" onClick={onDismiss} aria-label="Bildirimi kapat">
            <X size={16} aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}

/** Başlığa odak taşır (K9). Değişken değiştikçe çalışır; ilk render'da çalışmaz. */
export function useFocusOnChange(dep: unknown) {
  const ref = useRef<HTMLHeadingElement>(null);
  const first = useRef(true);
  useEffect(() => {
    if (first.current) {
      first.current = false;
      return;
    }
    ref.current?.focus();
  }, [dep]);
  return ref;
}
