// Ana sayfa karar mantığı (UX-SPEC §2.2 / §2.3). Saf fonksiyonlar: girdi `ProgressInput`, çıktı öneri.
import { articles, candidateRoleplays, cases, feedbackTree, getCandidateRoleplay, getCase, getRoleCase, getRolePlayScenario, levels, roleCases, rolePlayScenarios } from '../../data';
import {
  getQuizScores,
  getReadArticles,
  getSimScores,
  type ProgressSnapshot,
  type QuizScore,
  type SimScore,
} from '../../lib/progress';
import { readStorage } from '../../lib/useLocalStorage';
import type {
  BarsRecord,
  CandidateInbasketRecord,
  CandidateRpRecord,
  CaseRecord,
  DecisionRecord,
  FeedbackRecord,
  MatrixRecord,
  OrceRecord,
  QuizRecord,
  ReadRecord,
  RoleCaseRecord,
  RolePlayRecord,
} from '../learn/records';

/** Bir seviye bu skor ve üstüyle "tamamlandı" sayılır (N2: best < 4/5 → tekrar). */
export const PASS_SCORE = 4;
export const SIM_IDS = ['orce', 'bars', 'feedback'] as const;
export type SimId = (typeof SIM_IDS)[number];
const DAY = 86_400_000;
const REMIND_MONTHS_AFTER_DAYS = 60;

export const SIM_INFO: Record<SimId, { name: string; open: string; to: string }> = {
  orce: { name: 'ORCE Stüdyosu', open: "ORCE Stüdyosu'nu aç", to: '/pratik/orce' },
  bars: { name: 'BARS Arenası', open: "BARS Arenası'nı aç", to: '/pratik/bars' },
  feedback: { name: 'Geri bildirim', open: 'Geri bildirim görüşmesini aç', to: '/pratik/geri-bildirim' },
};

// ---- Girdi ----

export interface ProgressInput {
  now: number;
  quiz: Record<string, QuizRecord | null | undefined>;
  quizScores: Record<string, Pick<QuizScore, 'best'> & Partial<QuizScore>>;
  readSlugs: string[];
  reads: Record<string, ReadRecord | null | undefined>;
  cases: Record<string, CaseRecord | null | undefined>;
  orce: OrceRecord | null;
  bars: BarsRecord | null;
  feedback: FeedbackRecord | null;
  matrix: MatrixRecord | null;
  decision: DecisionRecord | null;
  roleplays?: Record<string, RolePlayRecord | null | undefined>;
  roleCases?: Record<string, RoleCaseRecord | null | undefined>;
  candidateRps?: Record<string, CandidateRpRecord | null | undefined>;
  candidateInbasket?: CandidateInbasketRecord | null;
  simScores: Record<string, Pick<SimScore, 'at'> | undefined>;
}

export function emptyProgressInput(now = Date.now()): ProgressInput {
  return {
    now,
    quiz: {},
    quizScores: {},
    readSlugs: [],
    reads: {},
    cases: {},
    orce: null,
    bars: null,
    feedback: null,
    matrix: null,
    decision: null,
    roleplays: {},
    roleCases: {},
    candidateRps: {},
    candidateInbasket: null,
    simScores: {},
  };
}

/** localStorage'tan (dm: önekli) tüm ilgili kayıtları toplar. `snapshot` verilirse useProgress() verisi kullanılır. */
export function readProgressInput(now = Date.now(), snapshot?: Pick<ProgressSnapshot, 'readArticles' | 'quizScores' | 'simScores'>): ProgressInput {
  const input = emptyProgressInput(now);
  for (const l of levels) input.quiz[l.id] = readStorage<QuizRecord | null>('quiz:' + l.id, null);
  for (const a of articles) input.reads[a.slug] = readStorage<ReadRecord | null>('read:' + a.slug, null);
  for (const { id } of cases) input.cases[id] = readStorage<CaseRecord | null>('case:' + id, null);
  for (const s of rolePlayScenarios) {
    if (input.roleplays) input.roleplays[s.id] = readStorage<RolePlayRecord | null>('rp:' + s.id, null);
  }
  for (const rc of roleCases) {
    if (input.roleCases) input.roleCases[rc.id] = readStorage<RoleCaseRecord | null>('rcase:' + rc.id, null);
  }
  for (const crp of candidateRoleplays) {
    if (input.candidateRps) input.candidateRps[crp.id] = readStorage<CandidateRpRecord | null>('aday-rp:' + crp.id, null);
  }
  input.candidateInbasket = readStorage<CandidateInbasketRecord | null>('aday-plan', null);
  input.orce = readStorage<OrceRecord | null>('orce', null);
  input.bars = readStorage<BarsRecord | null>('bars', null);
  input.feedback = readStorage<FeedbackRecord | null>('feedback', null);
  input.matrix = readStorage<MatrixRecord | null>('matrix', null);
  input.decision = readStorage<DecisionRecord | null>('decision', null);
  input.readSlugs = snapshot?.readArticles ?? getReadArticles();
  input.quizScores = snapshot?.quizScores ?? getQuizScores();
  input.simScores = snapshot?.simScores ?? getSimScores();
  return input;
}

