// F2 ortak ilerleme kayıtları (UX-SPEC §0.2). Ana sayfa, Öğren ve Vakalar bu sözleşmeyi paylaşır.
// Diğer agentların yazdığı kayıtlar (orce, bars, feedback, matrix, decision, read:*) kısmi/savunmacı okunur.
import { useEffect, useState } from 'react';

// ---- Test (dm:quiz:<levelId>) ----

export interface QuizResult {
  score: number;
  total: number;
  /** Denemeden önceki en iyi skor */
  prevBest: number;
  isNewBest: boolean;
  /** Yanlış tekrarında düzeltilen soru sayısı */
  fixed?: number;
}

export interface QuizSession {
  mode: 'full' | 'wrong';
  qids: string[];
  /** soru id → seçilen seçenek indeksi (kontrol edilmemiş seçim de burada durur) */
  answers: Record<string, number>;
  /** Kontrol edilip kilitlenen soru id'leri */
  checked: string[];
  result?: QuizResult;
}

export interface QuizRecord {
  best: number;
  last?: number;
  /** Tamamlanan tam (5 soruluk) deneme sayısı */
  attempts: number;
  lastWrongIds: string[];
  session?: QuizSession;
  updatedAt: string;
}

// ---- Diğer kayıtlar ----

export interface ReadRecord {
  read?: boolean;
  pct?: number;
  readAt?: string;
  updatedAt?: string;
}

export interface CaseRecord {
  notes: string;
  revealed: boolean;
  /** "Bunu ben de bulmuştum" işaretli hata indeksleri */
  found: number[];
  updatedAt: string;
}

export interface OrceRecord {
  session?: { order?: string[]; answers?: Record<string, unknown>; idx?: number };
  last?: unknown;
  updatedAt?: string;
}

export interface BarsRecord {
  session?: { order?: string[]; scores?: Record<string, number>; idx?: number };
  last?: unknown;
  updatedAt?: string;
}

export interface FeedbackRecord {
  session?: { path?: { nodeId: string; optionIdx: number }[] };
  last?: unknown;
  updatedAt?: string;
}

export interface MatrixRecord {
  competencyIds?: string[];
  exerciseIds?: string[];
  off?: string[];
  updatedAt?: string;
}

export interface DecisionRecord {
  answers?: (number | null)[];
  started?: boolean;
  completedAt?: string;
  updatedAt?: string;
}

export interface RolePlayRecord {
  prepNotes?: string;
  turnAnswers?: Record<string, number>;
  checkedChecklist?: number[];
  updatedAt?: string;
}

export interface RoleCaseRecord {
  notes?: string;
  revealed?: boolean;
  checkedRubric?: number[];
  updatedAt?: string;
}

export interface CandidateRpRecord {
  notes?: string;
  unlocked?: boolean;
  hiddenStatuses?: Record<string, 'tam' | 'kismen' | 'acilmadi'>;
  checkedOutcomes?: number[];
  avoidedTraps?: number[];
  reflection?: string;
  updatedAt?: string;
}

export interface CandidateInbasketDecision {
  action?: 'dogrudan' | 'delege' | 'ilet-ust-birim' | 'ertele';
  tier?: 'emniyet' | 'sabit-saat' | 'yetki-ici' | 'ertelenen' | 'b-plani';
  delegateNote?: string;
  rationale?: string;
}

export interface CandidateInbasketRecord {
  decisions?: Record<string, CandidateInbasketDecision>;
  revealed?: boolean;
  checkedRubric?: number[];
  updatedAt?: string;
}

export interface CandidateStarRecord {
  situation?: string;
  task?: string;
  action?: string;
  result?: string;
  competency?: string;
  checkedCriteria?: number[];
  updatedAt?: string;
}

export interface CandidateDayRecord {
  currentStep?: number;
  completedSteps?: number[];
  stageNotes?: Record<number, string>;
  updatedAt?: string;
}

export interface CandidateCrisisRecord {
  selectedOptionIds?: Record<number, string>;
  rationales?: Record<number, string>;
  lockedSteps?: number[];
  completed?: boolean;
  updatedAt?: string;
}

export interface CandidatePsychometricRecord {
  sjtAnswers?: Record<string, { best?: 'A' | 'B' | 'C' | 'D'; worst?: 'A' | 'B' | 'C' | 'D' }>;
  sjtSubmitted?: boolean;
  consistencyAnswers?: Record<string, number>;
  consistencySubmitted?: boolean;
  consistencyElapsedSeconds?: number;
  updatedAt?: string;
}

export interface CandidateDomainQuizRecord {
  answers?: Record<string, number>;
  checkedIds?: string[];
  updatedAt?: string;
}

/** Kayıt değişimini (bu sekme veya başka sekme) izleyip yeniden okumayı tetikleyen sayaç. */
export function useStorageTick(): number {
  const [tick, setTick] = useState(0);
  useEffect(() => {
    const bump = () => setTick((t) => t + 1);
    // 'dm:storage-change': lib/useLocalStorage.ts içindeki CHANGE_EVENT
    window.addEventListener('dm:storage-change', bump);
    window.addEventListener('storage', bump);
    return () => {
      window.removeEventListener('dm:storage-change', bump);
      window.removeEventListener('storage', bump);
    };
  }, []);
  return tick;
}

/** localStorage yazılabilir mi? (K14 / HOME-13) */
export function isStorageWritable(): boolean {
  try {
    const k = '__dm_probe__';
    window.localStorage.setItem(k, '1');
    window.localStorage.removeItem(k);
    return true;
  } catch {
    return false;
  }
}

/** Dar ekran (<768px) mi? Sekmeli/ayrıntılı mobil yerleşimleri seçmek için. */
export function useIsNarrow(): boolean {
  const query = '(max-width: 767px)';
  const get = () => (typeof window.matchMedia === 'function' ? window.matchMedia(query).matches : false);
  const [narrow, setNarrow] = useState(get);
  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return;
    const mq = window.matchMedia(query);
    const on = () => setNarrow(mq.matches);
    on();
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return narrow;
}
