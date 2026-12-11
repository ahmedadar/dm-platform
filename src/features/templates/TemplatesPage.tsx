import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { templates } from '../../data';
import { PageHeader } from '../../components/ui';
import '../library/refList.css';
import './templates.css';

export default function TemplatesPage() {
  const list = templates.slice().sort((a, b) => a.no - b.no);
  return (
    <>
      <PageHeader title="Şablonlar" lead="7 doldurulabilir çalışma şablonu. Kopyala ya da .md olarak indir, kendi sürecine uyarla." />
      <ol className="ref-list" aria-label="Şablon listesi">
        {list.map((t) => (
          <li key={t.id}>
            <Link className="ref-row tpl-row" to={`/sablonlar/${t.id}`}>
              <span className="ref-row__no">{String(t.no).padStart(2, '0')}</span>
              <span className="ref-row__main">
                <span className="ref-row__title">{t.title}</span>
                <span className="ref-row__text ref-row__text--clamp1 ref-row__sub">{t.purpose}</span>
              </span>
              <ChevronRight className="tpl-row__chev" size={18} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
