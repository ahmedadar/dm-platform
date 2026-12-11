import { useEffect, useRef, type RefObject } from 'react';
import { useLocation } from 'react-router-dom';
import { saveLastVisit } from '../../lib/progress';

const APP_NAME = 'DM Atölye';
const RESUMABLE = /^\/(ogren|kutuphane|yetkinlikler|egzersizler|sablonlar|vakalar|pratik|araclar)(\/|$)/;

/**
 * Sayfa değişiminde: scroll başa, odak h1'e, belge başlığı güncellenir, son ziyaret kaydedilir.
 * Sayfa lazy yükleniyorsa h1 görünene kadar (en çok 5 sn) beklenir.
 */
export function useRouteFocus(mainRef: RefObject<HTMLElement | null>) {
  const { pathname } = useLocation();
  const isFirst = useRef(true);

  useEffect(() => {
    const initial = isFirst.current;
    isFirst.current = false;
    if (!initial) window.scrollTo(0, 0);
    const main = mainRef.current;
    if (!main) return;

    const apply = (): boolean => {
      const h1 = main.querySelector('h1');
      if (!h1) return false;
      if (!initial) h1.focus({ preventScroll: true });
      const title = h1.textContent?.trim() ?? '';
      document.title = title ? `${title} · ${APP_NAME}` : APP_NAME;
      if (title && RESUMABLE.test(pathname)) saveLastVisit(pathname, title);
      return true;
    };

    if (apply()) return;
    const observer = new MutationObserver(() => {
      if (apply()) observer.disconnect();
    });
    observer.observe(main, { childList: true, subtree: true });
    const timer = window.setTimeout(() => observer.disconnect(), 5000);
    return () => {
      observer.disconnect();
      window.clearTimeout(timer);
    };
  }, [pathname, mainRef]);
}
