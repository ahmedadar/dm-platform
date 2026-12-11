import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import './breadcrumb.css';

export interface Crumb {
  label: string;
  to?: string;
}

/** İçerik sayfaları için ortak ekmek kırıntısı. Son öğe (to yok) geçerli sayfadır. */
export function Breadcrumb({ items }: { items: Crumb[] }) {
  return (
    <nav className="crumbs" aria-label="Sayfa konumu">
      <ol className="crumbs__list">
        {items.map((c, i) => (
          <Fragment key={`${c.label}-${i}`}>
            <li className="crumbs__item">
              {c.to ? (
                <Link to={c.to}>{c.label}</Link>
              ) : (
                <span aria-current="page">{c.label}</span>
              )}
            </li>
            {i < items.length - 1 && (
              <li className="crumbs__sep" aria-hidden="true">
                <ChevronRight size={14} />
              </li>
            )}
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
