// Global arama dizini. Veri dosyaları paralel yazıldığı için import.meta.glob ile güvenli toplanır;
// dosya yoksa ilgili tür sessizce boş kalır.
export type SearchKind = 'makale' | 'yetkinlik' | 'egzersiz' | 'terim' | 'roleplay' | 'vaka' | 'aday';

export interface SearchEntry {
  kind: SearchKind;
  title: string;
  subtitle?: string;
  to: string;
  /** Normalize edilmiş arama metni */
  haystack: string;
  titleNorm: string;
}

export const KIND_LABELS: Record<SearchKind, string> = {
  makale: 'Makale',
  yetkinlik: 'Yetkinlik',
  egzersiz: 'Egzersiz',
  terim: 'Sözlük',
  roleplay: 'Role-Play',
  vaka: 'Vaka',
  aday: 'Aday Hazırlık',
};

const modules = import.meta.glob(
  [
    '../data/articles.ts',
    '../data/competencies.ts',
    '../data/exercises.ts',
    '../data/glossary.ts',
    '../data/roleplays.ts',
    '../data/roleCases.ts',
    '../data/candidateModel.ts',
    '../data/candidateRoleplays.ts',
    '../data/candidateStar.ts',
    '../data/candidateCrisis.ts',
    '../data/candidatePsychometric.ts',
    '../data/candidateDomainKnowledge.ts',
  ],
  { eager: true },
) as Record<string, Record<string, unknown>>;

const TR_MAP: Record<string, string> = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' };

export function normalize(s: string): string {
  return s
    .toLocaleLowerCase('tr')
    .replace(/[çğıöşüâîû]/g, (c) => TR_MAP[c] ?? c)
    .replace(/\s+/g, ' ')
    .trim();
}

function listFrom(fileSuffix: string, exportName: string): Record<string, unknown>[] {
  const key = Object.keys(modules).find((k) => k.endsWith('/' + fileSuffix));
  const value = key ? modules[key][exportName] : undefined;
  return Array.isArray(value) ? (value as Record<string, unknown>[]) : [];
}

const str = (v: unknown): string => (typeof v === 'string' ? v : '');

function entry(kind: SearchKind, title: string, subtitle: string, to: string, extra: string): SearchEntry {
  return { kind, title, subtitle, to, titleNorm: normalize(title), haystack: normalize(`${title} ${extra}`) };
}

let cache: SearchEntry[] | null = null;

