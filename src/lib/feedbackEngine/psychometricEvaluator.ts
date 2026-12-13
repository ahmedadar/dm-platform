import type {
  ConsistencyDimension,
  ConsistencyDimensionId,
  ConsistencyItem,
  SjtOption,
  SjtScenario,
} from '../../data/types';

export interface SjtEvaluation {
  totalScore: number;
  maxScore: number;
  pct: number;
  perQuestion: {
    id: string;
    title: string;
    competencyLabel: string;
    score: number;
    bestOk: boolean;
    worstOk: boolean;
  }[];
  byCompetency: { label: string; score: number; max: number }[];
}

export function evaluateSjt(
  scenarios: SjtScenario[],
  answers: Record<string, { best?: SjtOption['id']; worst?: SjtOption['id'] }>,
): SjtEvaluation {
  const maxScore = scenarios.length * 8;
  let totalScore = 0;

  const perQuestion: SjtEvaluation['perQuestion'] = [];
  const compMap = new Map<string, { label: string; score: number; max: number }>();

  for (const scenario of scenarios) {
    const ans = answers[scenario.id];
    const bestOpt = ans?.best
      ? scenario.options.find((opt) => opt.id === ans.best)
      : undefined;
    const isSameChoice = Boolean(ans?.best && ans?.worst && ans.best === ans.worst);
    const worstOpt =
      ans?.worst && !isSameChoice
        ? scenario.options.find((opt) => opt.id === ans.worst)
        : undefined;

    const maxEff = scenario.options.reduce((acc, o) => Math.max(acc, o.effectiveness), 0);
    const minEff = scenario.options.reduce((acc, o) => Math.min(acc, o.effectiveness), 5);

    const bestScore = bestOpt ? bestOpt.effectiveness : 0;
    const worstScore = worstOpt ? 5 - worstOpt.effectiveness : 0;
    const score = bestScore + worstScore;

    const bestOk = Boolean(bestOpt && bestOpt.effectiveness === maxEff);
    const worstOk = Boolean(worstOpt && worstOpt.effectiveness === minEff);

    totalScore += score;

    perQuestion.push({
      id: scenario.id,
      title: scenario.title,
      competencyLabel: scenario.competencyLabel,
      score,
      bestOk,
      worstOk,
    });

    const existing = compMap.get(scenario.competencyLabel);
    if (existing) {
      existing.score += score;
      existing.max += 8;
    } else {
      compMap.set(scenario.competencyLabel, {
        label: scenario.competencyLabel,
        score,
        max: 8,
      });
    }
  }

  const pct = maxScore > 0 ? Math.round((totalScore / maxScore) * 100) : 0;

  return {
    totalScore,
    maxScore,
    pct,
    perQuestion,
    byCompetency: Array.from(compMap.values()),
  };
}

export interface ConsistencyConflict {
  pairId: string;
  dimensionName: string;
  itemAText: string;
  scoreA: number;
  itemBText: string;
  scoreB: number;
  gap: number;
}

export interface ConsistencyEvaluation {
  dimensionScores: { id: ConsistencyDimensionId; name: string; average: number }[];
  conflicts: ConsistencyConflict[];
  consistencyPct: number;
  extremePct: number;
  neutralPct: number;
  avgSecondsPerItem: number | null;
  warnings: { tone: 'warn' | 'risk'; title: string; detail: string }[];
}

function isValidLikert(val: unknown): val is number {
  return typeof val === 'number' && Number.isFinite(val) && val >= 1 && val <= 5;
}

