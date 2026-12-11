import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronRight, Circle, PenLine } from 'lucide-react';
import { EmptyState, LinkButton, PageHeader } from '../../components/ui';
import { cases } from '../../data';
import { readStorage } from '../../lib/useLocalStorage';
import { useStorageTick, type CaseRecord } from '../learn/records';
import './cases.css';

export default function CasesPage() {
  const tick = useStorageTick();
  const records = useMemo(
    () => Object.fromEntries(cases.map((c) => [c.id, readStorage<CaseRecord | null>('case:' + c.id, null)])),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tick],
  );

  return (
    <div className="cases">
      <PageHeader title="Vakalar" lead="Önce hataları kendin bul, sonra uzman teşhisini aç." />
      {cases.length === 0 ? (
        <EmptyState title="Vakalar yüklenemedi" description="Sayfayı yenile; sürerse Ana sayfaya dön." action={<LinkButton to="/">Ana sayfaya dön</LinkButton>} />
      ) : (
        <ul className="cases-list">
          {cases.map((c) => {
            const rec = records[c.id];
            const found = Array.isArray(rec?.found) ? rec.found.filter((i) => i >= 0 && i < c.errors.length).length : 0;
            const status = rec?.revealed
              ? { Icon: CheckCircle2, text: `Uzman teşhisi açıldı · ${found}/${c.errors.length} buldun`, tone: 'done' }
              : rec?.notes?.trim()
                ? { Icon: PenLine, text: 'Notların var', tone: 'notes' }
                : { Icon: Circle, text: 'Başlamadın', tone: 'none' };
            return (
              <li key={c.id}>
                <Link to={`/vakalar/${c.id}`} className="cases-row">
                  <span className="cases-row__main">
                    <span className="cases-row__title">{c.title}</span>
                    <span className="cases-row__sector">{c.sector}</span>
                  </span>
                  <span className={`cases-row__status cases-row__status--${status.tone}`}>
                    <status.Icon size={16} aria-hidden="true" />
                    {status.text}
                  </span>
                  <ChevronRight className="cases-row__chevron" size={20} aria-hidden="true" />
                </Link>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
