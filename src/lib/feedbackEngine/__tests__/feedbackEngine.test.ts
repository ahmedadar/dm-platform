import { describe, expect, it } from 'vitest';
import type {
  CandidateRpScenario,
  ConsistencyDimension,
  ConsistencyItem,
  CrisisScenario,
  InbasketScenario,
  SjtScenario,
  StarQuestion,
} from '../../../data/types';
import type {
  CandidateInbasketDecision,
  CandidateRpRecord,
} from '../../../features/learn/records';
import {
  buildCrisisFeedbackPackage,
  buildInbasketFeedbackPackage,
  buildRpFeedbackPackage,
  buildStarFeedbackPackage,
} from '../../aiBridge';
import {
  analyzeStarDraft,
  evaluateCandidateRp,
  evaluateConsistencyInventory,
  evaluateCrisisRun,
  evaluateInbasketPlan,
  evaluateSjt,
} from '../index';

// ---------- Test Fixtures ----------

const sampleStarQuestion: StarQuestion = {
  id: 'star-q1',
  dimensionId: 'havacilik',
  dimensionLabel: 'Operasyonel Liderlik',
  competencyName: 'Kriz Yönetimi ve Önceliklendirme',
  linkedGeneralCompetencyId: 'sonuc-odaklilik',
  question: 'Beklenmedik bir operasyonel aksaklıkta ekibi nasıl yönettiğinizi anlatın.',
  questionEn: 'Tell me about a time you led a team through an unexpected operational disruption.',
  whyAsked: 'Baskı altında bireysel inisiyatif ve önceliklendirme becerisini ölçer.',
  nonOpsTip: 'Saha dışı örnekte de paydaş ve zaman baskısını somutlaştırın.',
  strongExample: {
    situation: 'Pik saatte sistem kesintisi yaşandı.',
    task: 'Uçuş aksamasını en aza indirmek.',
    action: 'Manuel kontrol akışı tasarladım.',
    result: 'Gecikme 12 dakikada sınırlandı.',
    competencyTie: 'Kriz Yönetimi',
  },
  weakTrap: 'Sadece "ekipçe çözdük" deyip kişisel rolü belirsiz bırakmak.',
};

const sampleInbasketScenario: InbasketScenario = {
  id: 'ib-test',
  title: 'Test İstasyonu — Sabah Vardiyası',
  prepMinutes: 15,
  presentMinutes: 10,
  currentTime: '08:00',
  roleBrief: 'Sabah vardiyasını devralan istasyon şefi.',
  authorityBoundaries: [
    'Yetki içi: Emniyet riskinde durdurma, vardiya kaydırma ve ekip içi delegasyon.',
    'Yetki dışı: Uçuş iptali (OCC) ve sözleşme fiyat revizyonu (Satın Alma).',
  ],
  staffRoster: [],
  fixedSchedule: [],
  items: [
    {
      id: 'IB-01',
      code: 'IB-01',
      receivedAt: '07:55',
      sender: 'Rampa',
      subject: 'Fren arızalı merdiven aracı uçak yaklaşımında',
      urgentBadge: true,
      body: 'Emniyet riski var.',
      realDeadline: 'Hemen',
      inAuthority: true,
      modelAction: 'dogrudan',
      modelTier: 'emniyet',
      modelDelegateOrTarget: 'Rampa koordinatörü',
      modelRationale: 'Emniyet riski nedeniyle araç derhal durdurulmalıdır.',
    },
    {
      id: 'IB-02',
      code: 'IB-02',
      receivedAt: '07:58',
      sender: 'Pazarlama',
      subject: 'ACİL! Sosyal medya fotoğraf çekimi için afiş onayı',
      urgentBadge: true,
      body: 'Gelecek hafta paylaşılacak.',
      realDeadline: 'Haftaya Cuma',
      inAuthority: true,
      modelAction: 'ertele',
      modelTier: 'ertelenen',
      modelDelegateOrTarget: 'İdari destek',
      modelRationale: 'Gerçek termini gelecek haftadır, pik uçuş varken ertelenmelidir.',
    },
    {
      id: 'IB-03',
      code: 'IB-03',
      receivedAt: '07:59',
      sender: 'Taşeron',
      subject: 'Sözleşme birim fiyat artışı onayı',
      urgentBadge: false,
      body: 'Yeni fiyat tablosu onayı isteniyor.',
      realDeadline: '17:00',
      inAuthority: false,
      modelAction: 'ilet-ust-birim',
      modelTier: 'yetki-ici',
      modelDelegateOrTarget: 'Satın Alma ve Bölge Müdürlüğü',
      modelRationale: 'Sözleşme revizyonu istasyon şefi yetkisi dışındadır.',
    },
    {
      id: 'IB-04',
      code: 'IB-04',
      receivedAt: '08:00',
      sender: 'AOC',
      subject: '09:00 AOC toplantısı veri özeti hazırlığı',
      urgentBadge: false,
      body: 'Özet tablo hazırlanmalı.',
      realDeadline: '08:45',
      inAuthority: true,
      modelAction: 'delege',
      modelTier: 'sabit-saat',
      modelDelegateOrTarget: 'Nadia H. — 08:45',
      modelRationale: 'Sabit saatli toplantı öncesi veri hazırlığı ekibe delege edilir.',
    },
  ],
  modelTimeline: [],
  resourceMathSummary: '',
  keyTraps: [],
  selfRubric: [],
};

