import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Circle,
  ClipboardCheck,
  Clock,
  PenLine,
  PlayCircle,
} from 'lucide-react';
import { Badge, Card, EmptyState, LinkButton, PageHeader, Tabs } from '../../components/ui';
import { getRolePlayVersion, rolePlayScenarios, rolePlayVersions } from '../../data';
import type { RolePlayScenario, RolePlayVersionId, TargetRole } from '../../data/types';
import { readStorage } from '../../lib/useLocalStorage';
import { useStorageTick, type RolePlayRecord } from '../learn/records';
import './roleplays.css';

type RoleFilter = 'tumu' | TargetRole;

const VERSION_TAB_LABELS: Record<RolePlayVersionId, string> = {
  kocluk: 'Koçluk ve Adil Kültür',
  muzakere: 'Yatay Paydaş Müzakeresi',
  'yukariya-etki': 'Yukarıya Doğru Etki',
  kriz: 'Dış Paydaş ve Kriz',
};

function getScenarioStatus(scenario: RolePlayScenario, rec: RolePlayRecord | null | undefined) {
  const totalTurns = scenario.practiceTurns.length;
  const validTurnIds = new Set(scenario.practiceTurns.map((t) => t.id));
  const turnAnswers =
    rec?.turnAnswers && typeof rec.turnAnswers === 'object' && !Array.isArray(rec.turnAnswers) ? rec.turnAnswers : {};
  const doneTurns = Object.entries(turnAnswers).filter(([tid, idx]) => {
    if (!validTurnIds.has(tid)) return false;
    const turn = scenario.practiceTurns.find((t) => t.id === tid);
    return typeof idx === 'number' && Number.isInteger(idx) && !!turn && idx >= 0 && idx < turn.options.length;
  }).length;

  const hasNotes = typeof rec?.prepNotes === 'string' && rec.prepNotes.trim() !== '';
  const checklistCount = Array.isArray(rec?.checkedChecklist)
    ? rec.checkedChecklist.filter(
        (i) => typeof i === 'number' && Number.isInteger(i) && i >= 0 && i < scenario.modelAnswer.assessorChecklist.length,
      ).length
    : 0;

  if (doneTurns >= totalTurns && totalTurns > 0) {
    return { Icon: CheckCircle2, text: 'Pratik tamamlandı', tone: 'done' as const };
  }
  if (doneTurns > 0) {
    return { Icon: PlayCircle, text: `Pratik: ${doneTurns}/${totalTurns} tur`, tone: 'progress' as const };
  }
  if (hasNotes) {
    return { Icon: PenLine, text: 'Hazırlık notun var', tone: 'notes' as const };
  }
  if (checklistCount > 0) {
    return {
      Icon: ClipboardCheck,
      text: `Rubrik: ${checklistCount}/${scenario.modelAnswer.assessorChecklist.length} ölçüt`,
      tone: 'notes' as const,
    };
  }
  return { Icon: Circle, text: 'Başlamadın', tone: 'none' as const };
}

