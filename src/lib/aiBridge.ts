import type {
  CandidateRpScenario,
  CrisisScenario,
  InbasketActionType,
  InbasketPriorityTier,
  InbasketScenario,
  StarQuestion,
} from '../data/types';
import type {
  CandidateInbasketDecision,
  CandidateRpRecord,
} from '../features/learn/records';
import type {
  CandidateRpFeedback,
  CrisisFeedbackReport,
  InbasketFeedbackReport,
  StarAnalysisResult,
  StarDraftInput,
} from './feedbackEngine';

export type AiFeedbackLang = 'tr' | 'en';

const OUTPUT_SCHEMA_TR = `## Kesin Çıktı Şeması (Bu Başlıklara Birebir Uy)
1. **BARS 1–5 Tahmini:** Tek bir net puan (1–5) ve 2 cümlelik davranışsal gerekçe.
2. **Kanıt Alıntıları:** Adayın metninden birebir alınmış en az 2 kısa alıntı (olumlu veya riskli davranışa kanıt olarak).
3. **2 Güçlü Davranış:** Gözlemlenebilir, somut ve rubriğe bağlı 2 güçlü yön.
4. **3 Somut İyileştirme + Yeniden Yazılmış Cümle:** Her biri için "Zayıf nokta → Adayın kullanabileceği yeniden yazılmış örnek cümle" formatında 3 aksiyon.
5. **2 Zorlayıcı Takip Sorusu:** Gerçek değerlendirici tarzında, adayın kör noktasını test eden 2 sıkıştırma sorusu.`;

const OUTPUT_SCHEMA_EN = `## Strict Output Schema (Follow These Exact Sections)
1. **BARS 1–5 Estimate:** A single clear rating (1–5) with a 2-sentence behavioral justification.
2. **Direct Evidence Quotes:** At least 2 verbatim short quotes from the candidate's response anchoring your judgment.
3. **2 Observed Behavioral Strengths:** Concrete, rubric-anchored strengths observed directly in the response.
4. **3 Concrete Improvements + Rewritten Phrasing:** 3 behavior-level fixes, each in "Gap → Ready-to-use rewritten sentence" format.
5. **2 Challenging Follow-Up Questions:** 2 realistic assessor probing questions targeting the candidate's blind spots.`;

const ACTION_LABELS_TR: Record<InbasketActionType, string> = {
  dogrudan: 'Doğrudan uygula',
  delege: 'Delege et (ekip içi)',
  'ilet-ust-birim': 'Yetki dışı — Üst/ilgili birime ilet',
  ertele: 'Tarih vererek ertele',
};

const ACTION_LABELS_EN: Record<InbasketActionType, string> = {
  dogrudan: 'Execute directly',
  delege: 'Delegate (within team)',
  'ilet-ust-birim': 'Out of authority — Escalate/route',
  ertele: 'Defer with date',
};

const TIER_LABELS_TR: Record<InbasketPriorityTier, string> = {
  emniyet: '1. Emniyet',
  'sabit-saat': '2. Sabit saatli',
  'yetki-ici': '3. Yetki içi kritik',
  ertelenen: '4. Tarihli ertelenen',
  'b-plani': '5. B planı / Gün sonu',
};

const TIER_LABELS_EN: Record<InbasketPriorityTier, string> = {
  emniyet: '1. Safety first',
  'sabit-saat': '2. Fixed-time',
  'yetki-ici': '3. In-authority critical',
  ertelenen: '4. Deferred with date',
  'b-plani': '5. Plan B / End of day',
};