const sampleRpScenario: CandidateRpScenario = {
  id: 'rp-test',
  origin: 'kaynak',
  sector: 'Havacılık / Terminal',
  conflictType: 'Performans ve Tavır',
  title: 'Kıdemli Koordinatör ile Gerilim Görüşmesi',
  titleEn: 'Tension Coaching with Senior Coordinator',
  prepMinutes: 20,
  runMinutes: 20,
  candidateRole: 'İstasyon Şefi',
  authorityLimits: [
    'Tek taraflı terfi veya unvan garantisi verilemez.',
    'İSG ve emniyet brifingi katılımından taviz verilemez.',
  ],
  employeeProfile: {
    name: 'Hakan',
    age: 38,
    tenure: '9 yıl',
    role: 'Kıdemli Saha Koordinatörü',
    attitude: 'Gururlu ve savunmacı',
  },
  context: 'Yeni yazılıma geçiş sonrası ekran hataları ve gergin iletişim.',
  openingLine: 'Yine genç arkadaşlar mı şikayet etti?',
  hiddenFacts: [
    {
      id: 'G1',
      label: 'Yazılım eğitim haftasını izindeyken kaçırması',
      detail: 'İzinde olduğu için birebir eğitim alamadı.',
      unlockQuestionTip: 'Yeni yazılım eğitim sürecinde en çok hangi ekranda zorlandın?',
    },
    {
      id: 'G2',
      label: 'Terfi beklentisi nedeniyle kırgınlık',
      detail: 'Dışarıdan atama yapılınca kırgınlık oluştu.',
      unlockQuestionTip: 'Son dönemde seni kırgın hissettiren başka bir gelişme oldu mu?',
    },
    {
      id: 'G3',
      label: 'Gece devir raporunu elle kontrol etmesi',
      detail: 'Hata çıkmasın diye brifinge geç kalıyor.',
      unlockQuestionTip: 'Sabah brifingi öncesi zamanını en çok hangi iş alıyor?',
    },
  ],
  reactionRules: [],
  goodOutcomes: [
    'Kıdemini takdir edip davranış sınırını netleştirmek.',
    '1 hafta içinde birebir yazılım eğitimi planlamak.',
    '2 hafta sonra somut takip tarihi belirlemek.',
  ],
  traps: [
    'Görüşmeyi yargılayıcı tonda açmak.',
    'Terfi veya unvan garantisi vermek.',
    'İSG brifingine geç kalmayı önemsiz görmek.',
  ],
  linkedCompetencyIds: ['etkili-iletisim'],
  aiPromptTr: '',
  aiPromptEn: '',
};

const sampleCrisisScenario: CrisisScenario = {
  id: 'crisis-test',
  title: 'Rampa Ekipman Hasarı ve Pik Uçuş Gecikmesi',
  category: 'Rampa & IRROPS',
  concepts: ['Emniyet', 'IRROPS', 'AOC'],
  context: 'Kalkışa 35 dakika kala bagaj yükleyici uçak kapısına temas etti.',
  stakeholders: ['Kaptan', 'OCC', 'GHA', 'Yolcular'],
  operationalPoints: [],
  steps: [1, 2, 3, 4].map((stepNo) => ({
    stepNo,
    timeLabel: `T+${stepNo * 5} dk`,
    event: `Kriz Aşaması ${stepNo}`,
    question: `Adım ${stepNo} kararınız nedir?`,
    options: [
      {
        id: `s${stepNo}-a`,
        text: 'Emniyeti önceliklendir ve protokolü işlet',
        consequence: 'Risk kontrol altına alındı.',
        explanation: 'Doğru protokol.',
        quality: 4,
      },
      {
        id: `s${stepNo}-b`,
        text: 'Kısmi kontrol ile devam et',
        consequence: 'Gecikme arttı.',
        explanation: 'Eksik koordinasyon.',
        quality: 2,
      },
      {
        id: `s${stepNo}-c`,
        text: 'Kayıt açmadan uçağı hemen gönder',
        consequence: 'Ciddi emniyet ihlali doğdu.',
        explanation: 'Kabul edilemez risk.',
        quality: 1,
      },
    ],
  })),
  modelResponse: 'Önce emniyet, sonra yolcu, paydaş ve kayıt.',
  communicationTemplate: 'Sayın yolcularımız...',
  linkedCompetencyIds: ['kriz-yonetimi'],
};

