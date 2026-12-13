import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Clock } from 'lucide-react';
import { Badge, LinkButton, PageHeader, type BadgeTone } from '../../components/ui';
import {
  aviationCompetencies,
  aviationQuizQuestions,
  candidateRoleplays,
  consistencyItems,
  corpCompetencies,
  corpDimensions,
  crisisScenarios,
  DM_DAY_TOTAL_MINUTES,
  dmApplicationGuides,
  dmDayStages,
  sjtScenarios,
  starQuestions,
  stationInbasketScenario,
} from '../../data';
import { readStorage } from '../../lib/useLocalStorage';
import {
  useStorageTick,
  type CandidateCrisisRecord,
  type CandidateDayRecord,
  type CandidateDomainQuizRecord,
  type CandidateInbasketRecord,
  type CandidatePsychometricRecord,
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

    // 5) Çok adımlı kriz simülatörü (dm:aday-kriz:<id>)
    let crisisCompleted = 0;
    for (const c of crisisScenarios) {
      const rec =
        readStorage<CandidateCrisisRecord | null>(`dm:aday-kriz:${c.id}`, null) ??
        readStorage<CandidateCrisisRecord | null>(`aday-crisis:${c.id}`, null);
      if (rec?.completed) crisisCompleted += 1;
    }

    // 6) Psikometrik tutarlılık ve SJT (dm:aday-psiko)
    const psychoRec =
      readStorage<CandidatePsychometricRecord | null>('dm:aday-psiko', null) ??
      readStorage<CandidatePsychometricRecord | null>('dm:aday-psikometrik', null) ??
      readStorage<CandidatePsychometricRecord | null>('dm:aday-sjt', null);
    const sjtSubmitted = Boolean(psychoRec?.sjtSubmitted);
    const consistencySubmitted = Boolean(psychoRec?.consistencySubmitted);
    const sjtAnswered =
      psychoRec?.sjtAnswers && typeof psychoRec.sjtAnswers === 'object'
        ? sjtScenarios.filter((s) => {
            const ans = psychoRec.sjtAnswers?.[s.id];
            return Boolean(ans?.best || ans?.worst);
          }).length
        : 0;
    const consistencyAnswered =
      psychoRec?.consistencyAnswers && typeof psychoRec.consistencyAnswers === 'object'
        ? consistencyItems.filter(
            (item) => typeof psychoRec.consistencyAnswers?.[item.id] === 'number',
          ).length
        : 0;

    // 7) Havacılık ve istasyon alan bilgisi (dm:aday-alan)
    const domainRec =
      readStorage<CandidateDomainQuizRecord | null>('dm:aday-alan', null) ??
      readStorage<CandidateDomainQuizRecord | null>('dm:aday-alan-quiz', null) ??
      readStorage<CandidateDomainQuizRecord | null>('dm:aday-alan-bilgisi', null) ??
      readStorage<CandidateDomainQuizRecord | null>('dm:aday-domain', null);
    const validDomainIds = new Set(aviationQuizQuestions.map((q) => q.id));
    const domainChecked = Array.isArray(domainRec?.checkedIds)
      ? domainRec.checkedIds.filter((id) => validDomainIds.has(id)).length
      : 0;
    const domainAnswered =
      domainRec?.answers && typeof domainRec.answers === 'object'
        ? Object.keys(domainRec.answers).filter(
            (id) => validDomainIds.has(id) && typeof domainRec.answers?.[id] === 'number',
          ).length
        : 0;
    const domainCount = Math.max(domainChecked, domainAnswered);

    return {
      rpCompleted,
      totalInbasket,
      decidedInbasket,
      inbasketRevealed,
      starDrafts,
      completedDaySteps,
      crisisCompleted,
      sjtSubmitted,
      consistencySubmitted,
      sjtAnswered,
      consistencyAnswered,
      domainCount,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick]);

  const psychoBadge: { text: string; tone: BadgeTone } =
    progress.sjtSubmitted && progress.consistencySubmitted
      ? { text: 'SJT + Envanter tamam', tone: 'success' }
      : progress.sjtSubmitted
        ? { text: 'SJT tamam · Envanter bekliyor', tone: 'accent' }
        : progress.consistencySubmitted
          ? { text: 'Envanter tamam · SJT bekliyor', tone: 'accent' }
          : progress.sjtAnswered > 0 || progress.consistencyAnswered > 0
            ? {
                text: `${progress.sjtAnswered}/${sjtScenarios.length} SJT · ${progress.consistencyAnswered}/${consistencyItems.length} ifade`,
                tone: 'accent',
              }
            : { text: 'Başlamadın', tone: 'neutral' };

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
    {
      index: '06',
      to: '/aday/kriz-simulatoru',
      title: 'Çok Adımlı Kriz Simülatörü',
      description:
        `${crisisScenarios.length} havacılık ve istasyon kriz senaryosunda 4 aşamalı karar al, 4 kriz sütunu kapsamını gör ve AI koç geri bildirim paketi üret.`,
      badgeText: `${progress.crisisCompleted}/${crisisScenarios.length} tamamlandı`,
      badgeTone:
        progress.crisisCompleted >= crisisScenarios.length
          ? 'success'
          : progress.crisisCompleted > 0
            ? 'accent'
            : 'neutral',
    },
    {
      index: '07',
      to: '/aday/psikometrik-sjt',
      title: 'Psikometrik Tutarlılık ve SJT',
      description:
        `${sjtScenarios.length} Durumsal Yargı Testi (SJT) senaryosu ve ${consistencyItems.length} maddelik 6 boyutlu iç tutarlılık envanteri ile yanıt dengeni denetle.`,
      badgeText: psychoBadge.text,
      badgeTone: psychoBadge.tone,
    },
    {
      index: '08',
      to: '/aday/alan-bilgisi',
      title: 'Havacılık ve İstasyon Alan Bilgisi',
      description:
        `İstasyon süreç kartları, gecikme kodları ve ${aviationQuizQuestions.length} soruluk konu bazlı havacılık operasyon testiyle saha refleksini pekiştir.`,
      badgeText: `${progress.domainCount}/${aviationQuizQuestions.length} soru`,
      badgeTone:
        progress.domainCount >= aviationQuizQuestions.length
          ? 'success'
          : progress.domainCount > 0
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
            Hazırlık Modülleri (8 Modül)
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