export function getSearchIndex(): SearchEntry[] {
  if (cache) return cache;
  const out: SearchEntry[] = [];
  for (const a of listFrom('articles.ts', 'articles')) {
    if (str(a.slug) && str(a.title)) out.push(entry('makale', str(a.title), str(a.summary), `/kutuphane/${str(a.slug)}`, str(a.summary)));
  }
  for (const c of listFrom('competencies.ts', 'competencies')) {
    if (str(c.id) && str(c.name)) out.push(entry('yetkinlik', str(c.name), str(c.nameEn), `/yetkinlikler/${str(c.id)}`, `${str(c.nameEn)} ${str(c.definition)}`));
  }
  for (const e of listFrom('exercises.ts', 'exercises')) {
    if (str(e.id) && str(e.name)) out.push(entry('egzersiz', str(e.name), str(e.nameEn), `/egzersizler/${str(e.id)}`, `${str(e.nameEn)} ${str(e.purpose)}`));
  }
  for (const g of listFrom('glossary.ts', 'glossary')) {
    if (str(g.tr)) out.push(entry('terim', str(g.tr), str(g.en), `/sozluk?q=${encodeURIComponent(str(g.tr))}`, `${str(g.en)} ${str(g.definition)}`));
  }
  for (const rp of listFrom('roleplays.ts', 'rolePlayScenarios')) {
    if (str(rp.id) && str(rp.title)) {
      out.push(entry('roleplay', str(rp.title), str(rp.roleLabel), `/pratik/roleplay/${str(rp.id)}`, `${str(rp.roleLabel)} ${str(rp.summary)}`));
    }
  }
  for (const rc of listFrom('roleCases.ts', 'roleCases')) {
    if (str(rc.id) && str(rc.title)) {
      out.push(entry('vaka', str(rc.title), str(rc.roleLabel), `/vakalar/rol/${str(rc.id)}`, `${str(rc.roleLabel)} ${str(rc.summary)}`));
    }
  }
  for (const cc of listFrom('candidateModel.ts', 'corpCompetencies')) {
    if (str(cc.id) && str(cc.name)) {
      const kcs = Array.isArray(cc.keyConcepts) ? cc.keyConcepts.join(' ') : '';
      out.push(entry('aday', str(cc.name), 'Kurum Yetkinlik Modeli', '/aday/yetkinlik-modeli', `${kcs} kurum yetkinlik`));
    }
  }
  for (const crp of listFrom('candidateRoleplays.ts', 'candidateRoleplays')) {
    if (str(crp.id) && str(crp.title)) {
      const sub = `${str(crp.sector)} · ${str(crp.conflictType)}`;
      out.push(
        entry(
          'aday',
          str(crp.title),
          sub,
          `/aday/ekip-etkilesimi/${str(crp.id)}`,
          `${str(crp.titleEn)} ${sub} ${str(crp.context)} gizli bilgi role play`,
        ),
      );
    }
  }
  for (const sq of listFrom('candidateStar.ts', 'starQuestions')) {
    if (str(sq.id) && str(sq.question)) {
      out.push(
        entry(
          'aday',
          str(sq.question),
          `STAR · ${str(sq.competencyName)}`,
          `/aday/mulakat?q=${encodeURIComponent(str(sq.id))}`,
          `${str(sq.questionEn)} ${str(sq.competencyName)} ${str(sq.dimensionLabel)} star mulakat`,
        ),
      );
    }
  }
  for (const kr of listFrom('candidateCrisis.ts', 'crisisScenarios')) {
    if (str(kr.id) && str(kr.title)) {
      out.push(
        entry(
          'aday',
          str(kr.title),
          `Kriz Simülatörü · ${str(kr.category)}`,
          `/aday/kriz-simulatoru?c=${encodeURIComponent(str(kr.id))}`,
          `${str(kr.context)} ${str(kr.category)} kriz simulatoru`,
        ),
      );
    }
  }
  for (const sjt of listFrom('candidatePsychometric.ts', 'sjtScenarios')) {
    if (str(sjt.id) && str(sjt.title)) {
      out.push(
        entry(
          'aday',
          str(sjt.title),
          `SJT · ${str(sjt.competencyLabel)}`,
          '/aday/psikometrik-sjt',
          `${str(sjt.context)} ${str(sjt.competencyLabel)} psikometrik sjt durumsal yargi`,
        ),
      );
    }
  }
  for (const proc of listFrom('candidateDomainKnowledge.ts', 'stationProcessCards')) {
    if (str(proc.id) && str(proc.title)) {
      out.push(
        entry(
          'aday',
          str(proc.title),
          `Alan Bilgisi · ${str(proc.category)}`,
          '/aday/alan-bilgisi',
          `${str(proc.summary)} ${str(proc.category)} havacilik istasyon surec`,
        ),
      );
    }
  }
  cache = out;
  return out;
}

export function searchEntries(query: string, limit = 24): SearchEntry[] {
  const q = normalize(query);
  if (!q) return [];
  const tokens = q.split(' ');
  const scored: { e: SearchEntry; score: number }[] = [];
  for (const e of getSearchIndex()) {
    if (!tokens.every((t) => e.haystack.includes(t))) continue;
    let score = 1;
    if (e.titleNorm === q) score = 100;
    else if (e.titleNorm.startsWith(q)) score = 50;
    else if (e.titleNorm.includes(q)) score = 20;
    else if (tokens.every((t) => e.titleNorm.includes(t))) score = 10;
    scored.push({ e, score });
  }
  return scored.sort((a, b) => b.score - a.score).slice(0, limit).map((s) => s.e);
}