// ---- Yardımcılar ----

type StorageLike = Pick<Storage, 'length' | 'key'>;
/** Gezinme/tercih kayıtları ilerleme sayılmaz. */
const NON_PROGRESS_KEYS = new Set(['dm:progress:last', 'dm:pref']);

/** Hiç `dm:` ilerleme kaydı var mı? (yoksa ilk kez gelen görünümü) */
export function hasAnyProgress(storage?: StorageLike): boolean {
  try {
    const s = storage ?? window.localStorage;
    for (let i = 0; i < s.length; i++) {
      const k = s.key(i);
      if (k && k.startsWith('dm:') && !NON_PROGRESS_KEYS.has(k)) return true;
    }
  } catch {
    // okunamıyor: ilk kullanıcı görünümü
  }
  return false;
}

/** `dm:` önekli tüm anahtarların listesi (sıfırlama için). */
export function listDmKeys(storage?: StorageLike): string[] {
  const keys: string[] = [];
  try {
    const s = storage ?? window.localStorage;
    for (let i = 0; i < s.length; i++) {
      const k = s.key(i);
      if (k && k.startsWith('dm:')) keys.push(k);
    }
  } catch {
    // yoksay
  }
  return keys;
}

export function parseTime(iso: string | undefined | null): number {
  if (!iso) return 0;
  const t = Date.parse(iso);
  return Number.isFinite(t) ? t : 0;
}

const upperFirst = (s: string) => s.charAt(0).toLocaleUpperCase('tr-TR') + s.slice(1);

/** "az önce", "3 saat önce", "dün", "5 gün önce", "2 ay önce". */
export function formatRelative(at: number, now: number): string {
  const diff = Math.max(0, now - at);
  if (diff >= REMIND_MONTHS_AFTER_DAYS * DAY) return `${Math.floor(diff / (30 * DAY))} ay önce`;
  const minutes = Math.floor(diff / 60_000);
  if (minutes < 1) return 'az önce';
  if (minutes < 60) return `${minutes} dakika önce`;
  const a = new Date(at);
  const n = new Date(now);
  const dayStart = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate()).getTime();
  const dayDiff = Math.round((dayStart(n) - dayStart(a)) / DAY);
  if (dayDiff <= 0) return `${Math.floor(minutes / 60)} saat önce`;
  if (dayDiff === 1) return 'dün';
  return `${dayDiff} gün önce`;
}

/** "Dün bıraktın." / "2 ay önce bıraktın." (zaman damgası yoksa null) */
export function leftOffText(at: number, now: number): string | null {
  if (!at) return null;
  return `${upperFirst(formatRelative(at, now))} bıraktın.`;
}

const levelNo = (id: string) => levels.findIndex((l) => l.id === id) + 1;
export const isRead = (input: ProgressInput, slug: string) => input.readSlugs.includes(slug) || !!input.reads[slug]?.read;
export const levelBest = (input: ProgressInput, id: string) =>
  Math.max(input.quizScores[id]?.best ?? 0, input.quiz[id]?.best ?? 0);
export const levelAttempted = (input: ProgressInput, id: string) =>
  (input.quiz[id]?.attempts ?? 0) > 0 || input.quizScores[id] !== undefined;