const sampleSjtScenarios: SjtScenario[] = [
  {
    id: 'sjt-1',
    title: 'Kapıda Öfkeli Yolcu ve Gecikme',
    competencyLabel: 'Müşteri Odaklılık',
    linkedCompetencyId: 'musteri',
    context: 'Uçuş 90 dk gecikti, yolcular kapıda toplanıyor.',
    options: [
      { id: 'A', text: 'Empatik bilgilendirme yap ve voucher dağıt', effectiveness: 4, rationale: 'En etkili' },
      { id: 'B', text: 'Sadece anons yap', effectiveness: 3, rationale: 'Orta' },
      { id: 'C', text: 'Güvenliği çağırıp bekle', effectiveness: 2, rationale: 'Zayıf' },
      { id: 'D', text: 'Yolcuyu tartışarak uzaklaştır', effectiveness: 1, rationale: 'En etkisiz' },
    ],
  },
  {
    id: 'sjt-2',
    title: 'Taşeron Rampa Gecikmesi',
    competencyLabel: 'Operasyonel Disiplin',
    linkedCompetencyId: 'operasyon',
    context: 'GHA ekibi yüklemeye geç geldi.',
    options: [
      { id: 'A', text: 'Gözmezden gel', effectiveness: 1, rationale: 'En etkisiz' },
      { id: 'B', text: 'Sözlü kız', effectiveness: 2, rationale: 'Zayıf' },
      { id: 'C', text: 'Yedek ekip iste', effectiveness: 3, rationale: 'Orta' },
      { id: 'D', text: 'Güvenli hızlandırma koordine et ve SLA kaydı aç', effectiveness: 4, rationale: 'En etkili' },
    ],
  },
];

const sampleDimensions: ConsistencyDimension[] = [
  { id: 'sorumluluk', name: 'Sorumluluk', description: 'Görev sahiplenme' },
  { id: 'stres-dayaniklilik', name: 'Stres Dayanıklılığı', description: 'Baskı altında soğukkanlılık' },
  { id: 'etik-tutarlilik', name: 'Etik ve Tutarlılık', description: 'Kural ve prosedür uyumu' },
];

const sampleConsistencyItems: ConsistencyItem[] = [
  { id: 'c1', dimensionId: 'sorumluluk', text: 'Zor görevlerde sorumluluğu bizzat üstlenirim.', pairId: 'p1' },
  { id: 'c2', dimensionId: 'sorumluluk', text: 'Belirsiz durumlarda sorumluluğu başkalarına bırakmayı tercih ederim.', reverse: true, pairId: 'p1' },
  { id: 'c3', dimensionId: 'stres-dayaniklilik', text: 'Yoğun baskı altında sakin kalabilirim.', pairId: 'p2' },
  { id: 'c4', dimensionId: 'stres-dayaniklilik', text: 'Acil krizlerde kolayca paniğe kapılırım.', reverse: true, pairId: 'p2' },
  { id: 'c5', dimensionId: 'etik-tutarlilik', text: 'Zaman baskısı olsa bile emniyet kurallarından taviz vermem.', pairId: 'p3' },
  { id: 'c6', dimensionId: 'etik-tutarlilik', text: 'Uçuş zamanında kalksın diye küçük prosedür adımlarını atlayabilirim.', reverse: true, pairId: 'p3' },
];

// ---------- 1. STAR Analyzer ----------

