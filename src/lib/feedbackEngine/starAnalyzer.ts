export interface StarDraftInput {
  situation: string;
  task: string;
  action: string;
  result: string;
  competency?: string;
}

export interface StarDiagnostic {
  id: string;
  label: string;
  status: 'ok' | 'warn' | 'risk';
  detail: string;
}

export interface StarAnalysisResult {
  score: number;
  barsBand: '4–5' | '3' | '1–2';
  wordCount: number;
  estSeconds: number;
  iCount: number;
  weCount: number;
  hasQuantResult: boolean;
  diagnostics: StarDiagnostic[];
  targetedProbes: string[];
}

const TR_WORD_RE = /[a-zçğıöşü0-9]+/g;

const I_PRONOUNS = new Set(['ben', 'benim', 'bizzat', 'kendim', 'şahsen']);
const WE_PRONOUNS = new Set([
  'biz',
  'bizim',
  'bize',
  'bizi',
  'bizce',
  'ekipçe',
  'beraber',
  'birlikte',
  'hepimiz',
  'ortaklaşa',
]);

// Türkçe'de -dım/-dim/-tım/-tim vb. biten ama 1. tekil şahıs fiili olmayan yaygın isimler
const I_SUFFIX_EXCLUSIONS = new Set([
  'adım',
  'yardım',
  'yıldırım',
  'kaldırım',
  'yazılım',
  'dağıtım',
  'yatırım',
  'üretim',
  'yönetim',
  'denetim',
  'eğitim',
  'iletişim',
  'bakım',
  'katılım',
  'tasarım',
  'yaklaşım',
  'dönüşüm',
  'çözüm',
  'bölüm',
  'ölüm',
  'sunum',
  'durum',
  'kurum',
  'tutum',
  'sorum',
  'yorum',
  'doğum',
  'uyum',
]);

// Türkçe'de -dık/-dik/-tık/-tik vb. biten ama 1. çoğul şahıs fiili olmayan yaygın isim/sıfatlar
const WE_SUFFIX_EXCLUSIONS = new Set([
  'sandık',
  'fındık',
  'tanıdık',
  'bildik',
  'artık',
  'mantık',
  'pratik',
  'kritik',
  'statik',
  'teknik',
  'fizik',
  'lojik',
  'trafik',
  'grafik',
  'klasik',
  'etik',
  'kronik',
  'tipik',
  'dinamik',
  'sistematik',
  'otomatik',
  'lojistik',
  'analitik',
  'politik',
  'taktik',
  'metrik',
  'pazarlık',
  'hazırlık',
  'karşılık',
  'ağırlık',
  'yoğunluk',
]);

const I_VERB_SUFFIX_RE = /(?:dım|dim|dum|düm|tım|tim|tum|tüm)$/;
const WE_VERB_SUFFIX_RE = /(?:dık|dik|duk|dük|tık|tik|tuk|tük)$/;

const QUANT_UNIT_RE =
  /(?:^|[^a-zçğıöşü0-9])(dk|dakika|saat|gün|hafta|ay|tl|eur|usd|kişi|uçuş|puan|kat)(?=$|[^a-zçğıöşü0-9])/;

function toTrLower(text: string): string {
  return text.toLocaleLowerCase('tr-TR');
}

function countWords(text: string): number {
  const trimmed = text.trim();
  if (!trimmed) return 0;
  return trimmed.split(/\s+/).length;
}

function tokenizeTr(text: string): string[] {
  const lower = toTrLower(text);
  return lower.match(TR_WORD_RE) ?? [];
}

function hasQuantEvidence(text: string): boolean {
  const lower = toTrLower(text);
  if (!lower.trim()) return false;
  if (/\d/.test(lower) || lower.includes('%')) return true;
  return QUANT_UNIT_RE.test(lower);
}

function countOwnershipSignals(actionText: string): { iCount: number; weCount: number } {
  const tokens = tokenizeTr(actionText);
  let iCount = 0;
  let weCount = 0;

  for (const token of tokens) {
    if (I_PRONOUNS.has(token)) {
      iCount += 1;
      continue;
    }
    if (WE_PRONOUNS.has(token)) {
      weCount += 1;
      continue;
    }
    if (token.length >= 4 && I_VERB_SUFFIX_RE.test(token) && !I_SUFFIX_EXCLUSIONS.has(token)) {
      iCount += 1;
      continue;
    }
    if (token.length >= 4 && WE_VERB_SUFFIX_RE.test(token) && !WE_SUFFIX_EXCLUSIONS.has(token)) {
      weCount += 1;
    }
  }

  return { iCount, weCount };
}