export function simTried(input: ProgressInput, id: SimId): boolean {
  return !!input[id]?.last || input.simScores[id] !== undefined;
}

// ---- Adım 1: yarım kalan iş ----

export type ResumeKind = 'quiz' | 'sim' | 'article' | 'case' | 'tool';
/** Eşitlikte öncelik: A (test) > C (simülasyon) > B (makale) > D (vaka) > E (araç). */
const KIND_RANK: Record<ResumeKind, number> = { quiz: 0, sim: 1, article: 2, case: 3, tool: 4 };

export interface ResumeCandidate {
  kind: ResumeKind;
  /** Kart başlığı: "Seviye 2 testi · 4. sorudan" */
  title: string;
  to: string;
  updatedAt: number;
}

export function collectResumeCandidates(input: ProgressInput): ResumeCandidate[] {
  const out: ResumeCandidate[] = [];

  // A — test oturumu (1..n-1 soru işaretli)
  for (const level of levels) {
    const rec = input.quiz[level.id];
    const s = rec?.session;
    if (!rec || !s || !Array.isArray(s.checked) || !Array.isArray(s.qids)) continue;
    const c = s.checked.length;
    if (c >= 1 && c < s.qids.length) {
      out.push({
        kind: 'quiz',
        title: `Seviye ${levelNo(level.id)} testi · ${c + 1}. sorudan`,
        to: `/ogren/${level.id}?test=${s.mode === 'wrong' ? 'wrong' : '1'}`,
        updatedAt: parseTime(rec.updatedAt),
      });
    }
  }

  // C — bitmemiş simülasyon
  const orce = input.orce?.session;
  if (orce?.order && orce.order.length > 0) {
    const k = Object.keys(orce.answers ?? {}).length;
    if (k < orce.order.length) {
      out.push({ kind: 'sim', title: `${SIM_INFO.orce.name} · ${k}/${orce.order.length}`, to: SIM_INFO.orce.to, updatedAt: parseTime(input.orce?.updatedAt) });
    }
  }
  const bars = input.bars?.session;
  if (bars?.order && bars.order.length > 0) {
    const k = Object.keys(bars.scores ?? {}).length;
    if (k < bars.order.length) {
      out.push({ kind: 'sim', title: `${SIM_INFO.bars.name} · ${k}/${bars.order.length}`, to: SIM_INFO.bars.to, updatedAt: parseTime(input.bars?.updatedAt) });
    }
  }
  const path = input.feedback?.session?.path;
  if (Array.isArray(path) && path.length > 0) {
    const lastStep = path[path.length - 1];
    const option = feedbackTree.find((n) => n.id === lastStep.nodeId)?.options[lastStep.optionIdx];
    const finished = option !== undefined && option.next === null;
    if (!finished) {
      out.push({ kind: 'sim', title: `${SIM_INFO.feedback.name} · ${path.length + 1}. adım`, to: SIM_INFO.feedback.to, updatedAt: parseTime(input.feedback?.updatedAt) });
    }
  }

  // C — bitmemiş Role-Play pratiği / hazırlık notu
  for (const [id, r] of Object.entries(input.roleplays ?? {})) {
    if (!r) continue;
    const scenario = getRolePlayScenario(id);
    const totalTurns = scenario?.practiceTurns.length ?? 3;
    const doneTurns = Object.keys(r.turnAnswers ?? {}).length;
    const hasNotes = typeof r.prepNotes === 'string' && r.prepNotes.trim() !== '';
    if ((doneTurns >= 1 && doneTurns < totalTurns) || (doneTurns === 0 && hasNotes)) {
      out.push({
        kind: 'sim',
        title:
          doneTurns > 0
            ? `Role-Play: ${scenario?.title ?? id} · ${doneTurns}/${totalTurns} tur`
            : `Role-Play: ${scenario?.title ?? id} · hazırlık notun var`,
        to: `/pratik/roleplay/${id}`,
        updatedAt: parseTime(r.updatedAt),
      });
    }
  }

  // B — makale (okunmadı ve %5–95)
  for (const a of articles) {
    const r = input.reads[a.slug];
    if (!r || r.read || input.readSlugs.includes(a.slug)) continue;
    const pct = Number(r.pct);
    if (Number.isFinite(pct) && pct >= 5 && pct <= 95) {
      out.push({ kind: 'article', title: `${a.title} · %${Math.round(pct)} okundu`, to: `/kutuphane/${a.slug}`, updatedAt: parseTime(r.updatedAt ?? r.readAt) });
    }
  }

  // D — vaka (notlar dolu, uzman teşhisi kapalı)
  for (const [id, r] of Object.entries(input.cases)) {
    if (r && !r.revealed && typeof r.notes === 'string' && r.notes.trim() !== '') {
      out.push({ kind: 'case', title: `Vaka: ${getCase(id)?.title ?? id} · notların hazır`, to: `/vakalar/${id}`, updatedAt: parseTime(r.updatedAt) });
    }
  }
  for (const [id, r] of Object.entries(input.roleCases ?? {})) {
    if (r && !r.revealed && typeof r.notes === 'string' && r.notes.trim() !== '') {
      out.push({
        kind: 'case',
        title: `Rol Vakası: ${getRoleCase(id)?.title ?? id} · çözüm taslağın hazır`,
        to: `/vakalar/rol/${id}`,
        updatedAt: parseTime(r.updatedAt),
      });
    }
  }
  for (const [id, r] of Object.entries(input.candidateRps ?? {})) {
    if (r && !r.unlocked && typeof r.notes === 'string' && r.notes.trim() !== '') {
      out.push({
        kind: 'sim',
        title: `Aday RP: ${getCandidateRoleplay(id)?.title ?? id} · hazırlık notun var`,
        to: `/aday/ekip-etkilesimi/${id}`,
        updatedAt: parseTime(r.updatedAt),
      });
    }
  }
  const plan = input.candidateInbasket;
  if (plan && !plan.revealed && plan.decisions && Object.keys(plan.decisions).length > 0) {
    const done = Object.keys(plan.decisions).length;
    out.push({
      kind: 'case',
      title: `Planlama (In-Basket) · ${done}/12 madde taslağı`,
      to: '/aday/planlama',
      updatedAt: parseTime(plan.updatedAt),
    });
  }

  // E — araç taslağı
  const m = input.matrix;
  if (m && Array.isArray(m.competencyIds) && m.competencyIds.length >= 1) {
    out.push({ kind: 'tool', title: `Matris taslağı · ${m.competencyIds.length} yetkinlik`, to: '/araclar/matris', updatedAt: parseTime(m.updatedAt) });
  }
  const d = input.decision;
  if (d && Array.isArray(d.answers) && !d.completedAt) {
    const k = d.answers.filter((a) => a !== null && a !== undefined).length;
    if (k >= 1 && k <= 5) {
      out.push({ kind: 'tool', title: `DM gerekli mi? · ${k}/6 adım`, to: '/araclar/dm-gerekli-mi', updatedAt: parseTime(d.updatedAt) });
    }
  }

  return out;
}

