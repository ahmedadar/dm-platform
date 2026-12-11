// Veri sözleşmesi — tüm agentlar için bağlayıcı. Değişiklik için yöneticiye danışın.

export type EvidenceLevel = 'guclu' | 'standart' | 'uygulayici' | 'sinirli';

export type ExerciseId = 'etray' | 'grup' | 'rol' | 'vaka' | 'sunum' | 'bilgi' | 'mulakat';
export type Weight = 'birincil' | 'ikincil';
export type LevelId = 'baslangic' | 'orta' | 'ileri';

export interface Article {
  slug: string;          // örn. 'temel-kavramlar'
  no: number;            // 1..8
  title: string;
  summary: string;       // bölümün "Özet" paragrafı (kısaltılmış olabilir)
  fileName: string;      // örn. '01-temel-kavramlar-ve-cerceve.md'
  readingMinutes: number;
}

export interface BarsLevel {
  level: 1 | 2 | 3 | 4 | 5;
  label: string;         // 'Yetersiz / Riskli' ...
  text: string;
}

export interface Competency {
  id: string;            // kebab-case, örn. 'analitik-dusunme'
  no: number;            // 1..15
  name: string;
  nameEn: string;
  group: 'genel' | 'hro';
  taxonomy: string;      // 'Arthur (...) · Bartram (...)' veya ICAO referansı
  definition: string;
  positive: string[];
  negative: string[];
  bars: BarsLevel[];     // tam 5 adet
  exercises: { exerciseId: ExerciseId; weight: Weight; note?: string }[]; // matris 2.4'ten
  pitfalls: string;      // sık yapılan gözlem hataları
}

export interface Exercise {
  id: ExerciseId;
  name: string;
  nameEn: string;
  duration: string;
  ratio: string;         // katılımcı : değerlendirici
  virtualFit: string;
  focus: string;
  purpose: string;
  primaryCompetencies: string[];   // serbest metin (bilgi tabanındaki gibi)
  secondaryCompetencies: string[];
  steps: string[];
  facilitatorNotes: string;
  mistakes: string[];
  suitable: string;
  unsuitable: string;
  aviation: string;
}

export interface QuizQuestion {
  id: string;
  prompt: string;
  options: string[];     // 4 seçenek
  correctIndex: number;
  explanation: string;
}

export interface Level {
  id: LevelId;
  title: string;
  subtitle: string;
  audience: string;
  duration: string;
  objectives: string[];
  articleSlugs: string[];      // ilgili kütüphane makaleleri
  extraLinks: { label: string; to: string }[]; // ilgili araç/simülasyon rotaları
  quiz: QuizQuestion[];        // tam 5 soru
}

export interface CaseStudy {
  id: string;
  title: string;
  sector: string;
  scenario: string;
  errors: { title: string; detail: string }[];
  fixes: string[];
}

export interface GlossaryTerm {
  tr: string;
  en: string;
  definition: string;
}

export interface Template {
  id: string;
  no: number;
  title: string;
  purpose: string;
  howTo: string[];
  body: string;          // doldurulabilir şablon metni (code block içeriği / tablo markdown)
  legalNote?: string;
}

// ---- Simülasyon verileri (bilgi tabanıyla tutarlı, özgün yazılır) ----

export interface OrceItem {
  id: string;
  text: string;                    // değerlendirici notu
  kind: 'gozlem' | 'yorum';        // ham davranış mı, yorum/etiket mi
  competencyId?: string;           // gözlemse hangi yetkinlik
  why: string;                     // açıklama
}

export interface BarsCase {
  id: string;
  candidate: string;               // takma ad, örn. 'Aday A-03'
  competencyId: string;
  exerciseId: ExerciseId;
  context: string;
  evidence: string[];              // ORCE kanıt satırları
  expertScore: 1 | 2 | 3 | 4 | 5;
  rationale: string;
  trapBias?: string;               // bu vakada tetiklenen tipik hata (halo, hoşgörü...)
}

export interface FeedbackOption {
  text: string;
  next: string | null;             // null => bitiş
  delta: number;                   // -2..+2 açıklık skoru
  note: string;                    // koç yorumu
}

export interface FeedbackNode {
  id: string;
  speaker: 'katilimci';
  line: string;                    // katılımcının söylediği
  options: FeedbackOption[];       // 2–4 seçenek
}

export interface DecisionQuestion {
  id: string;
  prompt: string;
  options: { label: string; scores: { ac: number; dc: number; alt: number } }[];
}

export interface DecisionOutcome {
  id: 'ac' | 'dc' | 'alt';
  title: string;
  description: string;
  nextSteps: string[];
}

// ---- Role-Play versiyonları, senaryoları ve role özgü vaka analizleri ----

export type TargetRole = 'istasyon-sefi' | 'is-analisti';
export type RolePlayVersionId = 'kocluk' | 'muzakere' | 'yukariya-etki' | 'kriz';

export interface RolePlayVersion {
  id: RolePlayVersionId;
  name: string;
  nameEn: string;
  purpose: string;
  dynamics: string;
  whenToUse: string;
  traps: string[];
}

export interface RolePlayTurnOption {
  label: string;
  level: 'guclu' | 'orta' | 'zayif';
  barsBand: '4–5' | '3' | '1–2';
  feedback: string;
}

export interface RolePlayTurn {
  id: string;
  minute: string;
  counterpartLine: string;
  options: RolePlayTurnOption[];
  modelReply: string;
}

export interface RolePlayScenario {
  id: string;
  title: string;
  role: TargetRole;
  roleLabel: string;
  versionId: RolePlayVersionId;
  duration: string;
  difficulty: 'Orta' | 'Zor';
  competencyIds: string[];
  summary: string;
  candidateBrief: {
    yourRole: string;
    counterpart: string;
    context: string;
    facts: string[];
    tasks: string[];
  };
  rolePlayerGuide: {
    openingTone: string;
    hiddenInfo: string;
    objections: { minute: string; line: string }[];
    conditionalRules: string[];
  };
  practiceTurns: RolePlayTurn[];
  modelAnswer: {
    strongFlow: { stage: string; sampleLine: string; whyItWorks: string }[];
    weakExamples: { badLine: string; trap: string; whyLowScore: string }[];
    assessorChecklist: string[];
  };
}

export interface RoleCaseTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface RoleCaseStudy {
  id: string;
  title: string;
  role: TargetRole;
  roleLabel: string;
  duration: string;
  competencyIds: string[];
  summary: string;
  context: string;
  dataTable: RoleCaseTable;
  constraints: string[];
  tasks: string[];
  modelAnswer: {
    executiveSummary: string;
    rootCauses: string[];
    prioritizedDecisions: { decision: string; rationale: string; tradeoff: string }[];
    roadmap: { phase: string; actions: string; ownerOrMetric: string }[];
    qaResponses: { question: string; strongAnswer: string; weakTrap: string }[];
    weakTraps: string[];
    rubric: string[];
  };
}

