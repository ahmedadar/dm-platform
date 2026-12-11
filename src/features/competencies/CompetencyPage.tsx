import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, FileQuestion, Minus, Plus, Target } from 'lucide-react';
import { useParams } from 'react-router-dom';
import { barsCases, getCompetency, getExercise } from '../../data';
import type { Competency, Weight } from '../../data/types';
import { Badge, Callout, EmptyState, LinkButton, PageHeader, Tabs } from '../../components/ui';
import { Breadcrumb } from '../library/Breadcrumb';
import { GroupBadge } from './CompetenciesPage';
import { useMediaQuery } from './useMediaQuery';
import './competencies.css';

function Indicators({ title, icon, items }: { title: string; icon: ReactNode; items: string[] }) {
  return (
    <section className="comp-ind">
      <h3 className="comp-ind__title">
        {icon}
        <span>{title}</span>
      </h3>
      <ul className="comp-ind__list">
        {items.map((t, i) => (
          <li key={i}>{t}</li>
        ))}
      </ul>
    </section>
  );
}

function ExerciseGroup({ title, weight, c }: { title: string; weight: Weight; c: Competency }) {
  const list = c.exercises.filter((e) => e.weight === weight);
  if (list.length === 0) return null;
  return (
    <div className="comp-ex__group">
      <h3 className="comp-ex__heading">{title}</h3>
      <ul className="comp-ex__list">
        {list.map((e) => (
          <li key={e.exerciseId}>
            <Link to={`/egzersizler/${e.exerciseId}`}>{getExercise(e.exerciseId)?.name ?? e.exerciseId}</Link>
            {e.note && <span className="comp-ex__note">{e.note}</span>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CompetencyPage() {
  const { id = '' } = useParams();
  const c = getCompetency(id);
  const narrow = useMediaQuery('(max-width: 767px)');

  if (!c) {
    return (
      <>
        <PageHeader title="Yetkinlikler" />
        <EmptyState
          icon={<FileQuestion size={32} />}
          title="Yetkinlik bulunamadı."
          description="Listeden başka bir yetkinlik seçebilirsin."
          action={
            <LinkButton variant="primary" to="/yetkinlikler">
              Yetkinlikler listesine dön
            </LinkButton>
          }
        />
      </>
    );
  }

  const hasBarsCase = barsCases.some((b) => b.competencyId === c.id);
  const ladder = c.bars.slice().sort((a, b) => b.level - a.level);

  const pos = <Indicators title="Pozitif göstergeler" icon={<Plus size={18} aria-hidden="true" />} items={c.positive} />;
  const neg = <Indicators title="Negatif göstergeler" icon={<Minus size={18} aria-hidden="true" />} items={c.negative} />;

  return (
    <>
      <Breadcrumb
        items={[
          { label: 'Kütüphane', to: '/kutuphane' },
          { label: 'Yetkinlikler', to: '/yetkinlikler' },
          { label: c.name },
        ]}
      />
      <PageHeader
        title={c.name}
        lead={c.nameEn}
        actions={
          <>
            {hasBarsCase && (
              <LinkButton
                variant="primary"
                to={`/pratik/bars?yetkinlik=${encodeURIComponent(c.id)}`}
                icon={<ArrowRight size={18} aria-hidden="true" />}
              >
                Bu yetkinlikle BARS'ta pratik yap
              </LinkButton>
            )}
            <Link className="comp-matrix-link" to={`/araclar/matris?y=${encodeURIComponent(c.id)}`}>
              Matrise ekle
            </Link>
          </>
        }
      />

      <div className="comp-meta">
        <GroupBadge group={c.group} />
        <span className="comp-meta__tax">{c.taxonomy}</span>
      </div>

      <section className="comp-section" aria-labelledby="comp-def">
        <h2 id="comp-def" className="comp-section__title">Tanım</h2>
        <p className="comp-def">{c.definition}</p>
      </section>

      <section className="comp-section" aria-labelledby="comp-bars">
        <h2 id="comp-bars" className="comp-section__title">BARS merdiveni (Davranışa Dayalı Çıpalı Ölçek, 1–5)</h2>
        <ol className="bars-ladder">
          {ladder.map((b) => {
            const std = b.level === 3;
            return (
              <li key={b.level} className={std ? 'bars-ladder__step bars-ladder__step--std' : 'bars-ladder__step'}>
                <span className="bars-ladder__num tabular-nums">{b.level}</span>
                <div className="bars-ladder__body">
                  <p className="bars-ladder__label">
                    <span>{b.label}</span>
                    {std && (
                      <Badge tone="accent">
                        <Target size={12} aria-hidden="true" />
                        &nbsp;Rol standardı
                      </Badge>
                    )}
                  </p>
                  <p className="bars-ladder__text">{b.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="comp-section" aria-label="Davranış göstergeleri">
        {narrow ? (
          <Tabs
            ariaLabel="Davranış göstergeleri"
            items={[
              { id: 'pozitif', label: `Pozitif (${c.positive.length})`, content: pos },
              { id: 'negatif', label: `Negatif (${c.negative.length})`, content: neg },
            ]}
          />
        ) : (
          <div className="comp-ind-grid">
            {pos}
            {neg}
          </div>
        )}
      </section>

      {c.exercises.length > 0 && (
        <section className="comp-section" aria-labelledby="comp-ex">
          <h2 id="comp-ex" className="comp-section__title">Hangi egzersizlerde gözlenir</h2>
          <div className="comp-ex">
            <ExerciseGroup title="Birincil" weight="birincil" c={c} />
            <ExerciseGroup title="İkincil" weight="ikincil" c={c} />
          </div>
        </section>
      )}

      {c.pitfalls && (
        <section className="comp-section">
          <Callout variant="warning" title="Sık yapılan gözlem hataları">
            <p>{c.pitfalls}</p>
          </Callout>
        </section>
      )}
    </>
  );
}