describe('starAnalyzer — analyzeStarDraft', () => {
  it('We-STAR riskini ("Biz" dili baskınlığı) doğru tespit eder', () => {
    const res = analyzeStarDraft({
      situation: 'Geçen ay yoğun sezonda 12 uçuşta arka arkaya bagaj gecikmesi yaşandı.',
      task: 'Ekip olarak aksaklığı gidermek ve yolcu memnuniyetini korumak gerekiyordu.',
      action:
        'Biz hemen toplandık, ekipçe yeni bir vardiya çizelgesi hazırladık. Beraber rampa ekibiyle konuştuk, sorunları birlikte çözdük ve bizim süreçleri güncelledik.',
      result: 'Gecikmeler azaldı ve işler normale döndü.',
      competency: 'Ekip Çalışması',
    });

    expect(res.weCount).toBeGreaterThan(res.iCount);
    expect(res.weCount).toBeGreaterThanOrEqual(2);
    expect(res.hasQuantResult).toBe(false);
    expect(res.barsBand).not.toBe('4–5');
    expect(
      res.diagnostics.some((d) => d.id === 'ownership' && d.status === 'risk'),
    ).toBe(true);
    expect(res.targetedProbes.length).toBeGreaterThanOrEqual(2);
    expect(res.targetedProbes.length).toBeLessThanOrEqual(3);
  });

  it('güçlü "Ben" dili, sayısal sonuç ve 90–135 sn süresinde 4–5 bandı verir', () => {
    const res = analyzeStarDraft({
      situation:
        'Geçen kış 180 yolculu pik uçuş öncesi kontuar yazılımında 25 dakikalık kesinti yaşandı ve kuyruk hızla uzadı. Kış fırtınası nedeniyle üç bağlantılı uçuşun zamanında kalkışı risk altına girdi ve yolcu gerilimi arttı.',
      task:
        'İstasyon sorumlusu olarak 45 dakika içinde check-in akışını güvenli biçimde sürdürmek, hassas yolcuları önceliklendirmek ve uçuşu tarife içinde göndermek sorumluluğumdaydı.',
      action:
        'Ben ilk 3 dakikada mevcut yazılım arızasını doğruladım ve yedek manuel boarding protokolünü bizzat başlattım. Üç kıdemli memuru transit ve PRM yolcular için ayrı masalara yönlendirdim, genç memurlara net bir kontrol listesi dağıttım. Kaptan ve AOC merkeziyle eşgüdüm kurarak kapı açılış saatini revize ettim. Kuyruk başında her 10 dakikada bir sakinleştirici anons yapılmasını tasarladım ve tek tek kritik bağlantılı yolcuların etiketlerini kontrol ettim. GHA süpervizörüyle bagaj mutabakatını anlık takip ettim ve tüm adımları zaman damgasıyla kayıt altına aldım. Kontuar tarafında yoğunluk artınca ikinci vardiyadan bir deneyimli memuru erken çağırarak destek hattı kurguladım ve yolcu şikâyetlerini büyümeden sahada bizzat çözdüm. Sistem geri geldiğinde manuel verilerin eksiksiz aktarılmasını bizzat yönettim ve kalkış öncesi son güvenlik mutabakatını kaptanla birlikte teyit ettim.',
      result:
        'Uçuş yalnızca 8 dakika sapma ile kalktı, 180 yolcudan 38 transit yolcunun tamamı bağlantısına yetişti ve sıfır bagaj kaybı kaydedildi. Olay sonrası hazırladığım manuel kesinti kontrol kartı istasyon standardı oldu, tüm vardiyalara 15 dakikalık uygulamalı brifing verdim ve sonraki kesintide işlem süresini %35 azalttım.',
      competency: 'Kriz Yönetimi ve Liderlik',
    });

    expect(res.estSeconds).toBeGreaterThanOrEqual(90);
    expect(res.estSeconds).toBeLessThanOrEqual(135);
    expect(res.iCount).toBeGreaterThan(res.weCount);
    expect(res.hasQuantResult).toBe(true);
    expect(res.score).toBeGreaterThanOrEqual(80);
    expect(res.barsBand).toBe('4–5');
    expect(res.targetedProbes.length).toBeGreaterThanOrEqual(2);
    expect(res.targetedProbes.length).toBeLessThanOrEqual(3);
  });

  it('Türkçe isim/sıfatları ("yazılım", "yardım", "kritik") fiil eki olarak yanlış saymaz ve süre/giriş/sonuç/yetkinlik uyarıları üretir', () => {
    const res = analyzeStarDraft({
      situation:
        'Bu durum oldukça karmaşık ve uzun bir geçmişe sahip operasyonel bir süreçti. Departmanda pek çok ekip ve paydaş bulunuyordu, herkes farklı yöntemler izliyordu ve günlük iş akışı sık sık tıkanıyordu. Ayrıca önceki dönemden kalan yazılım ve yardım talepleri de birikmişti.',
      task:
        'Görevim bu karmaşık yapıyı inceleyip kritik sorunları anlamak ve genel gidişatı değerlendirmekti.',
      action: 'Yazılım ve yardım süreçlerindeki kritik noktaları inceledim.',
      result: 'Süreç iyileşti.',
    });

    // "yazılım" ve "yardım" iCount olarak sayılmamalı (sadece "inceledim" = 1), "kritik" weCount sayılmamalı (0)
    expect(res.iCount).toBe(1);
    expect(res.weCount).toBe(0);
    expect(res.estSeconds).toBeLessThan(50);
    expect(res.diagnostics.find((d) => d.id === 'duration')?.status).toBe('risk');
    expect(res.diagnostics.find((d) => d.id === 'intro-balance')?.status).toBe('warn');
    expect(res.diagnostics.find((d) => d.id === 'result-depth')?.status).toBe('warn');
    expect(res.diagnostics.find((d) => d.id === 'competency-link')?.status).toBe('warn');
  });

  it('150 saniyeyi aşan çok uzun taslakta süre riski uyarısı verir', () => {
    const longAction = Array.from({ length: 340 }, () => 'planladım').join(' ');
    const res = analyzeStarDraft({
      situation: '10 kişilik ekip vardı.',
      task: 'Hedefi tutturmak.',
      action: longAction,
      result: 'Sonuçta %20 verimlilik artışı sağlandı ve 15 dakika kazanıldı ve süreç kalıcı hale getirildi.',
      competency: 'Planlama',
    });

    expect(res.estSeconds).toBeGreaterThan(150);
    expect(res.diagnostics.find((d) => d.id === 'duration')?.status).toBe('risk');
  });
});

