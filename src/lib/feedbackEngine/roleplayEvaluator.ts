import type { CandidateRpScenario, HiddenFactStatus } from '../../data/types';

export interface CandidateRpFeedback {
  totalScore: number;
  barsBand: '4–5' | '3' | '1–2';
  hiddenDiscoveryPct: number;
  outcomePct: number;
  trapAvoidancePct: number;
  missedFacts: { id: string; label: string; tip: string }[];
  authorityRisk: boolean;
  nextActions: string[];
}

const AUTHORITY_TRAP_RE =
  /(?:yetki\s*dışı|garanti|vaat|söz(?:ü|ler)?\s*ver|terfi|unvan|taviz|kırmızı\s*bayrak|adaleti\s*boz|yaptırım\s*söz|feshed|disiplin\s*ceza|prim(?:in|i)?\s*kesilme)/;

function toTrLower(text: string): string {
  return text.toLocaleLowerCase('tr-TR');
}

export function evaluateCandidateRp(
  scenario: CandidateRpScenario,
  hiddenStatuses: Record<string, HiddenFactStatus>,
  checkedOutcomes: number[],
  avoidedTraps: number[],
): CandidateRpFeedback {
  // 1. Gizli bilgi keşfi (%45 ağırlık: tam=1, kismen=0.5, acilmadi=0)
  const totalFacts = scenario.hiddenFacts.length;
  let factPoints = 0;
  const missedFacts: { id: string; label: string; tip: string }[] = [];
  const completelyMissedFacts: { id: string; label: string; tip: string }[] = [];

  for (const fact of scenario.hiddenFacts) {
    const status = hiddenStatuses[fact.id] ?? 'acilmadi';
    if (status === 'tam') {
      factPoints += 1;
    } else if (status === 'kismen') {
      factPoints += 0.5;
      missedFacts.push({
        id: fact.id,
        label: fact.label,
        tip: fact.unlockQuestionTip,
      });
    } else {
      const entry = {
        id: fact.id,
        label: fact.label,
        tip: fact.unlockQuestionTip,
      };
      missedFacts.push(entry);
      completelyMissedFacts.push(entry);
    }
  }

  const hiddenDiscoveryPct =
    totalFacts > 0 ? Math.round((factPoints / totalFacts) * 100) : 100;

  // 2. İyi sonuçlar (%35 ağırlık)
  const validOutcomes = new Set(
    checkedOutcomes.filter((idx) => Number.isInteger(idx) && idx >= 0 && idx < scenario.goodOutcomes.length),
  );
  const outcomePct =
    scenario.goodOutcomes.length > 0
      ? Math.round((validOutcomes.size / scenario.goodOutcomes.length) * 100)
      : 100;

  // 3. Tuzaklardan kaçınma (%20 ağırlık)
  const validAvoidedTraps = new Set(
    avoidedTraps.filter((idx) => Number.isInteger(idx) && idx >= 0 && idx < scenario.traps.length),
  );
  const trapAvoidancePct =
    scenario.traps.length > 0
      ? Math.round((validAvoidedTraps.size / scenario.traps.length) * 100)
      : 100;

  // Yetki / fazla söz tuzağı kontrolü
  let authorityRisk = false;
  const triggeredTraps: string[] = [];
  scenario.traps.forEach((trapText, idx) => {
    if (!validAvoidedTraps.has(idx)) {
      triggeredTraps.push(trapText);
      if (AUTHORITY_TRAP_RE.test(toTrLower(trapText))) {
        authorityRisk = true;
      }
    }
  });

  const totalScore = Math.round(
    hiddenDiscoveryPct * 0.45 + outcomePct * 0.35 + trapAvoidancePct * 0.2,
  );

  let barsBand: '4–5' | '3' | '1–2';
  if (totalScore >= 75 && !authorityRisk) {
    barsBand = '4–5';
  } else if (totalScore >= 50) {
    barsBand = '3';
  } else {
    barsBand = '1–2';
  }

  // En kritik 3 sonraki deneme aksiyonu
  const nextActions: string[] = [];

  if (authorityRisk) {
    const firstLimit = scenario.authorityLimits[0];
    nextActions.push(
      firstLimit
        ? `Yetki/söz sınırını koru: "${firstLimit}" kuralını ihlal eden garanti veya taviz cümlelerinden kaçın.`
        : 'Yetki sınırını aşan garanti, terfi veya kural tavizi sözleri vermeden süreç ve takip tarihi öner.',
    );
  }

  const prioritizedMissed = [
    ...completelyMissedFacts,
    ...missedFacts.filter((m) => !completelyMissedFacts.some((c) => c.id === m.id)),
  ];

  for (const mf of prioritizedMissed) {
    if (nextActions.length >= 3) break;
    nextActions.push(
      `Gizli bilgiyi aç (${mf.id} — ${mf.label}): "${mf.tip}" gibi açık uçlu bir soru ekle.`,
    );
  }

  if (nextActions.length < 3) {
    const firstMissingOutcome = scenario.goodOutcomes.find((_, idx) => !validOutcomes.has(idx));
    if (firstMissingOutcome) {
      nextActions.push(`Kapanışta somut taahhüt al: ${firstMissingOutcome}`);
    }
  }

  if (nextActions.length < 3) {
    const nonAuthTrap = triggeredTraps.find((t) => !AUTHORITY_TRAP_RE.test(toTrLower(t)));
    if (nonAuthTrap) {
      nextActions.push(`Bu tuzağa düşmekten kaçın: ${nonAuthTrap}`);
    }
  }

  const stretchActions = [
    'Görüşmenin ilk 3 dakikasında empatik dinleme ile savunmayı düşürüp ardından ortak aksiyon ve takip tarihini netleştir.',
    'Kapanışta "Kim, neyi, ne zamana kadar yapacak?" özetini çalışanın kendi cümleleriyle teyit ettir.',
    'Süre baskısı altında tonunu sabit tutup gözlemlenebilir davranış + destek dengesini koru.',
  ];
  for (const s of stretchActions) {
    if (nextActions.length >= 3) break;
    if (!nextActions.includes(s)) {
      nextActions.push(s);
    }
  }

  return {
    totalScore,
    barsBand,
    hiddenDiscoveryPct,
    outcomePct,
    trapAvoidancePct,
    missedFacts,
    authorityRisk,
    nextActions: nextActions.slice(0, 3),
  };
}