export default function RolePlaysPage() {
  const [roleFilter, setRoleFilter] = useState<RoleFilter>('tumu');
  const tick = useStorageTick();

  const records = useMemo(
    () =>
      Object.fromEntries(
        rolePlayScenarios.map((s) => [s.id, readStorage<RolePlayRecord | null>('rp:' + s.id, null)]),
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tick],
  );

  const stationCount = useMemo(
    () => rolePlayScenarios.filter((s) => s.role === 'istasyon-sefi').length,
    [],
  );
  const analystCount = useMemo(
    () => rolePlayScenarios.filter((s) => s.role === 'is-analisti').length,
    [],
  );

  const filteredScenarios = useMemo(
    () => (roleFilter === 'tumu' ? rolePlayScenarios : rolePlayScenarios.filter((s) => s.role === roleFilter)),
    [roleFilter],
  );

  const versionTabs = useMemo(
    () =>
      rolePlayVersions.map((v) => ({
        id: v.id,
        label: VERSION_TAB_LABELS[v.id] ?? v.name,
        content: (
          <Card as="article" className="rp-version-card">
            <div className="rp-version-card__head">
              <h3 className="rp-version-card__title">{v.name}</h3>
              <p className="rp-version-card__en">{v.nameEn}</p>
            </div>
            <dl className="rp-version-dl">
              <div className="rp-version-dl__item">
                <dt>Amaç</dt>
                <dd>{v.purpose}</dd>
              </div>
              <div className="rp-version-dl__item">
                <dt>Görüşme Dinamiği</dt>
                <dd>{v.dynamics}</dd>
              </div>
              <div className="rp-version-dl__item">
                <dt>Ne Zaman Kullanılır</dt>
                <dd>{v.whenToUse}</dd>
              </div>
            </dl>
            <div className="rp-version-traps">
              <h4 className="rp-version-traps__title">
                <AlertTriangle size={16} aria-hidden="true" />
                <span>Sık Düşülen Tuzaklar</span>
              </h4>
              <ul className="rp-trap-list">
                {v.traps.map((trap, idx) => (
                  <li key={idx}>{trap}</li>
                ))}
              </ul>
            </div>
          </Card>
        ),
      })),
    [],
  );

  return (
    <div className="rp-page">
      <PageHeader
        title="Role-Play Atölyesi"
        lead="Dört temel Role-Play versiyonu ile Havayolu İstasyon Şefi ve İş Analisti rollerine ait 6 etkileşimli senaryo ve model cevaplar."
      />

      <section className="rp-section" aria-labelledby="rp-versions-title">
        <div className="rp-section__head">
          <h2 id="rp-versions-title" className="rp-section__title">
            Role-Play Versiyonları (4 Model)
          </h2>
          <p className="rp-section__lead">
            Değerlendirme merkezinde ölçülen davranışsal hedefe göre seçilen dört görüşme dinamiğini incele.
          </p>
        </div>
        {rolePlayVersions.length === 0 ? (
          <EmptyState
            title="Role-Play versiyonları yüklenemedi"
            description="Sayfayı yenile; sorun sürerse Ana sayfaya dön."
            action={<LinkButton to="/">Ana sayfaya dön</LinkButton>}
          />
        ) : (
          <Tabs ariaLabel="Role-Play versiyonları" items={versionTabs} />
        )}
      </section>

      <section className="rp-section" aria-labelledby="rp-scenarios-title">
        <div className="rp-section__head">
          <h2 id="rp-scenarios-title" className="rp-section__title">
            Rol Bazlı Senaryolar
          </h2>
          <p className="rp-section__lead">
            Aday brifingi, 3 turlu etkileşimli pratik, model cevap akışı ve rol oyuncusu rehberini açmak için bir senaryo seç.
          </p>
        </div>

        <div className="rp-filters" role="group" aria-label="Rol filtresi">
          <button
            type="button"
            className="rp-filter-btn"
            aria-pressed={roleFilter === 'tumu'}
            onClick={() => setRoleFilter('tumu')}
          >
            {`Tümü (${rolePlayScenarios.length})`}
          </button>
          <button
            type="button"
            className="rp-filter-btn"
            aria-pressed={roleFilter === 'istasyon-sefi'}
            onClick={() => setRoleFilter('istasyon-sefi')}
          >
            {`Havayolu İstasyon Şefi (${stationCount})`}
          </button>
          <button
            type="button"
            className="rp-filter-btn"
            aria-pressed={roleFilter === 'is-analisti'}
            onClick={() => setRoleFilter('is-analisti')}
          >
            {`İş Analisti (${analystCount})`}
          </button>
        </div>

        {filteredScenarios.length === 0 ? (
          <EmptyState
            title="Bu filtrede senaryo bulunamadı"
            description="Tüm senaryoları görmek için filtreyi sıfırla."
          />
        ) : (
          <ul className="rp-list" aria-label="Role-Play senaryo listesi">
            {filteredScenarios.map((s) => {
              const version = getRolePlayVersion(s.versionId);
              const status = getScenarioStatus(s, records[s.id]);
              return (
                <li key={s.id}>
                  <Link to={`/pratik/roleplay/${s.id}`} className="rp-row">
                    <span className="rp-row__main">
                      <span className="rp-row__title">{s.title}</span>
                      <span className="rp-row__meta">
                        <Badge tone={s.role === 'istasyon-sefi' ? 'accent' : 'neutral'}>{s.roleLabel}</Badge>
                        <Badge tone={s.difficulty === 'Zor' ? 'warning' : 'neutral'}>{s.difficulty}</Badge>
                        <span>{version?.name ?? s.versionId}</span>
                        <span className="rp-row__meta-text tabular-nums">
                          <Clock size={14} aria-hidden="true" />
                          <span>{s.duration}</span>
                        </span>
                      </span>
                      <span className="rp-row__summary">{s.summary}</span>
                    </span>
                    <span className={`rp-row__status rp-row__status--${status.tone} tabular-nums`}>
                      <status.Icon size={16} aria-hidden="true" />
                      <span>{status.text}</span>
                    </span>
                    <ChevronRight className="rp-row__chevron" size={20} aria-hidden="true" />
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