/** `updatedAt` en yeni yarım iş; eşitlikte A > C > B > D > E. Hiç yoksa null. */
export function getResumeCandidate(input: ProgressInput): ResumeCandidate | null {
  const all = collectResumeCandidates(input);
  if (all.length === 0) return null;
  return all.reduce((best, c) =>
    c.updatedAt > best.updatedAt || (c.updatedAt === best.updatedAt && KIND_RANK[c.kind] < KIND_RANK[best.kind]) ? c : best,
  );
}

// ---- Adım 2: sıradaki adım (N1–N5) ----

export type NextKind = 'level' | 'review' | 'sim' | 'article' | 'done';
export interface NextStep {
  kind: NextKind;
  /** Öneri adı: "Seviye 2: Orta Düzey" */
  label: string;
  /** Birincil düğme metni */
  cta: string;
  to: string;
}

/** N1/N2: önerilen seviye (yoksa null). Öğrenme yolu sayfası da bunu kullanır. */
export function getRecommendedLevel(input: ProgressInput): { id: string; reason: 'new' | 'review' } | null {
  // N1 — denenmemiş ilk seviye
  const fresh = levels.find((l) => !levelAttempted(input, l.id));
  if (fresh) return { id: fresh.id, reason: 'new' };
  // N2 — best < 4/5 olan en düşük seviye
  const weak = levels.find((l) => levelBest(input, l.id) < PASS_SCORE);
  return weak ? { id: weak.id, reason: 'review' } : null;
}

