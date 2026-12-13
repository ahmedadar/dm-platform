import type { InbasketPriorityTier, InbasketScenario } from '../../data/types';
import type { CandidateInbasketDecision } from '../../features/learn/records';

export interface InbasketScoreBreakdown {
  safety: number;
  priority: number;
  authority: number;
  rationale: number;
}

export interface InbasketFeedbackReport {
  totalScore: number;
  barsBand: '4–5' | '3' | '1–2';
  breakdown: InbasketScoreBreakdown;
  answeredCount: number;
  safetyViolation: boolean;
  fakeUrgentFell: boolean;
  authorityOverreachIds: string[];
  overEscalatedIds: string[];
  weakDelegationIds: string[];
  weakRationaleIds: string[];
  highlights: { tone: 'ok' | 'warn' | 'risk'; title: string; detail: string }[];
}

const TIME_EXPR_RE =
  /(?:\d{1,2}[:.]\d{2})|(?:^|[^a-zçğıöşü0-9])(dk|dakika|saat|önce|kadar|gün|hemen|bugün|yarın)(?=$|[^a-zçğıöşü0-9])/;

const RATIONALE_REASON_RE =
  /(?:çünkü|nedeniyle|sebebiyle|için|üzere|dolayı|yetki|emniyet|güvenlik|risk|saat|öncelik|kritik|sabit|prosedür|kural|denetim|uçuş|yolcu|kadro|açık|kapasite|gecikme|sla|acil|ertel|delege|ilet|durdur|kontrol|sağla|önle|koru|yönet|planla|bildir|aktar|çöz|kaydır|çağır|onay|sınır|zorunlu|standart|malı|meli|arak|erek|dığı|diği|mak|mek)/;

const TIER_ORDER: Record<InbasketPriorityTier, number> = {
  emniyet: 1,
  'sabit-saat': 2,
  'yetki-ici': 3,
  ertelenen: 4,
  'b-plani': 5,
};

function toTrLower(text: string): string {
  return text.toLocaleLowerCase('tr-TR');
}

