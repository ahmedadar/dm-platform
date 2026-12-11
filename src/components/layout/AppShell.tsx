import { Suspense, useCallback, useEffect, useRef, useState } from 'react';
import { Outlet, Link, useLocation } from 'react-router-dom';
import { Layers, Menu, Search } from 'lucide-react';
import { NavList } from './NavList';
import { Drawer } from './Drawer';
import { CommandPalette } from './CommandPalette';
import { ErrorBoundary } from './ErrorBoundary';
import { useRouteFocus } from './useRouteFocus';
import { Kbd } from '../ui/Kbd';
import './AppShell.css';

function Brand() {
  return (
    <Link to="/" className="brand" aria-label="DM Atölye, ana sayfa">
      <Layers size={22} aria-hidden="true" />
      <span className="brand__name">DM Atölye</span>
    </Link>
  );
}

export function AppShell() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const mainRef = useRef<HTMLElement>(null);
  const { pathname } = useLocation();

  useRouteFocus(mainRef);

  useEffect(() => setDrawerOpen(false), [pathname]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const closeDrawer = useCallback(() => setDrawerOpen(false), []);
  const closeSearch = useCallback(() => setSearchOpen(false), []);

  return (
    <div className="shell">
      <a
        href="#main"
        className="skip-link"
        onClick={(e) => {
          e.preventDefault(); // HashRouter rotasını bozmasın
          mainRef.current?.focus();
        }}
      >
        İçeriğe atla
      </a>

      <aside className="shell__sidebar">
        <Brand />
        <button type="button" className="search-btn" onClick={() => setSearchOpen(true)}>
          <Search size={16} aria-hidden="true" />
          <span>Ara</span>
          <span className="search-btn__keys" aria-hidden="true">
            <Kbd>Ctrl</Kbd> <Kbd>K</Kbd>
          </span>
          <span className="sr-only">Ctrl artı K</span>
        </button>
        <nav aria-label="Ana gezinme">
          <NavList />
        </nav>
      </aside>

      <header className="shell__topbar">
        <Brand />
        <div className="shell__topbar-actions">
          <button type="button" className="icon-btn" onClick={() => setSearchOpen(true)} aria-label="Ara">
            <Search size={20} aria-hidden="true" />
          </button>
          <button
            type="button"
            className="icon-btn"
            onClick={() => setDrawerOpen(true)}
            aria-label="Menüyü aç"
            aria-expanded={drawerOpen}
            aria-haspopup="dialog"
          >
            <Menu size={20} aria-hidden="true" />
          </button>
        </div>
      </header>

      <div className="shell__column">
        <main id="main" className="shell__main" ref={mainRef} tabIndex={-1}>
          <ErrorBoundary key={pathname}>
            <Suspense
              key={pathname}
              fallback={
                <p className="page-loading" role="status">
                  Yükleniyor…
                </p>
              }
            >
              <Outlet />
            </Suspense>
          </ErrorBoundary>
        </main>
        <footer className="shell__footer">
          <p>Bilgi tabanı: Aralık 2026 · Hukuki danışmanlık yerine geçmez</p>
        </footer>
      </div>

      <Drawer open={drawerOpen} onClose={closeDrawer} />
      <CommandPalette open={searchOpen} onClose={closeSearch} />
    </div>
  );
}
