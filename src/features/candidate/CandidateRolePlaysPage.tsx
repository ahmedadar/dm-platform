import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  CheckCircle2,
  ChevronRight,
  Circle,
  Clock,
  Languages,
  Lock,
  PenLine,
} from 'lucide-react';
import { Badge, Button, EmptyState, PageHeader, Select } from '../../components/ui';
import {
  baseCandidateRoleplays,
  candidateRoleplays,
  derivedCandidateRoleplays,
} from '../../data';
import type { CandidateRpOrigin, CandidateRpScenario } from '../../data/types';
import { readStorage } from '../../lib/useLocalStorage';
import { useStorageTick, type CandidateRpRecord } from '../learn/records';
import { Breadcrumb } from '../library/Breadcrumb';
import './candidate.css';

type OriginFilter = 'tumu' | CandidateRpOrigin;

function getCandidateRpStatus(
  scenario: CandidateRpScenario,
  rec: CandidateRpRecord | null | undefined,
) {
  const totalHidden = scenario.hiddenFacts.length;
  if (rec?.unlocked) {
    const statuses =
      rec.hiddenStatuses && typeof rec.hiddenStatuses === 'object' && !Array.isArray(rec.hiddenStatuses)
        ? rec.hiddenStatuses
        : {};
    const opened = scenario.hiddenFacts.filter((fact) => {
      const st = statuses[fact.id];
      return st === 'tam' || st === 'kismen';
    }).length;
    return {
      Icon: CheckCircle2,
      text: `Öz-değerlendirme: ${opened}/${totalHidden} gizli bilgi`,
      tone: 'done' as const,
    };
  }
  if (typeof rec?.notes === 'string' && rec.notes.trim() !== '') {
    return {
      Icon: PenLine,
      text: 'Hazırlık notun var',
      tone: 'notes' as const,
    };
  }
  return {
    Icon: Circle,
    text: 'Başlamadın',
    tone: 'none' as const,
  };
}

export default function CandidateRolePlaysPage() {
  const [originFilter, setOriginFilter] = useState<OriginFilter>('tumu');
  const [sectorFilter, setSectorFilter] = useState<string>('');
  const tick = useStorageTick();

  const records = useMemo(
    () =>
      Object.fromEntries(
        candidateRoleplays.map((s) => [s.id, readStorage<CandidateRpRecord | null>(`aday-rp:${s.id}`, null)]),
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tick],
  );

  const sectorOptions = useMemo(() => {
    const unique = Array.from(new Set(candidateRoleplays.map((s) => s.sector)));
    return unique.map((sector) => ({ value: sector, label: sector }));
  }, []);

  const filteredScenarios = useMemo(() => {
    return candidateRoleplays.filter((s) => {
      if (originFilter !== 'tumu' && s.origin !== originFilter) return false;
      if (sectorFilter !== '' && s.sector !== sectorFilter) return false;
      return true;
    });
  }, [originFilter, sectorFilter]);

  const resetFilters = () => {
    setOriginFilter('tumu');
    setSectorFilter('');
  };

  return (
    <div className="cand-page">
      <div className="cand-top">
        <Breadcrumb
          items={[
            { label: 'Aday Hazırlık', to: '/aday' },
            { label: 'Ekip Üyesi Etkileşimi' },
          ]}
        />
        <PageHeader
          title="Gizli Bilgili Ekip Üyesi Etkileşimi"
          lead="4 kaynak ve 9 türetilmiş rol canlandırma senaryosu. Gizli bilgiler, tepki kuralları ve değerlendirme ölçütleri görüşme tamamlanana kadar kilitlidir; iki dilli AI rol oyuncusu promptunu spoiler açmadan kopyalayabilirsin."
        />
      </div>

      <section className="cand-section" aria-labelledby="cand-rp-list-heading">
        <div className="cand-section__head">
          <h2 id="cand-rp-list-heading" className="cand-section__title">
            Rol Canlandırma Senaryoları ({filteredScenarios.length})
          </h2>
        </div>

        <div className="cand-toolbar">
          <div className="cand-filters" role="group" aria-label="Senaryo kaynağı filtresi">
            <button
              type="button"
              className="cand-filter-btn"
              aria-pressed={originFilter === 'tumu'}
              onClick={() => setOriginFilter('tumu')}
            >
              {`Tümü (${candidateRoleplays.length})`}
            </button>
            <button
              type="button"
              className="cand-filter-btn"
              aria-pressed={originFilter === 'kaynak'}
              onClick={() => setOriginFilter('kaynak')}
            >
              {`Kaynak Senaryolar (${baseCandidateRoleplays.length})`}
            </button>
            <button
              type="button"
              className="cand-filter-btn"
              aria-pressed={originFilter === 'turetilmis'}
              onClick={() => setOriginFilter('turetilmis')}
            >
              {`Türetilmiş Senaryolar (${derivedCandidateRoleplays.length})`}
            </button>
          </div>

          <div className="cand-sector-select">
            <Select
              label="Sektör"
              placeholder="Tüm sektörler"
              options={sectorOptions}
              value={sectorFilter}
              onChange={(e) => setSectorFilter(e.target.value)}
            />
          </div>
        </div>

        {filteredScenarios.length === 0 ? (
          <EmptyState
            title="Bu filtrelerle eşleşen senaryo yok"
            description="Tüm senaryoları görmek için kaynak veya sektör filtresini sıfırla."
            action={
              <Button variant="secondary" onClick={resetFilters}>
                Filtreleri Sıfırla
              </Button>
            }
          />
        ) : (
          <ul className="cand-rp-list" aria-label="Aday ekip üyesi etkileşimi senaryoları">
            {filteredScenarios.map((s) => {
              const status = getCandidateRpStatus(s, records[s.id]);
              return (
                <li key={s.id}>
                  <Link to={`/aday/ekip-etkilesimi/${s.id}`} className="cand-rp-row">
                    <span className="cand-rp-row__main">
                      <span className="cand-rp-row__title">{s.title}</span>
                      <span className="cand-rp-row__title-en">{s.titleEn}</span>

                      <span className="cand-rp-row__meta">
                        <Badge tone={s.origin === 'kaynak' ? 'accent' : 'warning'}>
                          {s.origin === 'kaynak' ? 'Kaynak Senaryo' : 'Türetilmiş Senaryo'}
                        </Badge>
                        <span>{s.sector}</span>
                        <span>·</span>
                        <span>{s.conflictType}</span>
                        <span className="cand-rp-row__meta-item tabular-nums">
                          <Clock size={14} aria-hidden="true" />
                          <span>{`${s.prepMinutes} dk hazırlık · ${s.runMinutes} dk görüşme`}</span>
                        </span>
                        <span className="cand-rp-row__meta-item tabular-nums">
                          <Lock size={14} aria-hidden="true" />
                          <span>{`${s.hiddenFacts.length} gizli bilgi`}</span>
                        </span>
                        <Badge tone="neutral">
                          <Languages size={12} aria-hidden="true" />
                          <span>TR + EN AI Prompt</span>
                        </Badge>
                      </span>

                      {s.origin === 'turetilmis' && s.originNote && (
                        <span className="cand-rp-row__origin-note">{s.originNote}</span>
                      )}
                    </span>

                    <span className={`cand-rp-row__status cand-rp-row__status--${status.tone} tabular-nums`}>
                      <status.Icon size={16} aria-hidden="true" />
                      <span>{status.text}</span>
                    </span>

                    <ChevronRight className="cand-rp-row__chevron" size={20} aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}
      </section>
    </div>
  );
}