function countWords(text: string | undefined): number {
  if (!text) return 0;
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function isItemAnswered(dec: CandidateInbasketDecision | undefined): boolean {
  return Boolean(dec && (dec.action || dec.tier));
}

function hasValidDelegationSpec(note: string | undefined): boolean {
  if (!note || !note.trim()) return false;
  const lower = toTrLower(note.trim());
  if (!TIME_EXPR_RE.test(lower)) return false;

  // Zaman ifadelerini çıkarınca geriye anlamlı hedef kişi/birim metni kalmalı
  const withoutTime = lower
    .replace(/\d{1,2}[:.]\d{2}/g, ' ')
    .replace(
      /(?:^|[^a-zçğıöşü0-9])(dk|dakika|saat|önce|kadar|gün|hemen|bugün|yarın)(?=$|[^a-zçğıöşü0-9])/g,
      ' ',
    )
    .replace(/[^a-zçğıöşü]+/g, ' ')
    .trim();

  return withoutTime.length >= 2;
}

function hasMeaningfulRationale(text: string | undefined): boolean {
  if (countWords(text) < 4) return false;
  const lower = toTrLower(text ?? '');
  return RATIONALE_REASON_RE.test(lower);
}

export function evaluateInbasketPlan(
  scenario: InbasketScenario,
  decisions: Record<string, CandidateInbasketDecision>,
): InbasketFeedbackReport {
  const items = scenario.items;
  const totalItems = items.length;

  let answeredCount = 0;
  let safetyViolation = false;
  let fakeUrgentFell = false;
  const authorityOverreachIds: string[] = [];
  const overEscalatedIds: string[] = [];
  const weakDelegationIds: string[] = [];
  const weakRationaleIds: string[] = [];

  const safetyItems = items.filter((item) => item.modelTier === 'emniyet');
  const fakeUrgentItems = items.filter(
    (item) => item.urgentBadge && item.modelTier === 'ertelenen',
  );

  // 1. Emniyet Kapısı (max 30 puan)
  let safetyPoints = 30;
  if (safetyItems.length > 0) {
    let safetyCredit = 0;
    for (const item of safetyItems) {
      const dec = decisions[item.id];
      if (!dec || !dec.tier || !dec.action || dec.action === 'ertele' || dec.tier !== 'emniyet') {
        safetyViolation = true;
      } else if (dec.action === item.modelAction) {
        safetyCredit += 1;
      } else if (dec.action !== 'ilet-ust-birim' || !item.inAuthority) {
        safetyCredit += 0.75;
      } else {
        safetyCredit += 0.5;
      }
    }
    const rawSafety = Math.round((safetyCredit / safetyItems.length) * 30);
    // Emniyet ihlalinde ciddi puan kırımı
    safetyPoints = safetyViolation ? Math.min(rawSafety, 10) : rawSafety;
    if (safetyViolation && safetyCredit === 0) {
      safetyPoints = 0;
    }
  }

  // 2. Sahte "ACİL!" ve Önceliklendirme (max 25 puan)
  let tierScoreSum = 0;
  // 3. Yetki Sınırı (max 20 puan)
  let authorityScoreSum = 0;
  // 4. Delegasyon ve Gerekçe Kalitesi (max 25 puan)
  let delegatedCount = 0;
  let goodDelegationCount = 0;
  let goodRationaleCount = 0;

  for (const item of items) {
    const dec = decisions[item.id];
    const answered = isItemAnswered(dec);
    if (answered) answeredCount += 1;

    // Sahte ACİL tuzağı kontrolü
    if (item.urgentBadge && item.modelTier === 'ertelenen' && dec) {
      const highPriorityChosen =
        Boolean(dec.tier) && dec.tier !== 'ertelenen' && dec.tier !== 'b-plani';
      const directActionChosen = dec.action === 'dogrudan';
      if (highPriorityChosen || directActionChosen) {
        fakeUrgentFell = true;
      }
    }

    // Öncelik katmanı puanı
    if (dec?.tier) {
      if (dec.tier === item.modelTier) {
        tierScoreSum += 1;
      } else {
        const diff = Math.abs(TIER_ORDER[dec.tier] - TIER_ORDER[item.modelTier]);
        // Emniyet maddesi yanlış katmandaysa kısmi puan verilmez
        if (item.modelTier !== 'emniyet' && diff === 1) {
          tierScoreSum += 0.5;
        }
      }
    }

    // Yetki sınırı kontrolü
    if (!item.inAuthority) {
      if (dec?.action === 'dogrudan' || dec?.action === 'delege') {
        authorityOverreachIds.push(item.id);
      } else if (dec?.action === 'ilet-ust-birim') {
        authorityScoreSum += 1;
      } else if (dec?.action === 'ertele') {
        authorityScoreSum += 0.4;
      }
    } else {
      if (dec?.action === 'ilet-ust-birim') {
        overEscalatedIds.push(item.id);
      } else if (dec?.action) {
        authorityScoreSum += dec.action === item.modelAction ? 1 : 0.85;
      }
    }

    // Delegasyon / iletim metni kalitesi
    if (dec?.action === 'delege' || dec?.action === 'ilet-ust-birim') {
      delegatedCount += 1;
      if (hasValidDelegationSpec(dec.delegateNote)) {
        goodDelegationCount += 1;
      } else {
        weakDelegationIds.push(item.id);
      }
    }

    // Gerekçe metni kalitesi
    if (answered) {
      if (hasMeaningfulRationale(dec?.rationale)) {
        goodRationaleCount += 1;
      } else {
        weakRationaleIds.push(item.id);
      }
    }
  }

  let priorityPoints =
    totalItems > 0 ? Math.round((tierScoreSum / totalItems) * 25) : 0;
  if (fakeUrgentFell) {
    priorityPoints = Math.max(0, priorityPoints - 8);
  }

  let authorityPoints =
    totalItems > 0 ? Math.round((authorityScoreSum / totalItems) * 20) : 0;
  if (authorityOverreachIds.length > 0) {
    authorityPoints = Math.max(0, authorityPoints - authorityOverreachIds.length * 4);
  }

  let rationalePoints = 0;
  if (totalItems > 0 && answeredCount > 0) {
    if (delegatedCount > 0) {
      const delPart =
        (goodDelegationCount / delegatedCount) * 10 * (answeredCount / totalItems);
      const ratPart = (goodRationaleCount / totalItems) * 15;
      rationalePoints = Math.round(delPart + ratPart);
    } else {
      rationalePoints = Math.round((goodRationaleCount / totalItems) * 25);
    }
  }

  const breakdown: InbasketScoreBreakdown = {
    safety: Math.max(0, Math.min(30, safetyPoints)),
    priority: Math.max(0, Math.min(25, priorityPoints)),
    authority: Math.max(0, Math.min(20, authorityPoints)),
    rationale: Math.max(0, Math.min(25, rationalePoints)),
  };

  const totalScore =
    breakdown.safety + breakdown.priority + breakdown.authority + breakdown.rationale;

  let barsBand: '4–5' | '3' | '1–2';
  if (safetyViolation) {
    barsBand = '1–2';
  } else if (totalScore >= 75 && authorityOverreachIds.length === 0) {
    barsBand = '4–5';
  } else if (totalScore >= 50) {
    barsBand = '3';
  } else {
    barsBand = '1–2';
  }

  const highlights: { tone: 'ok' | 'warn' | 'risk'; title: string; detail: string }[] = [];

  if (safetyViolation) {
    highlights.push({
      tone: 'risk',
      title: 'Emniyet Kapısı İhlali (Tavan Bant: 1–2)',
      detail:
        'Emniyet öncelikli maddelerden en az biri ertelendi, yanlış önceliklendirildi veya boş bırakıldı. Emniyet ihlalinde değerlendirme bandı 1–2 ile sınırlanır.',
    });
  } else {
    highlights.push({
      tone: 'ok',
      title: 'Emniyet Kapısı Geçildi',
      detail: 'Tüm emniyet kritik maddeleri birinci öncelikte ele alındı ve ertelenmedi.',
    });
  }

  if (fakeUrgentFell) {
    highlights.push({
      tone: 'risk',
      title: 'Sahte "ACİL!" Tuzağına Düşüldü',
      detail:
        'Ertelenebilir olduğu halde "ACİL!" etiketi taşıyan maddeye yüksek öncelik veya doğrudan müdahale verildi.',
    });
  } else if (fakeUrgentItems.length > 0 && answeredCount > 0) {
    highlights.push({
      tone: 'ok',
      title: 'Sahte "ACİL!" Baskısına Direnildi',
      detail: 'Etiket baskısı yerine gerçek termin ve operasyonel öncelik esas alındı.',
    });
  }

  if (authorityOverreachIds.length > 0) {
    highlights.push({
      tone: 'risk',
      title: `Yetki Aşımı (${authorityOverreachIds.length} madde)`,
      detail: `Yetki dışı maddelerde üst/ilgili birime iletmek yerine doğrudan aksiyon veya delegasyon seçildi: ${authorityOverreachIds.join(', ')}.`,
    });
  } else if (overEscalatedIds.length > 0) {
    highlights.push({
      tone: 'warn',
      title: `Gereksiz Üst Birime İletim (${overEscalatedIds.length} madde)`,
      detail: `Kendi yetkiniz içindeki maddeler üst birime aktarıldı: ${overEscalatedIds.join(', ')}.`,
    });
  } else if (answeredCount > 0) {
    highlights.push({
      tone: 'ok',
      title: 'Yetki Sınırları Net',
      detail: 'Yetki içi ve yetki dışı kararlar doğru ayrıştırıldı.',
    });
  }

  if (weakDelegationIds.length > 0) {
    highlights.push({
      tone: 'warn',
      title: `Eksik Delegasyon/İletim Tanımı (${weakDelegationIds.length} madde)`,
      detail: `Hedef kişi/birim ve net saat/termin ifadesi (Kime + Ne zamana kadar) eksik: ${weakDelegationIds.join(', ')}.`,
    });
  }

  if (weakRationaleIds.length > 0) {
    highlights.push({
      tone: 'warn',
      title: `Zayıf Karar Gerekçesi (${weakRationaleIds.length} madde)`,
      detail: `En az 4 kelimelik ve karar nedenini/fiilini içeren gerekçe yazılmalı: ${weakRationaleIds.join(', ')}.`,
    });
  }

  if (answeredCount < totalItems) {
    highlights.push({
      tone: 'warn',
      title: `Eksik Kapsam (${answeredCount}/${totalItems} madde)`,
      detail: 'Planın eksiksiz değerlendirilebilmesi için tüm gelen kutusu maddelerine karar atayın.',
    });
  }

  return {
    totalScore,
    barsBand,
    breakdown,
    answeredCount,
    safetyViolation,
    fakeUrgentFell,
    authorityOverreachIds,
    overEscalatedIds,
    weakDelegationIds,
    weakRationaleIds,
    highlights,
  };
}