export function getNextStep(input: ProgressInput): NextStep {
  const rec = getRecommendedLevel(input);
  if (rec) {
    const l = levels.find((x) => x.id === rec.id)!;
    const n = levelNo(l.id);
    if (rec.reason === 'new') {
      return { kind: 'level', label: `Seviye ${n}: ${l.title}`, cta: `Seviye ${n}'e başla`, to: `/ogren/${l.id}` };
    }
    const hasWrong = (input.quiz[l.id]?.lastWrongIds?.length ?? 0) > 0;
    return {
      kind: 'review',
      label: `Seviye ${n}: yanlışları tekrar et`,
      cta: 'Yanlışları tekrar et',
      to: `/ogren/${l.id}?test=${hasWrong ? 'wrong' : '1'}`,
    };
  }
  // N3 — hiç tamamlanmamış ilk simülasyon (ORCE → BARS → Geri bildirim)
  for (const id of SIM_IDS) {
    if (!simTried(input, id)) {
      return { kind: 'sim', label: SIM_INFO[id].name, cta: SIM_INFO[id].open, to: SIM_INFO[id].to };
    }
  }
  // N4 — okunmamış ilk makale (no sırasıyla)
  const unread = [...articles].sort((a, b) => a.no - b.no).find((a) => !isRead(input, a.slug));
  if (unread) {
    return { kind: 'article', label: unread.title, cta: 'Bölümü oku', to: `/kutuphane/${unread.slug}` };
  }
  // N5 — hepsi tamam: en eski tamamlanan simülasyonu tazele
  const stamp = (id: SimId) => parseTime(input.simScores[id]?.at) || parseTime(input[id]?.updatedAt);
  const oldest = [...SIM_IDS].sort((a, b) => stamp(a) - stamp(b))[0];
  return { kind: 'done', label: SIM_INFO[oldest].name, cta: SIM_INFO[oldest].open, to: SIM_INFO[oldest].to };
}

// ---- "Başka bir yerden başla" satırları ----

export interface EntrySummary {
  key: 'learn' | 'library' | 'practice' | 'tools';
  name: string;
  to: string;
  /** Yer tutucu/gezinme açıklaması */
  about: string;
  /** Sözcüklü ilerleme özeti (ilk kez gelende boş) */
  progress: string;
}

export function getEntrySummaries(input: ProgressInput, first: boolean): EntrySummary[] {
  const levelsDone = levels.filter((l) => levelBest(input, l.id) >= PASS_SCORE).length;
  const articlesRead = articles.filter((a) => isRead(input, a.slug)).length;
  const simsTried = SIM_IDS.filter((id) => simTried(input, id)).length;
  const toolParts: string[] = [];
  if ((input.matrix?.competencyIds?.length ?? 0) > 0) toolParts.push('Matris taslağın var');
  if (input.decision?.completedAt) toolParts.push('Karar aracı tamamlandı');

  return [
    {
      key: 'learn',
      name: 'Öğren',
      to: '/ogren',
      about: first ? '3 seviye, her biri 5 soruluk test' : 'Öğrenme yolu, vakalar',
      progress: first ? '' : `${levelsDone}/${levels.length} seviye tamamlandı`,
    },
    {
      key: 'library',
      name: 'Kütüphane',
      to: '/kutuphane',
      about: first ? '8 bölümlük bilgi tabanı' : 'Makaleler, yetkinlikler, egzersizler, şablonlar',
      progress: first ? '' : `${articlesRead}/${articles.length} makale okundu`,
    },
    {
      key: 'practice',
      name: 'Pratik',
      to: '/pratik/orce',
      about: first ? 'Gözlem, puanlama ve geri bildirim alıştırmaları' : 'ORCE, BARS, geri bildirim',
      progress: first ? '' : `${simsTried}/${SIM_IDS.length} simülasyon denendi`,
    },
    {
      key: 'tools',
      name: 'Araçlar',
      to: '/araclar/matris',
      about: first ? 'Matris kur, DM gerekli mi karar ver' : 'Matris oluşturucu, DM gerekli mi?',
      progress: first ? '' : toolParts.join(' · '),
    },
  ];
}