export function buildStarFeedbackPackage(
  question: StarQuestion,
  draft: StarDraftInput,
  analysis: StarAnalysisResult,
  lang: AiFeedbackLang = 'tr',
): string {
  const emptyText = lang === 'tr' ? '(Boş bırakıldı)' : '(Left blank)';
  const diagLines = analysis.diagnostics
    .map((d) => `- [${d.status.toUpperCase()}] ${d.label}: ${d.detail}`)
    .join('\n');
  const probeLines = analysis.targetedProbes.map((p, i) => `${i + 1}. ${p}`).join('\n');

  if (lang === 'en') {
    return [
      '# Assessment Center — STAR Interview Evaluation Package',
      '',
      '## Role & Rubric',
      'Act as a senior Assessment Center (AC) Assessor evaluating a Behavioral Event Interview (STAR) response using a BARS 1–5 scale.',
      `- **Competency:** ${question.competencyName} (${question.dimensionLabel})`,
      `- **Question:** ${question.questionEn || question.question}`,
      `- **Assessment Focus:** ${question.whyAsked}`,
      `- **Common Weak Trap:** ${question.weakTrap}`,
      '- **Scoring Rules:** Credit only individual ("I") actions, concrete operational steps, measurable outcomes, 90–135s pacing, and clear competency alignment. Do not invent facts absent from the candidate draft.',
      '',
      "## Candidate's Actual Response",
      `- **Selected Competency Tag:** ${draft.competency?.trim() || emptyText}`,
      `- **Situation (S):** ${draft.situation.trim() || emptyText}`,
      `- **Task (T):** ${draft.task.trim() || emptyText}`,
      `- **Action (A):** ${draft.action.trim() || emptyText}`,
      `- **Result (R):** ${draft.result.trim() || emptyText}`,
      '',
      '## Layer 1 Local Pre-Diagnostic',
      `- **Local Score / BARS Band:** ${analysis.score}/100 (Band ${analysis.barsBand})`,
      `- **Length & Pacing:** ${analysis.wordCount} words (~${analysis.estSeconds}s)`,
      `- **Ownership Signals in Action:** I=${analysis.iCount} vs We=${analysis.weCount}`,
      `- **Quantitative Result Detected:** ${analysis.hasQuantResult ? 'Yes' : 'No'}`,
      '### Diagnostics',
      diagLines,
      '### Suggested Probing Angles',
      probeLines,
      '',
      OUTPUT_SCHEMA_EN,
    ].join('\n');
  }

  return [
    '# Değerlendirme Merkezi — STAR Mülakat Değerlendirme Paketi',
    '',
    '## Rol & Rubrik',
    'Kıdemli bir Değerlendirme Merkezi (DM) Değerlendiricisi rolünü üstlen ve aşağıdaki STAR (Davranışsal Olay Mülakatı) yanıtını BARS 1–5 ölçeğine göre objektif biçimde değerlendir.',
    `- **Hedef Yetkinlik:** ${question.competencyName} (${question.dimensionLabel})`,
    `- **Mülakat Sorusu:** ${question.question}`,
    `- **Neden Sorulur:** ${question.whyAsked}`,
    `- **Zayıf Cevap Tuzağı:** ${question.weakTrap}`,
    '- **Değerlendirme Kuralları:** Yalnızca adayın kendi ("Ben") davranışlarına, somut adımlara, ölçülebilir sonuçlara, 90–135 sn süresine ve yetkinlik bağlantısına puan ver. Adayın yazmadığı kanıtları varsayma.',
    '',
    '## Adayın Gerçek Yanıtı',
    `- **Seçilen Yetkinlik Etiketi:** ${draft.competency?.trim() || emptyText}`,
    `- **Durum (S):** ${draft.situation.trim() || emptyText}`,
    `- **Görev (T):** ${draft.task.trim() || emptyText}`,
    `- **Eylem (A):** ${draft.action.trim() || emptyText}`,
    `- **Sonuç (R):** ${draft.result.trim() || emptyText}`,
    '',
    '## Katman 1 Yerel Ön Tanısı',
    `- **Yerel Puan / BARS Bandı:** ${analysis.score}/100 (Bant ${analysis.barsBand})`,
    `- **Uzunluk & Konuşma Süresi:** ${analysis.wordCount} kelime (~${analysis.estSeconds} sn)`,
    `- **Eylemde Sahiplenme Sinyali:** "Ben"=${analysis.iCount} / "Biz"=${analysis.weCount}`,
    `- **Sonuçta Sayısal Kanıt:** ${analysis.hasQuantResult ? 'Var' : 'Yok'}`,
    '### Ön Tanı Bulguları',
    diagLines,
    '### Hedefli Sıkıştırma Açıları',
    probeLines,
    '',
    OUTPUT_SCHEMA_TR,
  ].join('\n');
}