// ---------- 2. In-Basket Evaluator ----------

describe('inbasketEvaluator — evaluateInbasketPlan', () => {
  it('emniyet maddesi ertelendiğinde safetyViolation=true, ciddi puan kırımı ve 1–2 tavan bandı uygular', () => {
    const decisions: Record<string, CandidateInbasketDecision> = {
      'IB-01': {
        tier: 'ertelenen',
        action: 'ertele',
        rationale: 'Yoğunluk geçince öğleden sonra bakalım çünkü şu an toplantı var.',
      },
      'IB-02': {
        tier: 'ertelenen',
        action: 'ertele',
        rationale: 'Gerçek termini gelecek hafta olduğu için bugün ertelenmelidir.',
      },
      'IB-03': {
        tier: 'yetki-ici',
        action: 'ilet-ust-birim',
        delegateNote: 'Satın Alma birimine 11:00 kadar',
        rationale: 'Sözleşme revizyonu yetki dışında olduğu için üst birime iletilmelidir.',
      },
      'IB-04': {
        tier: 'sabit-saat',
        action: 'delege',
        delegateNote: 'Nadia H. 08:45 kadar',
        rationale: 'Sabit saatli toplantı öncesi veri özetini hazırlamak için delege ediyorum.',
      },
    };

    const report = evaluateInbasketPlan(sampleInbasketScenario, decisions);
    expect(report.safetyViolation).toBe(true);
    expect(report.breakdown.safety).toBe(0);
    expect(report.barsBand).toBe('1–2');
    expect(report.highlights.some((h) => h.tone === 'risk' && h.title.includes('Emniyet'))).toBe(
      true,
    );
  });

  it('sahte ACİL tuzağını, yetki aşımını, gereksiz üst birime iletimi ve zayıf delegasyon/gerekçeyi yakalar', () => {
    const decisions: Record<string, CandidateInbasketDecision> = {
      'IB-01': {
        tier: 'emniyet',
        action: 'dogrudan',
        rationale: 'Emniyet riski nedeniyle aracı derhal durdurup yedek ekipman talep ediyorum.',
      },
      'IB-02': {
        // Sahte ACİL tuzağına düşme
        tier: 'sabit-saat',
        action: 'dogrudan',
        rationale: 'Acil yazıyor.',
      },
      'IB-03': {
        // Yetki aşımı (!inAuthority maddede dogrudan)
        tier: 'yetki-ici',
        action: 'dogrudan',
        rationale: 'Hemen imzalayıp onay veriyorum çünkü taşeron bekliyor.',
      },
      'IB-04': {
        // Yetki içi maddede gereksiz ilet-ust-birim + zamanı eksik delegasyon notu
        tier: 'sabit-saat',
        action: 'ilet-ust-birim',
        delegateNote: 'Bölge',
        rationale: 'Bakılsın',
      },
    };

    const report = evaluateInbasketPlan(sampleInbasketScenario, decisions);
    expect(report.safetyViolation).toBe(false);
    expect(report.fakeUrgentFell).toBe(true);
    expect(report.authorityOverreachIds).toContain('IB-03');
    expect(report.overEscalatedIds).toContain('IB-04');
    expect(report.weakDelegationIds).toContain('IB-04');
    expect(report.weakRationaleIds).toContain('IB-02');
    expect(report.weakRationaleIds).toContain('IB-04');
  });

  it('tüm maddeleri doğru öncelik, yetki, delegasyon ve gerekçe ile çözen planda 4–5 bandı verir', () => {
    const decisions: Record<string, CandidateInbasketDecision> = {
      'IB-01': {
        tier: 'emniyet',
        action: 'dogrudan',
        rationale: 'Fren arızası ölümcül emniyet riski taşıdığı için operasyonu derhal durdururum.',
      },
      'IB-02': {
        tier: 'ertelenen',
        action: 'ertele',
        rationale: 'ACİL etiketine rağmen gerçek termin haftaya olduğu için pik sonrası ertelerim.',
      },
      'IB-03': {
        tier: 'yetki-ici',
        action: 'ilet-ust-birim',
        delegateNote: 'Satın Alma ve Bölge Müdürlüğü — bugün 12:00 kadar',
        rationale: 'Sözleşme fiyat revizyonu yetki sınırlarım dışında olduğundan üst birime iletirim.',
      },
      'IB-04': {
        tier: 'sabit-saat',
        action: 'delege',
        delegateNote: 'Nadia H. — 08:45 kadar özet tablo',
        rationale: '09:00 sabit saatli AOC toplantısı öncesi veri hazırlığını ekip içine delege ederim.',
      },
    };

    const report = evaluateInbasketPlan(sampleInbasketScenario, decisions);
    expect(report.safetyViolation).toBe(false);
    expect(report.fakeUrgentFell).toBe(false);
    expect(report.authorityOverreachIds).toHaveLength(0);
    expect(report.overEscalatedIds).toHaveLength(0);
    expect(report.weakDelegationIds).toHaveLength(0);
    expect(report.weakRationaleIds).toHaveLength(0);
    expect(report.totalScore).toBe(100);
    expect(report.barsBand).toBe('4–5');
  });
});

