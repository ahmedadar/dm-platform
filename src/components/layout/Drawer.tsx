import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { NavList } from './NavList';
import { useFocusTrap } from './useFocusTrap';

interface DrawerProps {
  open: boolean;
  onClose: () => void;
}

/** Mobil çekmece menü: odak tuzağı, Esc ile kapanma, arka plana tıklayınca kapanma. */
export function Drawer({ open, onClose }: DrawerProps) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, open, onClose);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  if (!open) return null;
  return (
    <div className="drawer">
      <div className="drawer__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="drawer__panel" ref={ref} role="dialog" aria-modal="true" aria-label="Gezinme menüsü" tabIndex={-1}>
        <div className="drawer__head">
          <span className="brand__name">DM Atölye</span>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Menüyü kapat">
            <X size={20} aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Ana gezinme">
          <NavList onNavigate={onClose} />
        </nav>
      </div>
    </div>
  );
}