export function buildInbasketFeedbackPackage(
  scenario: InbasketScenario,
  decisions: Record<string, CandidateInbasketDecision>,
  report: InbasketFeedbackReport,
  lang: AiFeedbackLang = 'tr',
): string {
  const actionLabels = lang === 'tr' ? ACTION_LABELS_TR : ACTION_LABELS_EN;
  const tierLabels = lang === 'tr' ? TIER_LABELS_TR : TIER_LABELS_EN;
  const noneLabel = lang === 'tr' ? 'Yok' : 'None';

  const decisionRows = scenario.items
    .map((item) => {
      const dec = decisions[item.id];
      const tierStr = dec?.tier ? tierLabels[dec.tier] : lang === 'tr' ? '(Seçilmedi)' : '(Not set)';
      const actStr = dec?.action
        ? actionLabels[dec.action]
        : lang === 'tr'
          ? '(Seçilmedi)'
          : '(Not set)';
      const delStr = dec?.delegateNote?.trim() || '-';
      const ratStr = dec?.rationale?.trim() || '-';
      return `- **${item.code}** (${item.subject} | ${item.urgentBadge ? 'ACİL!' : 'Normal'} | Yetki: ${item.inAuthority ? 'İçi' : 'Dışı'}): Tier=${tierStr} | Action=${actStr} | Delegate/Target=${delStr} | Rationale=${ratStr}`;
    })
    .join('\n');

  const highlightLines = report.highlights
    .map((h) => `- [${h.tone.toUpperCase()}] ${h.title}: ${h.detail}`)
    .join('\n');

  const authorityLines = scenario.authorityBoundaries.map((b) => `- ${b}`).join('\n');

  if (lang === 'en') {
    return [
      '# Assessment Center — In-Basket / Operations Planning Evaluation Package',
      '',
      '## Role & Rubric',
      'Act as a senior Assessment Center Assessor scoring an In-Basket / Shift Operations Planning exercise on a BARS 1–5 scale.',
      `- **Scenario:** ${scenario.title} (Current time: ${scenario.currentTime})`,
      `- **Role Brief:** ${scenario.roleBrief}`,
      '- **Scoring Weights:** Safety Gate (30), Priority & Fake-Urgent Resistance (25), Authority Boundaries (20), Delegation Precision & Rationale Quality (25). Any safety violation caps the rating at Band 1–2.',
      '### Authority Boundaries',
      authorityLines,
      '',
      "## Candidate's Actual Response",
      decisionRows,
      '',
      '## Layer 1 Local Pre-Diagnostic',
      `- **Local Score / BARS Band:** ${report.totalScore}/100 (Band ${report.barsBand}) — Answered ${report.answeredCount}/${scenario.items.length}`,
      `- **Breakdown:** Safety=${report.breakdown.safety}/30 | Priority=${report.breakdown.priority}/25 | Authority=${report.breakdown.authority}/20 | Rationale=${report.breakdown.rationale}/25`,
      `- **Safety Violation:** ${report.safetyViolation ? 'YES (Band capped at 1–2)' : 'No'}`,
      `- **Fell for Fake "URGENT!" Trap:** ${report.fakeUrgentFell ? 'YES' : 'No'}`,
      `- **Authority Overreach IDs:** ${report.authorityOverreachIds.join(', ') || noneLabel}`,
      `- **Over-Escalated IDs:** ${report.overEscalatedIds.join(', ') || noneLabel}`,
      `- **Weak Delegation IDs:** ${report.weakDelegationIds.join(', ') || noneLabel}`,
      `- **Weak Rationale IDs:** ${report.weakRationaleIds.join(', ') || noneLabel}`,
      '### Key Highlights',
      highlightLines,
      '',
      OUTPUT_SCHEMA_EN,
    ].join('\n');
  }

  return [
    '# Değerlendirme Merkezi — Gelen Kutusu / Planlama Değerlendirme Paketi',
    '',
    '## Rol & Rubrik',
    'Kıdemli bir Değerlendirme Merkezi (DM) Değerlendiricisi olarak aşağıdaki Gelen Kutusu (In-Basket) operasyon planını BARS 1–5 ölçeğinde değerlendir.',
    `- **Senaryo:** ${scenario.title} (Mevcut saat: ${scenario.currentTime})`,
    `- **Rol Özeti:** ${scenario.roleBrief}`,
    '- **Puanlama Mantığı:** Emniyet Kapısı (30), Öncelik & Sahte ACİL Direnci (25), Yetki Sınırı (20), Delegasyon & Gerekçe Kalitesi (25). Emniyet ihlali tavan bandı 1–2 ile sınırlar.',
    '### Yetki Sınırları',
    authorityLines,
    '',
    '## Adayın Gerçek Yanıtı',
    decisionRows,
    '',
    '## Katman 1 Yerel Ön Tanısı',
    `- **Yerel Puan / BARS Bandı:** ${report.totalScore}/100 (Bant ${report.barsBand}) — Yanıtlanan: ${report.answeredCount}/${scenario.items.length}`,
    `- **Kırılım:** Emniyet=${report.breakdown.safety}/30 | Öncelik=${report.breakdown.priority}/25 | Yetki=${report.breakdown.authority}/20 | Gerekçe/Delegasyon=${report.breakdown.rationale}/25`,
    `- **Emniyet İhlali:** ${report.safetyViolation ? 'EVET (Tavan Bant 1–2)' : 'Yok'}`,
    `- **Sahte "ACİL!" Tuzağına Düşme:** ${report.fakeUrgentFell ? 'EVET' : 'Hayır'}`,
    `- **Yetki Aşımı Maddeleri:** ${report.authorityOverreachIds.join(', ') || noneLabel}`,
    `- **Gereksiz Üst Birime İletim:** ${report.overEscalatedIds.join(', ') || noneLabel}`,
    `- **Eksik Delegasyon/İletim:** ${report.weakDelegationIds.join(', ') || noneLabel}`,
    `- **Zayıf Gerekçe:** ${report.weakRationaleIds.join(', ') || noneLabel}`,
    '### Ön Tanı Öne Çıkanlar',
    highlightLines,
    '',
    OUTPUT_SCHEMA_TR,
  ].join('\n');
}