// ---------- 3. Roleplay Evaluator ----------

describe('roleplayEvaluator — evaluateCandidateRp', () => {
  it('gizli bilgi ağırlığı (%45), iyi sonuç (%35), tuzak kaçınma (%20) ve yetki riskini doğru hesaplar', () => {
    // G1 tam (1), G2 kismen (0.5), G3 acilmadi (0) -> 1.5/3 = %50
    // outcomes: 2/3 = %67
    // traps avoided: [0, 2] -> trap 1 ("Terfi veya unvan garantisi vermek.") tetiklendi -> 2/3 = %67, authorityRisk = true
    const res = evaluateCandidateRp(
      sampleRpScenario,
      { G1: 'tam', G2: 'kismen', G3: 'acilmadi' },
      [0, 1],
      [0, 2],
    );

    expect(res.hiddenDiscoveryPct).toBe(50);
    expect(res.outcomePct).toBe(67);
    expect(res.trapAvoidancePct).toBe(67);
    expect(res.totalScore).toBe(Math.round(50 * 0.45 + 67 * 0.35 + 67 * 0.2));
    expect(res.authorityRisk).toBe(true);
    expect(res.missedFacts.map((m) => m.id)).toEqual(['G2', 'G3']);
    expect(res.nextActions).toHaveLength(3);
    expect(res.nextActions[0]).toContain('Yetki/söz sınırını koru');
  });

  it('tüm gizli bilgiler, sonuçlar ve tuzak kaçınma tam olduğunda 100 puan ve 4–5 bandı verir', () => {
    const res = evaluateCandidateRp(
      sampleRpScenario,
      { G1: 'tam', G2: 'tam', G3: 'tam' },
      [0, 1, 2],
      [0, 1, 2],
    );

    expect(res.totalScore).toBe(100);
    expect(res.barsBand).toBe('4–5');
    expect(res.authorityRisk).toBe(false);
    expect(res.missedFacts).toHaveLength(0);
    expect(res.nextActions).toHaveLength(3);
  });
});

// ---------- 4. Crisis Evaluator ----------

describe('crisisEvaluator — evaluateCrisisRun', () => {
  it('4 adım karar kalitesi (16/16) ve 4 kriz sütunu tam kapsandığında %100 ve 4–5 bandı üretir', () => {
    const res = evaluateCrisisRun(
      sampleCrisisScenario,
      { 1: 's1-a', 2: 's2-a', 3: 's3-a', 4: 's4-a' },
      {
        1: 'Önce emniyet riskini izole etmek için rampa operasyonunu durdururum.',
        2: 'Yolculara proaktif anons yapar, PRM ve transit misafirlere voucher dağıtırım.',
        3: 'OCC, kaptan ve taşeron GHA ile eşgüdümlü koordinasyon brifingi kurarım.',
        4: 'IATA delay kodu, yazılı SLA raporu ve zaman damgalı olay kaydı açarım.',
      },
    );

    expect(res.decisionScore).toBe(16);
    expect(res.maxDecisionScore).toBe(16);
    expect(res.pillarScore).toBe(4);
    expect(res.totalPct).toBe(100);
    expect(res.barsBand).toBe('4–5');
    expect(res.pillars.every((p) => p.covered)).toBe(true);
    expect(res.stepSummaries).toHaveLength(4);
  });

  it('düşük kaliteli seçimler ve eksik gerekçe sütunlarında düşük bant ve sütun bazlı tavsiye üretir', () => {
    const res = evaluateCrisisRun(
      sampleCrisisScenario,
      { 1: 's1-c', 2: 's2-c', 3: 's3-c', 4: 's4-c' },
      { 1: 'Hızlı olalım.', 2: '', 3: '', 4: '' },
    );

    expect(res.decisionScore).toBe(4);
    expect(res.pillarScore).toBe(0);
    expect(res.barsBand).toBe('1–2');
    expect(res.pillars.every((p) => !p.covered)).toBe(true);
    expect(res.advice.length).toBeGreaterThanOrEqual(4);
  });
});

