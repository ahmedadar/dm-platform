import type { CrisisScenario } from '../../data/types';

export interface CrisisPillarCoverage {
  id: 'emniyet' | 'yolcu' | 'koordinasyon' | 'kayit';
  label: string;
  covered: boolean;
  matchedKeywords: string[];
}

export interface CrisisFeedbackReport {
  decisionScore: number;
  maxDecisionScore: number;
  /** Kapsanan kriz sütunu sayısı (0..4) */
  pillarScore: number;
  totalPct: number;
  barsBand: '4–5' | '3' | '1–2';
  pillars: CrisisPillarCoverage[];
  stepSummaries: {
    stepNo: number;
    timeLabel: string;
    quality: number;
    optionText: string;
    consequence: string;
  }[];
  advice: string[];
}

interface PillarDef {
  id: CrisisPillarCoverage['id'];
  label: string;
  keywords: string[];
  adviceHint: string;
}

const CRISIS_PILLARS: PillarDef[] = [
  {
    id: 'emniyet',
    label: 'Emniyet / Güvenlik',
    keywords: [
      'emniyet',
      'güvenlik',
      'safety',
      'security',
      'isg',
      'fod',
      'durdur',
      'tahliye',
      'risk',
      'tehlike',
      'ihlal',
      'kaza',
      'hasar',
      'güvenli',
      'koruma',
      'acil durum',
    ],
    adviceHint:
      'Gerekçelerinizde emniyet/güvenlik kırmızı çizgisini (operasyonu durdurma, risk izolasyonu, İSG/safety önceliği) açıkça belirtin.',
  },
  {
    id: 'yolcu',
    label: 'Yolcu / İnsan Bakımı',
    keywords: [
      'yolcu',
      'misafir',
      'müşteri',
      'anons',
      'bilgilendir',
      'voucher',
      'kupon',
      'yemek',
      'otel',
      'konaklama',
      'transfer',
      'prm',
      'yaşlı',
      'çocuk',
      'bebek',
      'bagaj',
      'transit',
      'bağlantı',
      'empati',
      'ikram',
      'şikayet',
      'şikâyet',
      'rebooking',
    ],
    adviceHint:
      'Yolcu/insan bakımı boyutunu (proaktif anons, PRM/hassas yolcu önceliği, voucher/konaklama, bağlantı yönetimi) gerekçenize ekleyin.',
  },
  {
    id: 'koordinasyon',
    label: 'AOC / Paydaş Koordinasyonu',
    keywords: [
      'aoc',
      'occ',
      'merkez',
      'paydaş',
      'taşeron',
      'gha',
      'yer hizmet',
      'kaptan',
      'kokpit',
      'kabin',
      'otorite',
      'havalimanı',
      'koordinasyon',
      'brifing',
      'ekip',
      'vardiya',
      'slot',
      'bölge',
      'delege',
      'bilgi akışı',
    ],
    adviceHint:
      'AOC/OCC, taşeron (GHA), ekip ve havalimanı otoritesiyle eşgüdüm ve görev dağılımını gerekçenizde somutlaştırın.',
  },
  {
    id: 'kayit',
    label: 'Kayıt / Süreç Disiplini',
    keywords: [
      'kayıt',
      'rapor',
      'tutanak',
      'log',
      'delay',
      'gecikme kodu',
      'iata',
      'sla',
      'yazılı',
      'belge',
      'kanıt',
      'takip',
      'devir',
      'kök neden',
      'sms',
      'bildirim',
      'doküman',
      'izlenebilir',
      'prosedür',
      'kalıcı',
    ],
    adviceHint:
      'Kriz sonrası kayıt/süreç disiplinini (delay kodu, yazılı SLA/olay raporu, zaman damgalı log, devir ve kök neden) gerekçenize yazın.',
  },
];

function toTrLower(text: string): string {
  return text.toLocaleLowerCase('tr-TR');
}

export function evaluateCrisisRun(
  scenario: CrisisScenario,
  selectedOptionIds: Record<number, string>,
  rationales: Record<number, string>,
): CrisisFeedbackReport {
  const maxDecisionScore = scenario.steps.length * 4;
  let decisionScore = 0;
  let hasCriticalMistake = false;

  const stepSummaries: CrisisFeedbackReport['stepSummaries'] = [];

  for (const step of scenario.steps) {
    const selectedId = selectedOptionIds[step.stepNo];
    const opt = selectedId ? step.options.find((o) => o.id === selectedId) : undefined;
    const quality = opt ? opt.quality : 0;
    decisionScore += quality;
    if (quality === 1) {
      hasCriticalMistake = true;
    }

    stepSummaries.push({
      stepNo: step.stepNo,
      timeLabel: step.timeLabel,
      quality,
      optionText: opt ? opt.text : 'Seçim yapılmadı',
      consequence: opt ? opt.consequence : 'Bu adım için henüz karar işaretlenmedi.',
    });
  }

  const combinedRationale = toTrLower(
    scenario.steps.map((s) => rationales[s.stepNo] ?? '').join(' '),
  );

  const pillars: CrisisPillarCoverage[] = CRISIS_PILLARS.map((def) => {
    const matchedKeywords = def.keywords.filter((kw) => combinedRationale.includes(kw));
    return {
      id: def.id,
      label: def.label,
      covered: matchedKeywords.length > 0,
      matchedKeywords,
    };
  });

  const pillarScore = pillars.filter((p) => p.covered).length;
  const maxTotal = maxDecisionScore + pillars.length;
  const totalPct =
    maxTotal > 0 ? Math.round(((decisionScore + pillarScore) / maxTotal) * 100) : 0;

  let barsBand: '4–5' | '3' | '1–2';
  if (totalPct >= 75 && !hasCriticalMistake && pillarScore >= 3) {
    barsBand = '4–5';
  } else if (totalPct >= 50) {
    barsBand = '3';
  } else {
    barsBand = '1–2';
  }

  const advice: string[] = [];

  for (const s of stepSummaries) {
    if (s.quality === 0) {
      advice.push(
        `Adım ${s.stepNo} (${s.timeLabel}) boş bırakıldı; tüm kriz aşamalarında zamanlı karar üretin.`,
      );
    } else if (s.quality <= 2) {
      advice.push(
        `Adım ${s.stepNo} (${s.timeLabel}) karar kalitesi düşük (${s.quality}/4); önce emniyet ve paydaş etkisini kontrol eden seçeneği değerlendirin.`,
      );
    }
  }

  for (const p of pillars) {
    if (!p.covered) {
      const def = CRISIS_PILLARS.find((d) => d.id === p.id);
      if (def) advice.push(def.adviceHint);
    }
  }

  if (combinedRationale.trim().length < 20) {
    advice.push(
      'Karar gerekçeleriniz çok kısa; değerlendirici yalnızca seçimi değil, kararın arkasındaki öncelik mantığını da puanlar.',
    );
  }

  if (advice.length === 0) {
    advice.push(
      'Güçlü kriz yönetimi: Sözlü sunumda kararlarınızı "Emniyet → Yolcu Bakımı → AOC/Paydaş Koordinasyonu → Kayıt/Süreç" sırasıyla 60 saniyede özetleyin.',
    );
  }

  return {
    decisionScore,
    maxDecisionScore,
    pillarScore,
    totalPct,
    barsBand,
    pillars,
    stepSummaries,
    advice,
  };
}