export function buildRpFeedbackPackage(
  scenario: CandidateRpScenario,
  record: CandidateRpRecord,
  evalReport: CandidateRpFeedback,
  lang: AiFeedbackLang = 'tr',
): string {
  const emptyText = lang === 'tr' ? '(Boş bırakıldı)' : '(Left blank)';
  const statuses = record.hiddenStatuses ?? {};
  const checkedOutcomes = new Set(record.checkedOutcomes ?? []);
  const avoidedTraps = new Set(record.avoidedTraps ?? []);

  const factLines = scenario.hiddenFacts
    .map((f) => `- ${f.id} (${f.label}): ${statuses[f.id] ?? 'acilmadi'}`)
    .join('\n');
  const outcomeLines = scenario.goodOutcomes
    .map((o, idx) => `- [${checkedOutcomes.has(idx) ? 'x' : ' '}] ${o}`)
    .join('\n');
  const trapLines = scenario.traps
    .map(
      (t, idx) =>
        `- [${avoidedTraps.has(idx) ? (lang === 'tr' ? 'Kaçınıldı' : 'Avoided') : lang === 'tr' ? 'Düşüldü/Risk' : 'Triggered/Risk'}] ${t}`,
    )
    .join('\n');
  const limitLines = scenario.authorityLimits.map((l) => `- ${l}`).join('\n');
  const nextLines = evalReport.nextActions.map((a, i) => `${i + 1}. ${a}`).join('\n');

  if (lang === 'en') {
    return [
      '# Assessment Center — Roleplay (Team Interaction) Evaluation Package',
      '',
      '## Role & Rubric',
      'Act as a senior Assessment Center Assessor evaluating a 1-on-1 employee coaching/conflict roleplay on a BARS 1–5 scale.',
      `- **Scenario:** ${scenario.titleEn || scenario.title} (${scenario.sector} — ${scenario.conflictType})`,
      `- **Candidate Role:** ${scenario.candidateRole}`,
      `- **Employee Profile:** ${scenario.employeeProfile.name} (${scenario.employeeProfile.role}, ${scenario.employeeProfile.tenure}) — ${scenario.employeeProfile.attitude}`,
      '- **Scoring Weights:** Hidden Fact Discovery (45%), Constructive Outcomes & Commitments (35%), Trap Avoidance & Authority Discipline (20%).',
      '### Authority Boundaries',
      limitLines,
      '',
      "## Candidate's Actual Response",
      '### Preparation / Execution Notes',
      record.notes?.trim() || emptyText,
      '### Post-Session Reflection',
      record.reflection?.trim() || emptyText,
      '### Hidden Facts Status',
      factLines,
      '### Good Outcomes Checklist',
      outcomeLines,
      '### Fixed Traps Status',
      trapLines,
      '',
      '## Layer 1 Local Pre-Diagnostic',
      `- **Local Score / BARS Band:** ${evalReport.totalScore}/100 (Band ${evalReport.barsBand})`,
      `- **Sub-scores:** Hidden Discovery=${evalReport.hiddenDiscoveryPct}% | Outcomes=${evalReport.outcomePct}% | Trap Avoidance=${evalReport.trapAvoidancePct}%`,
      `- **Authority / Over-Promise Risk:** ${evalReport.authorityRisk ? 'YES' : 'No'}`,
      `- **Missed/Partial Hidden Facts:** ${evalReport.missedFacts.map((m) => `${m.id} (${m.label})`).join(', ') || 'None'}`,
      '### Priority Next-Attempt Actions',
      nextLines,
      '',
      OUTPUT_SCHEMA_EN,
    ].join('\n');
  }

  return [
    '# Değerlendirme Merkezi — Rol Canlandırma Değerlendirme Paketi',
    '',
    '## Rol & Rubrik',
    'Kıdemli bir Değerlendirme Merkezi (DM) Değerlendiricisi olarak aşağıdaki birebir ekip etkileşimi (roleplay) denemesini BARS 1–5 ölçeğinde değerlendir.',
    `- **Senaryo:** ${scenario.title} (${scenario.sector} — ${scenario.conflictType})`,
    `- **Aday Rolü:** ${scenario.candidateRole}`,
    `- **Çalışan Profili:** ${scenario.employeeProfile.name} (${scenario.employeeProfile.role}, ${scenario.employeeProfile.tenure}) — ${scenario.employeeProfile.attitude}`,
    '- **Puanlama Ağırlıkları:** Gizli Bilgi Keşfi (%45), Yapıcı Sonuç & Taahhüt (%35), Tuzaklardan Kaçınma & Yetki Sınırı (%20).',
    '### Yetki Sınırları',
    limitLines,
    '',
    '## Adayın Gerçek Yanıtı',
    '### Hazırlık / Görüşme Notları',
    record.notes?.trim() || emptyText,
    '### Görüşme Sonrası Öz Değerlendirme',
    record.reflection?.trim() || emptyText,
    '### Gizli Bilgiler Durumu',
    factLines,
    '### İyi Sonuçlar Kontrol Listesi',
    outcomeLines,
    '### Sabit Tuzaklar Durumu',
    trapLines,
    '',
    '## Katman 1 Yerel Ön Tanısı',
    `- **Yerel Puan / BARS Bandı:** ${evalReport.totalScore}/100 (Bant ${evalReport.barsBand})`,
    `- **Alt Puanlar:** Gizli Bilgi=%${evalReport.hiddenDiscoveryPct} | İyi Sonuç=%${evalReport.outcomePct} | Tuzak Kaçınma=%${evalReport.trapAvoidancePct}`,
    `- **Yetki / Fazla Söz Riski:** ${evalReport.authorityRisk ? 'EVET' : 'Yok'}`,
    `- **Kaçırılan/Kısmi Gizli Bilgiler:** ${evalReport.missedFacts.map((m) => `${m.id} (${m.label})`).join(', ') || 'Yok'}`,
    '### Sonraki Deneme İçin Öncelikli Aksiyonlar',
    nextLines,
    '',
    OUTPUT_SCHEMA_TR,
  ].join('\n');
}

