import { useState } from 'react';
import { Link } from 'react-router-dom';
import { SearchX } from 'lucide-react';
import { competencies } from '../../data';
import type { Competency } from '../../data/types';
import { Badge, EmptyState, Input, PageHeader, Tabs } from '../../components/ui';
import { normalize } from '../../lib/searchIndex';
import '../library/refList.css';
import './competencies.css';

export function GroupBadge({ group }: { group: Competency['group'] }) {
  return group === 'hro' ? <Badge tone="accent">Havacılık/HRO</Badge> : <Badge tone="neutral">Genel</Badge>;
}

function CompetencyList({ items }: { items: Competency[] }) {
  if (items.length === 0) {
    return (
      <EmptyState
        icon={<SearchX size={28} />}
        title="Eşleşen yetkinlik yok."
        description="Daha kısa bir sözcük dene ya da aramayı temizle."
      />
    );
  }
  return (
    <ul className="ref-list" aria-label="Yetkinlik listesi">
      {items.map((c) => (
        <li key={c.id}>
          <Link className="ref-row" to={`/yetkinlikler/${c.id}`}>
            <span className="ref-row__no">{String(c.no).padStart(2, '0')}</span>
            <span className="ref-row__main">
              <span className="ref-row__title">{c.name}</span>
              <span className="ref-row__sub">{c.nameEn}</span>
              <span className="ref-row__sub">{c.taxonomy}</span>
              <span className="ref-row__text ref-row__text--clamp1">{c.definition}</span>
            </span>
            <span className="ref-row__meta">
              <GroupBadge group={c.group} />
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function CompetenciesPage() {
  const [q, setQ] = useState('');
  const nq = normalize(q);
  const matches = (c: Competency) =>
    !nq || normalize(`${c.name} ${c.nameEn} ${c.taxonomy} ${c.definition}`).includes(nq);

  const all = competencies.slice().sort((a, b) => a.no - b.no);
  const general = all.filter((c) => c.group === 'genel');
  const hro = all.filter((c) => c.group === 'hro');

  return (
    <>
      <PageHeader
        title="Yetkinlikler"
        lead="15 yetkinlik: her birinin davranışsal çıpaları, göstergeleri ve hangi egzersizlerde gözlendiği."
      />
      <div className="comp-filter">
        <Input
          label="Yetkinlik ara"
          type="search"
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Ad, İngilizce ad ya da tanım"
          autoComplete="off"
        />
      </div>
      <Tabs
        ariaLabel="Yetkinlik grupları"
        items={[
          { id: 'tumu', label: `Tümü (${all.length})`, content: <CompetencyList items={all.filter(matches)} /> },
          { id: 'genel', label: `Genel (${general.length})`, content: <CompetencyList items={general.filter(matches)} /> },
          { id: 'hro', label: `Havacılık/HRO (${hro.length})`, content: <CompetencyList items={hro.filter(matches)} /> },
        ]}
      />
    </>
  );
}