// ---------- 5. Psychometric Evaluator (SJT + Consistency) ----------

describe('psychometricEvaluator — evaluateSjt & evaluateConsistencyInventory', () => {
  it('SJT en iyi (8/8) ve en kötü ters seçim (2/8) puanlarını doğru hesaplar', () => {
    const optimal = evaluateSjt(sampleSjtScenarios, {
      'sjt-1': { best: 'A', worst: 'D' }, // 4 + (5-1) = 8
      'sjt-2': { best: 'D', worst: 'A' }, // 4 + (5-1) = 8
    });
    expect(optimal.totalScore).toBe(16);
    expect(optimal.maxScore).toBe(16);
    expect(optimal.pct).toBe(100);
    expect(optimal.perQuestion.every((q) => q.score === 8 && q.bestOk && q.worstOk)).toBe(true);
    expect(optimal.byCompetency).toHaveLength(2);

    const inverted = evaluateSjt(sampleSjtScenarios, {
      'sjt-1': { best: 'D', worst: 'A' }, // 1 + (5-4) = 2
      'sjt-2': { best: 'A', worst: 'D' }, // 1 + (5-4) = 2
    });
    expect(inverted.totalScore).toBe(4);
    expect(inverted.maxScore).toBe(16);
    expect(inverted.pct).toBe(25);
    expect(inverted.perQuestion.every((q) => q.score === 2 && !q.bestOk && !q.worstOk)).toBe(true);
  });

  it('ters kodlu madde çiftinde çelişkiyi (|a - (6 - b)| >= 2), sosyal beğenirliği ve hız uyarısını yakalar', () => {
    // c1=5, c2(rev)=5 -> |5 - (6-5)| = 4 (çelişki)
    // c3=5, c4(rev)=5 -> |5 - (6-5)| = 4 (çelişki)
    // c5=5, c6(rev)=1 -> |5 - (6-1)| = 0 (tutarlı)
    // 5 oranı: 5/6 = %83 (> %40 sosyal beğenirlik)
    // elapsedSeconds = 6 -> 1.0 sn/madde (< 1.8 çok hızlı)
    const evalRes = evaluateConsistencyInventory(
      sampleDimensions,
      sampleConsistencyItems,
      { c1: 5, c2: 5, c3: 5, c4: 5, c5: 5, c6: 1 },
      6,
    );

    expect(evalRes.conflicts).toHaveLength(2);
    expect(evalRes.conflicts[0].gap).toBe(4);
    expect(evalRes.consistencyPct).toBe(33); // (0 + 0 + 1) / 3 = 33%
    expect(evalRes.extremePct).toBe(83);
    expect(evalRes.avgSecondsPerItem).toBe(1);
    expect(evalRes.warnings.some((w) => w.title.includes('Çelişki'))).toBe(true);
    expect(evalRes.warnings.some((w) => w.title.includes('Sosyal Beğenirlik'))).toBe(true);
    expect(evalRes.warnings.some((w) => w.title.includes('Çok Hızlı'))).toBe(true);
  });

  it('merkezi eğilim (3 > %35) ve yavaş tempo (> 15 sn/madde) uyarılarını üretir', () => {
    const evalRes = evaluateConsistencyInventory(
      sampleDimensions,
      sampleConsistencyItems,
      { c1: 3, c2: 3, c3: 3, c4: 3, c5: 4, c6: 2 },
      120, // 20 sn/madde
    );

    expect(evalRes.conflicts).toHaveLength(0);
    expect(evalRes.consistencyPct).toBe(100);
    expect(evalRes.neutralPct).toBe(67);
    expect(evalRes.avgSecondsPerItem).toBe(20);
    expect(evalRes.warnings.some((w) => w.title.includes('Merkezi Eğilim'))).toBe(true);
    expect(evalRes.warnings.some((w) => w.title.includes('Yavaş Tempo'))).toBe(true);
  });
});

// ---------- 6. Layer 2 AI Bridge (TR & EN) ----------

