import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ChevronRight, Circle, Clock, PenLine } from 'lucide-react';
import { Badge, EmptyState, LinkButton, PageHeader } from '../../components/ui';
import { cases, roleCases } from '../../data';
import type { TargetRole } from '../../data/types';
import { readStorage } from '../../lib/useLocalStorage';
import { useStorageTick, type CaseRecord, type RoleCaseRecord } from '../learn/records';
import './cases.css';

type RoleFilter = 'all' | TargetRole;

export default function CasesPage() {
  const tick = useStorageTick();
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('all');

  const records = useMemo(
    () => Object.fromEntries(cases.map((c) => [c.id, readStorage<CaseRecord | null>('case:' + c.id, null)])),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tick],
  );

  const roleRecords = useMemo(
    () => Object.fromEntries(roleCases.map((rc) => [rc.id, readStorage<RoleCaseRecord | null>('rcase:' + rc.id, null)])),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tick],
  );

  const stationCount = roleCases.filter((rc) => rc.role === 'istasyon-sefi').length;
  const analystCount = roleCases.filter((rc) => rc.role === 'is-analisti').length;

  const filterOptions: { id: RoleFilter; label: string }[] = [
    { id: 'all', label: `Tümü (${roleCases.length})` },
    { id: 'istasyon-sefi', label: `Havayolu İstasyon Şefi (${stationCount})` },
    { id: 'is-analisti', label: `İş Analisti (${analystCount})` },
  ];

  const filteredRoleCases =
    roleFilter === 'all' ? roleCases : roleCases.filter((rc) => rc.role === roleFilter);

  return (
    <div className="cases">
      <PageHeader
        title="Vakalar"
        lead="Rol vakalarında kendi çözümünü yazıp model cevapla kıyasla; denetim vakalarında hatalı DM uygulamalarını teşhis et."
      />

      <section className="cases-section" aria-labelledby="cases-role-heading">
        <div className="cases-section__head">
          <h2 id="cases-role-heading" className="cases-section__title">
            Rol Vakaları — Aday Çözümü ve Model Cevaplar ({roleCases.length})
          </h2>
          <div className="rc-filter" role="group" aria-label="Rol filtresi">
            {filterOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`rc-filter__btn${roleFilter === opt.id ? ' rc-filter__btn--active' : ''}`}
                aria-pressed={roleFilter === opt.id}
                onClick={() => setRoleFilter(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {filteredRoleCases.length === 0 ? (
          <EmptyState title="Bu rolde vaka bulunamadı" description="Tüm rolleri görmek için Tümü filtresini seç." />
        ) : (
          <div className="cases-list cases-list--role" role="list" aria-label="Rol vakaları listesi">
            {filteredRoleCases.map((rc) => {
              const rec = roleRecords[rc.id];
              const rubricTotal = rc.modelAnswer.rubric.length;
              const checkedCount = Array.isArray(rec?.checkedRubric)
                ? new Set(rec.checkedRubric.filter((i) => Number.isInteger(i) && i >= 0 && i < rubricTotal)).size
                : 0;
              const status = rec?.revealed
                ? { Icon: CheckCircle2, text: `Model cevap açıldı · ${checkedCount}/${rubricTotal} ölçüt`, tone: 'done' }
                : typeof rec?.notes === 'string' && rec.notes.trim() !== ''
                  ? { Icon: PenLine, text: 'Çözüm taslağın var', tone: 'notes' }
                  : { Icon: Circle, text: 'Başlamadın', tone: 'none' };

              return (
                <div key={rc.id} role="listitem" className="cases-item">
                  <Link to={`/vakalar/rol/${rc.id}`} className="cases-row cases-row--role">
                    <span className="cases-row__main">
                      <span className="cases-row__title">{rc.title}</span>
                      <span className="cases-row__meta">
                        <Badge tone={rc.role === 'istasyon-sefi' ? 'accent' : 'neutral'}>{rc.roleLabel}</Badge>
                        <span className="cases-row__duration">
                          <Clock size={14} aria-hidden="true" />
                          <span>{rc.duration}</span>
                        </span>
                      </span>
                      <span className="cases-row__summary">{rc.summary}</span>
                    </span>
                    <span className={`cases-row__status cases-row__status--${status.tone} tabular-nums`}>
                      <status.Icon size={16} aria-hidden="true" />
                      {status.text}
                    </span>
                    <ChevronRight className="cases-row__chevron" size={20} aria-hidden="true" />
                  </Link>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section className="cases-section" aria-labelledby="cases-audit-heading">
        <h2 id="cases-audit-heading" className="cases-section__title">
          Hatalı DM Uygulamaları — Denetim Vakaları ({cases.length})
        </h2>
        {cases.length === 0 ? (
          <EmptyState
            title="Vakalar yüklenemedi"
            description="Sayfayı yenile; sürerse Ana sayfaya dön."
            action={<LinkButton to="/">Ana sayfaya dön</LinkButton>}
          />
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
      </section>
    </div>
  );
}