export function buildCrisisFeedbackPackage(
  scenario: CrisisScenario,
  selectedOptionIds: Record<number, string>,
  rationales: Record<number, string>,
  evalReport: CrisisFeedbackReport,
  lang: AiFeedbackLang = 'tr',
): string {
  const emptyText = lang === 'tr' ? '(Gerekçe yazılmadı)' : '(No rationale written)';

  const stepLines = scenario.steps
    .map((step) => {
      const optId = selectedOptionIds[step.stepNo];
      const opt = optId ? step.options.find((o) => o.id === optId) : undefined;
      const rationale = rationales[step.stepNo]?.trim() || emptyText;
      if (lang === 'en') {
        return [
          `### Step ${step.stepNo} (${step.timeLabel}) — ${step.event}`,
          `- **Selected Option:** ${opt ? `${opt.id}: ${opt.text} (Quality ${opt.quality}/4)` : 'Not selected'}`,
          `- **Candidate Rationale:** ${rationale}`,
        ].join('\n');
      }
      return [
        `### Adım ${step.stepNo} (${step.timeLabel}) — ${step.event}`,
        `- **Seçilen Karar:** ${opt ? `${opt.id}: ${opt.text} (Kalite ${opt.quality}/4)` : 'Seçim yapılmadı'}`,
        `- **Adayın Gerekçesi:** ${rationale}`,
      ].join('\n');
    })
    .join('\n\n');

  const pillarLines = evalReport.pillars
    .map(
      (p) =>
        `- ${p.label}: ${p.covered ? (lang === 'tr' ? 'Kapsandı' : 'Covered') : lang === 'tr' ? 'Eksik' : 'Missing'}${p.matchedKeywords.length > 0 ? ` (${p.matchedKeywords.join(', ')})` : ''}`,
    )
    .join('\n');

  const adviceLines = evalReport.advice.map((a, i) => `${i + 1}. ${a}`).join('\n');

  if (lang === 'en') {
    return [
      '# Assessment Center — Operational Crisis Simulation Evaluation Package',
      '',
      '## Role & Rubric',
      'Act as a senior Aviation / Operations Assessment Center Assessor evaluating a 4-stage operational crisis decision run on a BARS 1–5 scale.',
      `- **Scenario:** ${scenario.title} (${scenario.category})`,
      `- **Operational Context:** ${scenario.context}`,
      `- **Key Stakeholders:** ${scenario.stakeholders.join(', ')}`,
      '- **4 Crisis Pillars Evaluated:** Safety/Security, Passenger/Human Care, AOC/Stakeholder Coordination, Logging/Process Discipline.',
      '',
      "## Candidate's Actual Response",
      stepLines,
      '',
      '## Layer 1 Local Pre-Diagnostic',
      `- **Decision Quality Score:** ${evalReport.decisionScore}/${evalReport.maxDecisionScore}`,
      `- **Crisis Pillars Covered:** ${evalReport.pillarScore}/${evalReport.pillars.length}`,
      `- **Composite Score / BARS Band:** ${evalReport.totalPct}% (Band ${evalReport.barsBand})`,
      '### 4-Pillar Coverage',
      pillarLines,
      '### Local Coaching Notes',
      adviceLines,
      '',
      OUTPUT_SCHEMA_EN,
    ].join('\n');
  }

  return [
    '# Değerlendirme Merkezi — Operasyonel Kriz Simülasyonu Değerlendirme Paketi',
    '',
    '## Rol & Rubrik',
    'Kıdemli bir Havacılık / Operasyon Değerlendirme Merkezi (DM) Değerlendiricisi olarak aşağıdaki 4 aşamalı kriz karar akışını BARS 1–5 ölçeğinde değerlendir.',
    `- **Senaryo:** ${scenario.title} (${scenario.category})`,
    `- **Operasyonel Bağlam:** ${scenario.context}`,
    `- **Paydaşlar:** ${scenario.stakeholders.join(', ')}`,
    '- **Değerlendirilen 4 Kriz Sütunu:** Emniyet/Güvenlik, Yolcu/İnsan Bakımı, AOC/Paydaş Koordinasyonu, Kayıt/Süreç Disiplini.',
    '',
    '## Adayın Gerçek Yanıtı',
    stepLines,
    '',
    '## Katman 1 Yerel Ön Tanısı',
    `- **Karar Kalitesi Puanı:** ${evalReport.decisionScore}/${evalReport.maxDecisionScore}`,
    `- **Kapsanan Kriz Sütunu:** ${evalReport.pillarScore}/${evalReport.pillars.length}`,
    `- **Toplam Başarı / BARS Bandı:** %${evalReport.totalPct} (Bant ${evalReport.barsBand})`,
    '### 4 Kriz Sütunu Kapsamı',
    pillarLines,
    '### Yerel Gelişim Notları',
    adviceLines,
    '',
    OUTPUT_SCHEMA_TR,
  ].join('\n');
}