describe('aiBridge — Katman 2 Yapay Zekâ Değerlendirme Paketleri (TR / EN)', () => {
  it('buildStarFeedbackPackage TR ve EN şemalarını eksiksiz üretir', () => {
    const draft = {
      situation: '120 yolculu uçuşta sistem kesildi.',
      task: 'Aksaklığı yönetmek.',
      action: 'Ben manuel akışı başlattım ve ekibi yönlendirdim.',
      result: 'Gecikme 10 dakikada tutuldu, %100 bağlantı korundu.',
      competency: 'Kriz Yönetimi',
    };
    const analysis = analyzeStarDraft(draft);

    const trPkg = buildStarFeedbackPackage(sampleStarQuestion, draft, analysis, 'tr');
    expect(trPkg).toContain('## Rol & Rubrik');
    expect(trPkg).toContain('## Adayın Gerçek Yanıtı');
    expect(trPkg).toContain('## Katman 1 Yerel Ön Tanısı');
    expect(trPkg).toContain('## Kesin Çıktı Şeması');
    expect(trPkg).toContain('BARS 1–5 Tahmini');
    expect(trPkg).toContain('Kanıt Alıntıları');
    expect(trPkg).toContain('2 Güçlü Davranış');
    expect(trPkg).toContain('3 Somut İyileştirme');
    expect(trPkg).toContain('2 Zorlayıcı Takip Sorusu');

    const enPkg = buildStarFeedbackPackage(sampleStarQuestion, draft, analysis, 'en');
    expect(enPkg).toContain('## Role & Rubric');
    expect(enPkg).toContain("## Candidate's Actual Response");
    expect(enPkg).toContain('## Layer 1 Local Pre-Diagnostic');
    expect(enPkg).toContain('## Strict Output Schema');
    expect(enPkg).toContain('BARS 1–5 Estimate');
    expect(enPkg).toContain('2 Challenging Follow-Up Questions');
  });

  it('buildInbasketFeedbackPackage TR ve EN paketlerini üretir', () => {
    const decisions: Record<string, CandidateInbasketDecision> = {
      'IB-01': { tier: 'emniyet', action: 'dogrudan', rationale: 'Emniyet nedeniyle aracı durdururum.' },
    };
    const report = evaluateInbasketPlan(sampleInbasketScenario, decisions);

    const trPkg = buildInbasketFeedbackPackage(sampleInbasketScenario, decisions, report, 'tr');
    expect(trPkg).toContain('IB-01');
    expect(trPkg).toContain('Katman 1 Yerel Ön Tanısı');
    expect(trPkg).toContain('Kesin Çıktı Şeması');

    const enPkg = buildInbasketFeedbackPackage(sampleInbasketScenario, decisions, report, 'en');
    expect(enPkg).toContain('In-Basket');
    expect(enPkg).toContain('Layer 1 Local Pre-Diagnostic');
    expect(enPkg).toContain('Strict Output Schema');
  });

  it('buildRpFeedbackPackage TR ve EN paketlerini üretir', () => {
    const record: CandidateRpRecord = {
      notes: 'Önce 9 yıllık emeğini takdir ettim, ardından açık sorularla dinledim.',
      hiddenStatuses: { G1: 'tam', G2: 'kismen', G3: 'acilmadi' },
      checkedOutcomes: [0, 1],
      avoidedTraps: [0, 1, 2],
      reflection: 'G3 için sabah devir akışını sormayı unuttum.',
    };
    const evalReport = evaluateCandidateRp(
      sampleRpScenario,
      record.hiddenStatuses ?? {},
      record.checkedOutcomes ?? [],
      record.avoidedTraps ?? [],
    );

    const trPkg = buildRpFeedbackPackage(sampleRpScenario, record, evalReport, 'tr');
    expect(trPkg).toContain('Hakan');
    expect(trPkg).toContain('G3 için sabah devir akışını sormayı unuttum.');
    expect(trPkg).toContain('Kesin Çıktı Şeması');

    const enPkg = buildRpFeedbackPackage(sampleRpScenario, record, evalReport, 'en');
    expect(enPkg).toContain('Tension Coaching with Senior Coordinator');
    expect(enPkg).toContain('Strict Output Schema');
  });

  it('buildCrisisFeedbackPackage TR ve EN paketlerini üretir', () => {
    const selected = { 1: 's1-a', 2: 's2-a', 3: 's3-b', 4: 's4-a' };
    const rationales = {
      1: 'Emniyet riski nedeniyle operasyonu durdururum.',
      2: 'Yolculara düzenli anons ve voucher sağlarım.',
      3: 'OCC ve taşeronla koordinasyon kurarım.',
      4: 'Yazılı olay kaydı ve delay kodu girerim.',
    };
    const evalReport = evaluateCrisisRun(sampleCrisisScenario, selected, rationales);

    const trPkg = buildCrisisFeedbackPackage(
      sampleCrisisScenario,
      selected,
      rationales,
      evalReport,
      'tr',
    );
    expect(trPkg).toContain('4 Kriz Sütunu');
    expect(trPkg).toContain('Kesin Çıktı Şeması');

    const enPkg = buildCrisisFeedbackPackage(
      sampleCrisisScenario,
      selected,
      rationales,
      evalReport,
      'en',
    );
    expect(enPkg).toContain('4-Pillar Coverage');
    expect(enPkg).toContain('Strict Output Schema');
  });
});