export function analyzeStarDraft(draft: StarDraftInput): StarAnalysisResult {
  const sitWords = countWords(draft.situation);
  const taskWords = countWords(draft.task);
  const actWords = countWords(draft.action);
  const resWords = countWords(draft.result);
  const wordCount = sitWords + taskWords + actWords + resWords;
  const estSeconds = wordCount > 0 ? Math.round((wordCount / 130) * 60) : 0;

  const { iCount, weCount } = countOwnershipSignals(draft.action);
  const isWeStarRisk = actWords > 0 && weCount > iCount && weCount >= 2;

  const hasQuantResult = hasQuantEvidence(draft.result);
  const hasQuantSituation = hasQuantEvidence(draft.situation);

  const introRatio = wordCount > 0 ? (sitWords + taskWords) / wordCount : 0;
  const actionRatio = wordCount > 0 ? actWords / wordCount : 0;
  const hasCompetency = Boolean(draft.competency && draft.competency.trim().length > 0);

  const diagnostics: StarDiagnostic[] = [];
  const probes: string[] = [];

  // 1. Bireysel sahiplenme (I vs We) — max 25 puan
  let ownershipPoints = 0;
  if (actWords === 0) {
    ownershipPoints = 0;
    diagnostics.push({
      id: 'ownership',
      label: 'Bireysel Sahiplenme ("Ben" Dili)',
      status: 'risk',
      detail: 'Eylem (A) bölümü boş. Değerlendirici yalnızca sizin bizzat attığınız adımlara puan verir.',
    });
    probes.push(
      'Bu olayda ekipten bağımsız olarak bizzat sizin üstlendiğiniz ilk 2–3 somut aksiyon neydi?',
    );
  } else if (isWeStarRisk) {
    ownershipPoints = 5;
    diagnostics.push({
      id: 'ownership',
      label: 'Bireysel Sahiplenme (We-STAR Riski)',
      status: 'risk',
      detail: `Eylem (A) bölümünde çoğul "Biz" dili baskın (${weCount} "Biz" / ${iCount} "Ben"). Değerlendirici kişisel katkınızı ayrıştıramaz.`,
    });
    probes.push(
      'Anlatımınızda "biz" ifadesi baskın; burada ekipten ayrışan, bizzat sizin aldığınız karar ve yaptığınız müdahale hangisiydi?',
    );
  } else if (iCount === 0) {
    ownershipPoints = 10;
    diagnostics.push({
      id: 'ownership',
      label: 'Bireysel Sahiplenme ("Ben" Dili)',
      status: 'warn',
      detail:
        'Eylem (A) bölümünde net 1. tekil şahıs fiili ("analiz ettim", "tasarladım", "yönettim" vb.) tespit edilmedi.',
    });
    probes.push(
      'Bu süreçte tam olarak hangi adımı siz önerdiniz veya uyguladınız; rolünüzün sınırını netleştirebilir misiniz?',
    );
  } else if (weCount >= 2 && weCount === iCount) {
    ownershipPoints = 16;
    diagnostics.push({
      id: 'ownership',
      label: 'Bireysel Sahiplenme ("Ben" Dili)',
      status: 'warn',
      detail: `"Ben" (${iCount}) ve "Biz" (${weCount}) dili eşit. Kendi karar ve eylemlerinizi biraz daha öne çıkarın.`,
    });
    probes.push(
      'Ekiple yürüttüğünüz kısımdan ayrı olarak, süreci kırılma noktasında sizin yönlendirdiğiniz an hangisiydi?',
    );
  } else {
    ownershipPoints = iCount >= 2 ? 25 : 20;
    diagnostics.push({
      id: 'ownership',
      label: 'Bireysel Sahiplenme ("Ben" Dili)',
      status: 'ok',
      detail: `Eylem (A) bölümünde bireysel sahiplenme güçlü (${iCount} "Ben" / ${weCount} "Biz" sinyali).`,
    });
  }

  // 2. Sayısal kanıt (Result & Situation) — max 25 puan
  let quantPoints = 0;
  if (hasQuantResult && hasQuantSituation) {
    quantPoints = 25;
    diagnostics.push({
      id: 'quant-evidence',
      label: 'Ölçülebilir Kanıt (S & R)',
      status: 'ok',
      detail: 'Hem Durum (S) ölçeği hem de Sonuç (R) etkisi sayısal/ölçülebilir verilerle desteklenmiş.',
    });
  } else if (hasQuantResult) {
    quantPoints = 20;
    diagnostics.push({
      id: 'quant-evidence',
      label: 'Ölçülebilir Kanıt (S & R)',
      status: 'ok',
      detail:
        'Sonuç (R) bölümünde sayısal kanıt var. Durum (S) bölümüne başlangıç ölçeği (kişi, süre, hacim) eklemek kontrastı daha da güçlendirir.',
    });
  } else if (hasQuantSituation) {
    quantPoints = 10;
    diagnostics.push({
      id: 'quant-evidence',
      label: 'Ölçülebilir Kanıt (S & R)',
      status: 'warn',
      detail:
        'Durum (S) bölümünde ölçek verisi var ancak Sonuç (R) bölümünde somut rakam, yüzde, süre veya maliyet kanıtı eksik.',
    });
    probes.push(
      'Elde ettiğiniz sonucu hangi somut rakam, yüzde, süre veya kalite göstergesiyle doğruladınız?',
    );
  } else {
    quantPoints = 0;
    diagnostics.push({
      id: 'quant-evidence',
      label: 'Ölçülebilir Kanıt (S & R)',
      status: 'risk',
      detail:
        'Sonuç (R) ve Durum (S) bölümlerinde ölçülebilir veri (%, dk, saat, kişi, TL, puan vb.) tespit edilmedi.',
    });
    probes.push(
      'Bu müdahalenin etkisini sayısal olarak (süre, yüzde, hata oranı veya maliyet) nasıl ölçtünüz?',
    );
  }

  // 3. Konuşma süresi — max 20 puan
  let durationPoints = 0;
  if (wordCount === 0) {
    durationPoints = 0;
    diagnostics.push({
      id: 'duration',
      label: 'Konuşma Süresi',
      status: 'risk',
      detail: 'Taslak henüz boş (0 kelime / 0 sn). Hedef aralık 90–135 saniyedir.',
    });
  } else if (estSeconds >= 90 && estSeconds <= 135) {
    durationPoints = 20;
    diagnostics.push({
      id: 'duration',
      label: 'Konuşma Süresi',
      status: 'ok',
      detail: `Tahmini anlatım süresi ${estSeconds} sn (${wordCount} kelime) — 90–135 sn ideal bandında.`,
    });
  } else if (estSeconds < 50) {
    durationPoints = 4;
    diagnostics.push({
      id: 'duration',
      label: 'Konuşma Süresi',
      status: 'risk',
      detail: `Tahmini süre ${estSeconds} sn (${wordCount} kelime) — 50 saniyenin altında ve çok kısa. Davranışsal kanıt derinliği yetersiz.`,
    });
    probes.push(
      'Hikâyede karşılaştığınız en kritik engel veya itiraz neydi ve o anda planınızı nasıl uyarladınız?',
    );
  } else if (estSeconds > 150) {
    durationPoints = 6;
    diagnostics.push({
      id: 'duration',
      label: 'Konuşma Süresi',
      status: 'risk',
      detail: `Tahmini süre ${estSeconds} sn (${wordCount} kelime) — 2 dakika (150 sn) sınırını aşıyor; değerlendirici akışı bölebilir.`,
    });
    probes.push(
      'Bu vakayı tam 90 saniyede özetlemeniz gerekse, Durum kısmından neleri çıkarıp hangi tek kritik eylemi korurdunuz?',
    );
  } else if (estSeconds < 90) {
    durationPoints = 14;
    diagnostics.push({
      id: 'duration',
      label: 'Konuşma Süresi',
      status: 'warn',
      detail: `Tahmini süre ${estSeconds} sn (${wordCount} kelime) — biraz kısa; Eylem ve Sonuç detaylarını 90–135 sn bandına yaklaştırın.`,
    });
  } else {
    durationPoints = 14;
    diagnostics.push({
      id: 'duration',
      label: 'Konuşma Süresi',
      status: 'warn',
      detail: `Tahmini süre ${estSeconds} sn (${wordCount} kelime) — 2 dakika sınırına yaklaşıyor; girişi sıkılaştırabilirsiniz.`,
    });
  }

  // 4. S+T giriş dengesi — max 10 puan
  let balancePoints = 0;
  const introPct = Math.round(introRatio * 100);
  if (wordCount === 0) {
    balancePoints = 0;
    diagnostics.push({
      id: 'intro-balance',
      label: 'S+T / A+R Dengesi',
      status: 'risk',
      detail: 'Bölüm dağılımı hesaplanabilmesi için STAR alanlarını doldurun.',
    });
  } else if (introRatio > 0.45) {
    balancePoints = 2;
    diagnostics.push({
      id: 'intro-balance',
      label: 'S+T / A+R Dengesi',
      status: 'warn',
      detail: `Durum + Görev (S+T) anlatımın %${introPct}'ini kaplıyor (%45 üzeri). Girişi kısaltıp Eylem ve Sonuca yer açın.`,
    });
    probes.push(
      'Arka planı 2 cümlede özetleseniz, asıl fark yarattığınız Eylem adımlarını nasıl detaylandırırdınız?',
    );
  } else if (actionRatio < 0.3) {
    balancePoints = 5;
    diagnostics.push({
      id: 'intro-balance',
      label: 'S+T / A+R Dengesi',
      status: 'warn',
      detail: `Eylem (A) bölümü toplam anlatımın %${Math.round(actionRatio * 100)}'i (%30 altı). Kendi uygulama adımlarınızı genişletin.`,
    });
  } else {
    balancePoints = 10;
    diagnostics.push({
      id: 'intro-balance',
      label: 'S+T / A+R Dengesi',
      status: 'ok',
      detail: `Giriş oranı %${introPct} (%45 altında); ağırlık sağlıklı biçimde Eylem ve Sonuçta.`,
    });
  }

  // 5. Sonuç (R) derinliği — max 10 puan
  let resultPoints = 0;
  if (resWords === 0) {
    resultPoints = 0;
    diagnostics.push({
      id: 'result-depth',
      label: 'Sonuç (R) Derinliği',
      status: 'risk',
      detail: 'Sonuç (R) bölümü boş. Olayın somut çıktısını ve kalıcı etkisini ekleyin.',
    });
    probes.push(
      'Aldığınız aksiyonların operasyon ve ekip üzerindeki somut sonucu ne oldu; çözüm kalıcı hale geldi mi?',
    );
  } else if (resWords < 12) {
    resultPoints = 4;
    diagnostics.push({
      id: 'result-depth',
      label: 'Sonuç (R) Derinliği',
      status: 'warn',
      detail: `Sonuç (R) bölümü ${resWords} kelime (< 12 kelime). Ölçülen etkiyi, sürdürülebilirliği ve çıkardığınız dersi ekleyin.`,
    });
    probes.push(
      'Bu olay kapandıktan sonra elde edilen sonuç ne kadar süre korundu ve sürece kalıcı ne eklediniz?',
    );
  } else {
    resultPoints = resWords >= 20 ? 10 : 8;
    diagnostics.push({
      id: 'result-depth',
      label: 'Sonuç (R) Derinliği',
      status: 'ok',
      detail: `Sonuç (R) bölümü ${resWords} kelime ile yeterli derinlikte.`,
    });
  }

  // 6. Yetkinlik bağlantısı — max 10 puan
  let competencyPoints = 0;
  if (!hasCompetency) {
    competencyPoints = 0;
    diagnostics.push({
      id: 'competency-link',
      label: 'Yetkinlik Bağlantısı',
      status: 'warn',
      detail: 'Hedef yetkinlik seçilmemiş. Hikâyenin hangi yetkinliğe kanıt olduğunu netleştirin.',
    });
    probes.push(
      'Bu deneyimi mülakatta hangi temel yetkinliğin (örn. Liderlik, Problem Çözme, İletişim) kanıtı olarak konumlandırıyorsunuz?',
    );
  } else {
    competencyPoints = 10;
    diagnostics.push({
      id: 'competency-link',
      label: 'Yetkinlik Bağlantısı',
      status: 'ok',
      detail: `Hikâye "${draft.competency!.trim()}" yetkinliğine bağlanmış.`,
    });
  }

  const score = Math.max(
    0,
    Math.min(
      100,
      ownershipPoints +
        quantPoints +
        durationPoints +
        balancePoints +
        resultPoints +
        competencyPoints,
    ),
  );

  let barsBand: '4–5' | '3' | '1–2';
  if (score >= 75 && !isWeStarRisk && hasQuantResult) {
    barsBand = '4–5';
  } else if (score >= 45) {
    barsBand = '3';
  } else {
    barsBand = '1–2';
  }

  // 2–3 hedefli sıkıştırma sorusu garantisi
  const fallbackProbes = [
    'Bu kararı alırken hangi alternatifi bilinçli olarak elediniz ve neden?',
    'Aynı durum bugün daha kısıtlı kaynakla yaşansa hangi adımı farklı atardınız?',
    'Süreçte en çok direnç gösteren paydaşı somut olarak nasıl ikna ettiniz?',
  ];
  const uniqueProbes: string[] = [];
  for (const p of [...probes, ...fallbackProbes]) {
    if (!uniqueProbes.includes(p)) {
      uniqueProbes.push(p);
    }
    if (uniqueProbes.length >= 3) break;
  }

  return {
    score,
    barsBand,
    wordCount,
    estSeconds,
    iCount,
    weCount,
    hasQuantResult,
    diagnostics,
    targetedProbes: uniqueProbes,
  };
}
