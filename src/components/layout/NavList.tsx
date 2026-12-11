import { NavLink, useLocation } from 'react-router-dom';
import { NAV, isLeafActive } from './navItems';

/** Hem kenar çubuğunda hem çekmecede kullanılan gezinme listesi. */
export function NavList({ onNavigate }: { onNavigate?: () => void }) {
  const { pathname } = useLocation();
  return (
    <ul className="nav-list">
      {NAV.map((group) => {
        const Icon = group.icon;
        if (group.to) {
          return (
            <li key={group.label}>
              <NavLink to={group.to} end={group.end} className="nav-link nav-link--top" onClick={onNavigate}>
                <Icon size={18} aria-hidden="true" />
                <span>{group.label}</span>
              </NavLink>
            </li>
          );
        }
        const active = group.children?.some((c) => isLeafActive(pathname, c));
        const headingId = `nav-group-${group.label}`;
        return (
          <li key={group.label}>
            <p className="nav-group-title" id={headingId} data-active={active || undefined}>
              <Icon size={18} aria-hidden="true" />
              <span>{group.label}</span>
            </p>
            <ul className="nav-sublist" aria-labelledby={headingId}>
              {group.children?.map((c) => (
                <li key={c.to}>
                  <NavLink to={c.to} end={c.end} className="nav-link nav-link--sub" onClick={onNavigate}>
                    {c.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </li>
        );
      })}
    </ul>
  );
}
