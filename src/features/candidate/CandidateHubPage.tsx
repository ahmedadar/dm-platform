import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Clock } from 'lucide-react';
import { Badge, LinkButton, PageHeader, type BadgeTone } from '../../components/ui';
import {
  aviationCompetencies,
  candidateRoleplays,
  corpCompetencies,
  corpDimensions,
  DM_DAY_TOTAL_MINUTES,
  dmApplicationGuides,
  dmDayStages,
  starQuestions,
  stationInbasketScenario,
} from '../../data';
import { readStorage } from '../../lib/useLocalStorage';
import {
  useStorageTick,
  type CandidateDayRecord,
  type CandidateInbasketRecord,
  type CandidateRpRecord,
  type CandidateStarRecord,
} from '../learn/records';
import './candidate.css';

interface ModuleItem {
  index: string;
  to: string;
  title: string;
  description: string;
  badgeText: string;
  badgeTone: BadgeTone;
}

const APP_TIMING_LABELS: Record<'mulakat' | 'etkilesim' | 'planlama', string> = {
  mulakat: '30 dk (hazırlık yok)',
  etkilesim: '20+20 dk (hazırlık + görüşme)',
  planlama: '15+10 dk (hazırlık + sunum)',
};

export default function CandidateHubPage() {
  const tick = useStorageTick();

  const progress = useMemo(() => {
    // 1) Ekip üyesi etkileşimi (dm:aday-rp:<id>)
    let rpCompleted = 0;
    for (const s of candidateRoleplays) {
      const rec = readStorage<CandidateRpRecord | null>(`aday-rp:${s.id}`, null);
      if (rec?.unlocked) rpCompleted += 1;
    }

    // 2) İstasyon şefi in-basket (dm:aday-plan)
    const inbasketRec =
      readStorage<CandidateInbasketRecord | null>('dm:aday-plan', null) ??
      readStorage<CandidateInbasketRecord | null>('aday-inbasket', null);
    const totalInbasket = stationInbasketScenario.items.length;
    const decidedInbasket =
      inbasketRec?.decisions && typeof inbasketRec.decisions === 'object'
        ? Object.values(inbasketRec.decisions).filter((d) => Boolean(d?.action || d?.tier)).length
        : 0;
    const inbasketRevealed = Boolean(inbasketRec?.revealed);

    // 3) STAR mülakat atölyesi (dm:aday-star:<id>)
    let starDrafts = 0;
    for (const q of starQuestions) {
      const rec = readStorage<CandidateStarRecord | null>(`aday-star:${q.id}`, null);
      const hasDraft = Boolean(
        rec &&
          ((typeof rec.situation === 'string' && rec.situation.trim() !== '') ||
            (typeof rec.task === 'string' && rec.task.trim() !== '') ||
            (typeof rec.action === 'string' && rec.action.trim() !== '') ||
            (typeof rec.result === 'string' && rec.result.trim() !== '')),
      );
      if (hasDraft) starDrafts += 1;
    }

    // 4) DM günü provası (dm:aday-prova)
    const dayRec =
      readStorage<CandidateDayRecord | null>('dm:aday-prova', null) ??
      readStorage<CandidateDayRecord | null>('aday-gun', null);
    const completedDaySteps = Array.isArray(dayRec?.completedSteps)
      ? dayRec.completedSteps.filter(
          (step) => typeof step === 'number' && Number.isInteger(step) && step >= 1 && step <= dmDayStages.length,
        ).length
      : 0;

    return {
      rpCompleted,
      totalInbasket,
      decidedInbasket,
      inbasketRevealed,
      starDrafts,
      completedDaySteps,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick]);

  const modules: ModuleItem[] = [
    {
      index: '01',
      to: '/aday/yetkinlik-modeli',
      title: 'Kurum Yetkinlik Modeli',
      description: `${corpDimensions.length} liderlik boyutu, ${corpCompetencies.length} şirket yetkinliği, ${aviationCompetencies.length} havacılık yetkinliği, 6 kurumsal değer ve 7 ortak tema eşleştirmesi.`,
      badgeText: `${corpDimensions.length} boyut · ${corpCompetencies.length + aviationCompetencies.length} yetkinlik`,
      badgeTone: 'neutral',
    },
    {
      index: '02',
      to: '/aday/ekip-etkilesimi',
      title: 'Gizli Bilgili Ekip Üyesi Etkileşimi',
      description:
        '4 kaynak ve 9 türetilmiş senaryoda spoiler kilitli hazırlık, iki dilli (TR/EN) AI rol oyuncusu promptu ve gizli bilgi sayacıyla öz-değerlendirme.',
      badgeText: `${progress.rpCompleted}/${candidateRoleplays.length} tamamlandı`,
      badgeTone:
        progress.rpCompleted >= candidateRoleplays.length
          ? 'success'
          : progress.rpCompleted > 0
            ? 'accent'
            : 'neutral',
    },
    {
      index: '03',
      to: '/aday/planlama',
      title: 'İstasyon Şefi Planlama — In-Basket',
      description:
        '12 gelen kutusu bildirimini 15 dakikada emniyet, sabit saatler, yetki sınırları ve sayısal kadro hesabına göre sırala; 10 dakikalık sunum planı kur.',
      badgeText: progress.inbasketRevealed
        ? 'Model plan açıldı'
        : progress.decidedInbasket > 0
          ? `${progress.decidedInbasket}/${progress.totalInbasket} bildirim`
          : 'Başlamadın',
      badgeTone: progress.inbasketRevealed ? 'success' : progress.decidedInbasket > 0 ? 'accent' : 'neutral',
    },
    {
      index: '04',
      to: '/aday/mulakat',
      title: 'STAR Mülakat Atölyesi',
      description:
        '12 yetkinlik bazlı mülakat sorusunda 2 dakikalık somut STAR taslağı yaz, operasyon dışı ipuçlarını incele ve AI koç geri bildirimi al.',
      badgeText: `${progress.starDrafts}/${starQuestions.length} taslak`,
      badgeTone:
        progress.starDrafts >= starQuestions.length ? 'success' : progress.starDrafts > 0 ? 'accent' : 'neutral',
    },
    {
      index: '05',
      to: '/aday/gun-provasi',
      title: `DM Günü Provası — ${DM_DAY_TOTAL_MINUTES} dk`,
      description:
        'Tanıtımdan kapanışa 11 adımlı canlı süre çizelgesi; her bölüm için geçiş rehberi, davranış hatırlatıcıları ve kaçınılması gereken tuzaklar.',
      badgeText:
        progress.completedDaySteps > 0 ? `${progress.completedDaySteps}/${dmDayStages.length} adım` : 'Başlamadın',
      badgeTone:
        progress.completedDaySteps >= dmDayStages.length
          ? 'success'
          : progress.completedDaySteps > 0
            ? 'accent'
            : 'neutral',
    },
  ];

  return (
    <div className="cand-page">
      <PageHeader
        title="Aday Hazırlık Merkezi"
        lead="Değerlendirici kalibrasyon içeriklerinden ayrı olarak yalnızca aday bakış açısıyla hazırlanacağın çalışma alanı. Tüm notların ve ilerlemen tarayıcında otomatik olarak saklanır."
      />

      <section className="cand-strip" aria-labelledby="cand-apps-heading">
        <div className="cand-strip__head">
          <div className="cand-strip__title-group">
            <h2 id="cand-apps-heading" className="cand-strip__title">
              Değerlendirme Merkezi 3 Ana Uygulaması
            </h2>
            <p className="cand-strip__subtitle tabular-nums">
              Tanıtım, aralar ve açıklamalarla birlikte toplam {DM_DAY_TOTAL_MINUTES} dk ({dmDayStages.length} adım)
            </p>
          </div>
          <LinkButton
            to="/aday/gun-provasi"
            variant="primary"
            size="sm"
            icon={<Clock size={15} aria-hidden="true" />}
          >
            {`${DM_DAY_TOTAL_MINUTES} dk Akışa Git`}
          </LinkButton>
        </div>

        <ul className="cand-strip__rows" aria-label="Üç ana değerlendirme merkezi uygulaması">
          {dmApplicationGuides.map((app) => (
            <li key={app.id} className="cand-strip__row">
              <div>
                <span className="cand-strip__app-name">{app.name}</span>
                <span className="cand-strip__app-sub">{app.commonName}</span>
              </div>
              <span className="cand-strip__timing tabular-nums">
                <Clock size={14} aria-hidden="true" />
                <span>{APP_TIMING_LABELS[app.id]}</span>
              </span>
              <Link to={app.practiceRoute} className="cand-strip__link">
                <span>Pratiğe geç</span>
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="cand-section" aria-labelledby="cand-modules-heading">
        <div className="cand-section__head">
          <h2 id="cand-modules-heading" className="cand-section__title">
            Hazırlık Modülleri (5 Modül)
          </h2>
          <p className="cand-section__lead">
            Yetkinlik modelini inceleyerek başla, ardından etkileşim, planlama ve mülakat provalarıyla tam gün akışına geç.
          </p>
        </div>

        <ul className="cand-module-list" aria-label="Aday hazırlık modülleri">
          {modules.map((mod) => (
            <li key={mod.to}>
              <Link to={mod.to} className="cand-module-row">
                <span className="cand-module-row__index" aria-hidden="true">
                  {mod.index}
                </span>
                <span className="cand-module-row__main">
                  <span className="cand-module-row__title">{mod.title}</span>
                  <span className="cand-module-row__desc">{mod.description}</span>
                </span>
                <span className="cand-module-row__badge tabular-nums">
                  <Badge tone={mod.badgeTone}>{mod.badgeText}</Badge>
                </span>
                <ChevronRight className="cand-module-row__chevron" size={20} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
