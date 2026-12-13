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

// ---- Aday Hazırlık modülleri (Kurum Yetkinlik Modeli, Gizli Bilgili RP, In-Basket, STAR, 150 dk DM Günü) ----

export type CorpDimensionId = 'hizmette' | 'isime' | 'iliskilerime' | 'kendime';

export interface CorpDimension {
  id: CorpDimensionId;
  name: string;
  summary: string;
  focusNote?: string;
}

export interface CorpCompetency {
  id: string;
  dimensionId: CorpDimensionId;
  kind: 'temel' | 'odak';
  name: string;
  keyConcepts: string[];
  linkedGeneralCompetencyIds: string[];
  sourceNote?: string;
}

export interface AviationCompetency {
  no: number;
  id: string;
  name: string;
  linkedGeneralCompetencyIds: string[];
}

export interface CorporateValue {
  no: number;
  name: string;
}

export interface DmApplicationGuide {
  id: 'mulakat' | 'etkilesim' | 'planlama';
  name: string;
  commonName: string;
  prepLabel: string;
  runLabel: string;
  observedBehaviors: string[];
  commonTraps: string[];
  estimatedCompetencies: string;
  isEstimated: boolean;
  practiceRoute: string;
}

export interface CrossThemeMapping {
  id: string;
  theme: string;
  jobPostingFocus: string;
  modelMapping: string;
  dmMapping: string;
  linkedGeneralCompetencyIds: string[];
  practiceRoute: string;
  isEstimated?: boolean;
}

export type CandidateRpOrigin = 'kaynak' | 'turetilmis';
export type HiddenFactStatus = 'tam' | 'kismen' | 'acilmadi';
export type ReactionApproach = 'empatik' | 'direktif' | 'belirsiz' | 'fazla-soz';

export interface CandidateRpHiddenFact {
  id: string;
  label: string;
  detail: string;
  unlockQuestionTip: string;
}

export interface CandidateRpReactionRule {
  approach: ReactionApproach;
  label: string;
  employeeReaction: string;
}

export interface CandidateRpScenario {
  id: string;
  origin: CandidateRpOrigin;
  originNote?: string;
  sector: string;
  conflictType: string;
  title: string;
  titleEn: string;
  prepMinutes: number;
  runMinutes: number;
  candidateRole: string;
  authorityLimits: string[];
  employeeProfile: {
    name: string;
    age: number;
    tenure: string;
    role: string;
    attitude: string;
  };
  context: string;
  openingLine: string;
  hiddenFacts: CandidateRpHiddenFact[];
  reactionRules: CandidateRpReactionRule[];
  goodOutcomes: string[];
  traps: string[];
  linkedCompetencyIds: string[];
  aiPromptTr: string;
  aiPromptEn: string;
}

export type InbasketPriorityTier = 'emniyet' | 'sabit-saat' | 'yetki-ici' | 'ertelenen' | 'b-plani';
export type InbasketActionType = 'dogrudan' | 'delege' | 'ilet-ust-birim' | 'ertele';

export interface InbasketItem {
  id: string;
  code: string;
  receivedAt: string;
  sender: string;
  subject: string;
  urgentBadge: boolean;
  body: string;
  realDeadline: string;
  inAuthority: boolean;
  modelAction: InbasketActionType;
  modelTier: InbasketPriorityTier;
  modelDelegateOrTarget: string;
  modelRationale: string;
  trapWarning?: string;
}

export interface InbasketScenario {
  id: string;
  title: string;
  prepMinutes: number;
  presentMinutes: number;
  currentTime: string;
  roleBrief: string;
  authorityBoundaries: string[];
  staffRoster: { role: string; count: number; shift: string; note: string }[];
  fixedSchedule: { time: string; event: string; mandatory: boolean }[];
  items: InbasketItem[];
  modelTimeline: { timeBlock: string; action: string; itemIds: string[] }[];
  resourceMathSummary: string;
  keyTraps: string[];
  selfRubric: string[];
}

export interface StarQuestion {
  id: string;
  dimensionId: CorpDimensionId | 'havacilik';
  dimensionLabel: string;
  competencyName: string;
  linkedGeneralCompetencyId: string;
  question: string;
  questionEn: string;
  whyAsked: string;
  nonOpsTip: string;
  strongExample: {
    situation: string;
    task: string;
    action: string;
    result: string;
    competencyTie: string;
  };
  weakTrap: string;
}

export type DmDayStageKind =
  | 'intro'
  | 'mulakat'
  | 'break'
  | 'roleplay-brief'
  | 'roleplay-prep'
  | 'roleplay-run'
  | 'plan-brief'
  | 'plan-prep'
  | 'plan-present'
  | 'close';

export interface DmDayStage {
  step: number;
  title: string;
  durationMinutes: number;
  cumulativeStart: number;
  cumulativeEnd: number;
  kind: DmDayStageKind;
  guidance: string[];
  avoidTraps: string[];
  linkedRoute?: string;
  linkedLabel?: string;
}

// ---- Gelişmiş Aday Modülleri (STAR Probing, Kriz Simülatörü, Psikometrik & SJT, Alan Bilgisi) ----

export interface StarProbePattern {
  id: string;
  pattern: string;
  purpose: string;
  candidateTip: string;
}

export interface StarImprovementQuestion {
  id: string;
  question: string;
  probes: string[];
  lookFor: string;
}

export interface CrisisStepOption {
  id: string;
  text: string;
  consequence: string;
  explanation: string;
  quality: 1 | 2 | 3 | 4;
}

export interface CrisisStep {
  stepNo: number;
  timeLabel: string;
  event: string;
  question: string;
  options: CrisisStepOption[];
}

export interface CrisisScenario {
  id: string;
  title: string;
  category: string;
  concepts: string[];
  context: string;
  stakeholders: string[];
  operationalPoints: string[];
  steps: CrisisStep[];
  modelResponse: string;
  communicationTemplate: string;
  linkedCompetencyIds: string[];
}

export interface SjtOption {
  id: 'A' | 'B' | 'C' | 'D';
  text: string;
  effectiveness: 1 | 2 | 3 | 4;
  rationale: string;
}

export interface SjtScenario {
  id: string;
  title: string;
  competencyLabel: string;
  linkedCompetencyId: string;
  context: string;
  options: SjtOption[];
}

export type ConsistencyDimensionId =
  | 'sorumluluk'
  | 'stres-dayaniklilik'
  | 'isbirligi'
  | 'etki-liderlik'
  | 'ogrenme-ceviklik'
  | 'etik-tutarlilik';

export interface ConsistencyDimension {
  id: ConsistencyDimensionId;
  name: string;
  description: string;
}

export interface ConsistencyItem {
  id: string;
  dimensionId: ConsistencyDimensionId;
  text: string;
  reverse?: boolean;
  pairId?: string;
}

export type AviationQuizTopic =
  | 'aoc-ag'
  | 'rampa-emniyet'
  | 'yolcu-irrops'
  | 'gha-paydas'
  | 'liderlik-kriz';

export interface AviationQuizQuestion {
  id: string;
  topic: AviationQuizTopic;
  topicLabel: string;
  question: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
  explanation: string;
}

export interface DelayCodeItem {
  code: string;
  group: string;
  meaning: string;
  stationExample: string;
}

export interface StationProcessCard {
  id: string;
  title: string;
  category: string;
  summary: string;
  keyCheckpoints: string[];
  linkedCompetencyIds: string[];
}