export function evaluateConsistencyInventory(
  dimensions: ConsistencyDimension[],
  items: ConsistencyItem[],
  answers: Record<string, number>,
  elapsedSeconds?: number,
): ConsistencyEvaluation {
  const dimNameById = new Map<ConsistencyDimensionId, string>();
  for (const dim of dimensions) {
    dimNameById.set(dim.id, dim.name);
  }

  // Boyut ortalamaları (ters kodlu maddeler 6 - puan olarak çevrilir)
  const dimensionScores: ConsistencyEvaluation['dimensionScores'] = dimensions.map((dim) => {
    const dimItems = items.filter((it) => it.dimensionId === dim.id);
    let sum = 0;
    let count = 0;
    for (const item of dimItems) {
      const raw = answers[item.id];
      if (isValidLikert(raw)) {
        const eff = item.reverse ? 6 - raw : raw;
        sum += eff;
        count += 1;
      }
    }
    return {
      id: dim.id,
      name: dim.name,
      average: count > 0 ? Number((sum / count).toFixed(2)) : 0,
    };
  });

  // Eşli maddelerde tutarlılık ve çelişki kontrolü
  const pairGroups = new Map<string, ConsistencyItem[]>();
  for (const item of items) {
    if (!item.pairId) continue;
    const list = pairGroups.get(item.pairId);
    if (list) {
      list.push(item);
    } else {
      pairGroups.set(item.pairId, [item]);
    }
  }

  const conflicts: ConsistencyConflict[] = [];
  let evaluatedPairs = 0;
  let pairConsistencySum = 0;

  for (const [pairId, pairItems] of pairGroups.entries()) {
    if (pairItems.length < 2) continue;

    // Düz maddeyi A, ters kodlu maddeyi B olarak hizala
    const normalItem = pairItems.find((i) => !i.reverse) ?? pairItems[0];
    const reverseItem =
      pairItems.find((i) => i.id !== normalItem.id && i.reverse) ??
      pairItems.find((i) => i.id !== normalItem.id)!;

    const scoreA = answers[normalItem.id];
    const scoreB = answers[reverseItem.id];

    if (!isValidLikert(scoreA) || !isValidLikert(scoreB)) continue;

    const alignedA = normalItem.reverse ? 6 - scoreA : scoreA;
    const alignedB = reverseItem.reverse ? 6 - scoreB : scoreB;
    const gap = Math.abs(alignedA - alignedB);

    evaluatedPairs += 1;
    pairConsistencySum += Math.max(0, 1 - gap / 4);

    if (gap >= 2) {
      conflicts.push({
        pairId,
        dimensionName: dimNameById.get(normalItem.dimensionId) ?? normalItem.dimensionId,
        itemAText: normalItem.text,
        scoreA,
        itemBText: reverseItem.text,
        scoreB,
        gap,
      });
    }
  }

  const consistencyPct =
    evaluatedPairs > 0 ? Math.round((pairConsistencySum / evaluatedPairs) * 100) : 0;

  // Yanıt stili göstergeleri (aşırı "5" = sosyal beğenirlik, aşırı "3" = merkezi eğilim)
  let answeredCount = 0;
  let countFive = 0;
  let countThree = 0;

  for (const item of items) {
    const raw = answers[item.id];
    if (!isValidLikert(raw)) continue;
    answeredCount += 1;
    if (raw === 5) countFive += 1;
    if (raw === 3) countThree += 1;
  }

  const extremePct = answeredCount > 0 ? Math.round((countFive / answeredCount) * 100) : 0;
  const neutralPct = answeredCount > 0 ? Math.round((countThree / answeredCount) * 100) : 0;

  const avgSecondsPerItem =
    typeof elapsedSeconds === 'number' &&
    Number.isFinite(elapsedSeconds) &&
    elapsedSeconds >= 0 &&
    answeredCount > 0
      ? Number((elapsedSeconds / answeredCount).toFixed(2))
      : null;

  const warnings: ConsistencyEvaluation['warnings'] = [];

  if (conflicts.length > 0) {
    warnings.push({
      tone: conflicts.length >= 2 ? 'risk' : 'warn',
      title: `Ters Kodlu Maddelerde Çelişki (${conflicts.length} çift)`,
      detail:
        'Aynı eğilimi ters ifadeyle ölçen madde çiftlerinde 2 puan ve üzeri sapma tespit edildi. "İdeal aday" gibi görünmeye çalışmak yerine gerçek çalışma stilinizi tutarlı yansıtın.',
    });
  }

  if (answeredCount > 0 && extremePct > 40) {
    warnings.push({
      tone: 'risk',
      title: `Sosyal Beğenirlik Riski (%${extremePct} "5" Yanıtı)`,
      detail:
        'Yanıtların %40\'ından fazlası "5" (Kesinlikle Katılıyorum). Gerçek kişilik envanterleri bu örüntüyü "aşırı olumlu izlenim yaratma" bayrağıyla işaretler.',
    });
  }

  if (answeredCount > 0 && neutralPct > 35) {
    warnings.push({
      tone: 'warn',
      title: `Merkezi Eğilim Uyarısı (%${neutralPct} "3" Yanıtı)`,
      detail:
        'Yanıtların %35\'inden fazlası kararsız/orta ("3"). Çok fazla nötr yanıt profil ayrışmasını zayıflatır ve kararlılık sinyalini düşürür.',
    });
  }

  if (avgSecondsPerItem !== null && avgSecondsPerItem < 1.8) {
    warnings.push({
      tone: 'risk',
      title: `Çok Hızlı Yanıtlama Riski (${avgSecondsPerItem} sn/madde)`,
      detail:
        'Madde başına ortalama süre 1.8 saniyenin altında. Psikometrik platformlar bu hızı okumadan/rastgele işaretleme olarak bayraklayabilir.',
    });
  } else if (avgSecondsPerItem !== null && avgSecondsPerItem > 15) {
    warnings.push({
      tone: 'warn',
      title: `Yavaş Tempo / Aşırı Düşünme Uyarısı (${avgSecondsPerItem} sn/madde)`,
      detail:
        'Madde başına ortalama süre 15 saniyenin üzerinde. Her maddeyi stratejik hesaplamak yerine ilk doğal çalışma tepkinizi vermeniz tutarlılığı artırır.',
    });
  }

  return {
    dimensionScores,
    conflicts,
    consistencyPct,
    extremePct,
    neutralPct,
    avgSecondsPerItem,
    warnings,
  };
}
