import type {
  AviationCompetency,
  CorpCompetency,
  CorpDimension,
  CorporateValue,
  CrossThemeMapping,
  DmApplicationGuide,
} from './types';

// Kaynak dosyalar:
// - 01-sirket-yetkinlikleri.md
// - 02-degerlendirme-merkezi-davranislar-ve-yetkinlik-setleri.md
// - 04-anahtar-kavramlar-ve-yaklasimlar.md

export const MODEL_SOURCE_NOTES: string[] = [
  'Kaynaktaki "ortaklık kültürü" ifadesi kurum/şirket kültürü anlamında alınmıştır; teyit edilmelidir.',
  '"Hizmette Liderlik" boyutunun odak yetkinliği kaynak dokümanda aktarılmamıştır (eklenecek / teyit edilmelidir).',
  'Resmî puanlama kriteri bilinmediği için uygulama × yetkinlik eşleştirmeleri ve ortak tema eşleştirmeleri "tahmini" / hazırlık amaçlı öneri olarak işaretlenmiştir; kesin bilgi değildir.',
  'İş ilanı ve yaklaşım kavramlarının açıklamaları genel tanımdır; şirketin kendi tanımı farklı olabilir, teyit edilmelidir.',
  '"AOC toplantıları" tanımı (operasyon kontrol/koordinasyon toplantıları; istasyon ile merkez arasında günlük operasyon durumu paylaşımı) genel tanımdır; kapsamı teyit edilmelidir.',
];

export const corpModelTerms: { term: string; definition: string }[] = [
  {
    term: 'Temel yetkinlikler',
    definition:
      'Kurum kültürünü yansıtan, çalışanlarda ortak olarak aranan yetkinlikler. (Not: Kaynaktaki "ortaklık kültürü" ifadesi kurum/şirket kültürü anlamında alınmıştır, teyit edilmelidir.)',
  },
  {
    term: 'Odak yetkinlikler',
    definition: 'İşin yapısına göre, o işte görev alacak kişilerde bulunması beklenen yetkinlikler.',
  },
  {
    term: 'Havacılık yetkinlikleri',
    definition: 'Havacılığa özgü belirlenmiş yetkinlikler.',
  },
  {
    term: 'Alt davranış göstergesi',
    definition: 'Belirtilen yetkinliğe sahip kişinin göstereceği tutum ve davranışların bütünü.',
  },
  {
    term: 'Anahtar kavram',
    definition:
      'Temel ve odak yetkinliklerin alt davranış göstergeleriyle bağlantısını kolaylaştıran, yetkinliği bütünlüğüyle tanımlayan, kendi başına beceri, yetkinlik veya davranışı yansıtan kısa ifadeler.',
  },
  {
    term: 'Boyut',
    definition:
      'Liderliği merkeze alan; kişinin iç ve dış müşteriye hizmetine, ilişkilerine, kendi gelişimine ve iş süreçlerine liderlik etmesini sağlayan tüm yetkinlikleri kapsayan ana ifadeler.',
  },
];

export const corpDimensions: CorpDimension[] = [
  {
    id: 'hizmette',
    name: 'Hizmette Liderlik',
    summary:
      'Kişinin iç ve dış müşteriye hizmetine liderlik etmesini kapsar; ihtiyaçları anlama, beklentiyi aşan hizmet sunma, çözüm odaklılık ve güvene dayalı ilişki kurma üzerine kurulur.',
    focusNote: 'Odak yetkinlik kaynak dokümanda aktarılmamıştır (eklenecek / teyit edilmelidir).',
  },
  {
    id: 'isime',
    name: 'İşime Liderlik',
    summary:
      'İş süreçlerine liderlik etmeyi kapsar; karar verme ve dijitalleşmeye ek olarak inovasyon, planlama, sonuç odaklılık, süreç uyumu, analitik yaklaşım ile global ve ticari bakış açısını içerir.',
  },
  {
    id: 'iliskilerime',
    name: 'İlişkilerime Liderlik',
    summary:
      'İlişkilere liderlik etmeyi kapsar; etkili iletişim ve işbirliği, etkileme ve ikna etme ile iş ağlarını yönetme ve geliştirme yetkinliklerini içerir.',
  },
  {
    id: 'kendime',
    name: 'Kendime Liderlik',
    summary:
      'Kişinin kendi gelişimine ve duygusal dengesine liderlik etmesini kapsar; gelişim zihniyeti, duygusal dayanıklılık ile çeviklik ve adaptasyonu içerir.',
  },
];

// 6 temel + 9 odak = 15 şirket yetkinliği
export const corpCompetencies: CorpCompetency[] = [
  // ---- Hizmette Liderlik (1 temel; odak aktarılmadı) ----
  {
    id: 'hizmet-ve-musteri-tutkusu',
    dimensionId: 'hizmette',
    kind: 'temel',
    name: 'Hizmet ve Müşteri Tutkusu',
    keyConcepts: [
      'İhtiyaçları anlama',
      'Beklentiyi aşan hizmet sunma',
      'Çözüm odaklılık',
      'Güvene dayalı ilişki kurma',
    ],
    linkedGeneralCompetencyIds: ['musteri-hizmet-odaklilik', 'etkili-iletisim'],
    sourceNote: 'Kaynaktaki "ortaklık kültürü" ifadesi kurum/şirket kültürü anlamında alınmıştır, teyit edilmelidir.',
  },

  // ---- İşime Liderlik (2 temel + 6 odak) ----
  {
    id: 'karar-verme',
    dimensionId: 'isime',
    kind: 'temel',
    name: 'Karar Verme',
    keyConcepts: [
      'Objektif bakış açısı',
      'Analitik yaklaşım',
      'Risk değerlendirme',
      'Alternatif üretme',
    ],
    linkedGeneralCompetencyIds: ['karar-verme-muhakeme', 'analitik-dusunme'],
  },
  {
    id: 'teknolojiye-uyum-ve-dijitallesme',
    dimensionId: 'isime',
    kind: 'temel',
    name: 'Teknolojiye Uyum ve Dijitalleşme',
    keyConcepts: [
      'Teknolojik okuryazarlık',
      'Güncel teknolojileri kullanmak',
      'Dijital medya risk farkındalığı',
      'Yeni teknolojilerle süreç iyileştirme',
    ],
    linkedGeneralCompetencyIds: ['degisim-yonetimi-uyum', 'stratejik-dusunme'],
  },
  {
    id: 'inovasyon-ve-yenilikci-dusunme',
    dimensionId: 'isime',
    kind: 'odak',
    name: 'İnovasyon ve Yenilikçi Düşünme',
    keyConcepts: [
      'Fikir önerme ve uygulamaya geçirme',
      'Çözüm önerileri geliştirme',
      'Açık fikirlilik',
      'Yaratıcılık ve yenilikçilik',
    ],
    linkedGeneralCompetencyIds: ['analitik-dusunme', 'degisim-yonetimi-uyum'],
  },
  {
    id: 'planlama',
    dimensionId: 'isime',
    kind: 'odak',
    name: 'Planlama',
    keyConcepts: [
      'Önceliklendirme',
      'Kaynak yönetimi',
      'Çoklu görev yönetimi',
      'Alternatif plan oluşturma',
    ],
    linkedGeneralCompetencyIds: ['planlama-onceliklendirme', 'is-yuku-kriz-yonetimi'],
  },
  {
    id: 'basari-ve-sonuc-odaklilik',
    dimensionId: 'isime',
    kind: 'odak',
    name: 'Başarı ve Sonuç Odaklılık',
    keyConcepts: [
      'Hedef odaklılık',
      'Sonuca ulaşma',
      'Yüksek standartlar belirleme',
      'İnisiyatif kullanma',
    ],
    linkedGeneralCompetencyIds: ['sonuc-odaklilik-hesap-verebilirlik'],
  },
  {
    id: 'surec-odaklilik-ve-uyum',
    dimensionId: 'isime',
    kind: 'odak',
    name: 'Süreç Odaklılık ve Uyum',
    keyConcepts: [
      'Detaylara dikkat verme',
      'Sorun giderme',
      'Süreç izleme ve uyumlandırma',
      'Süreç iyileştirme',
      'Süreç ve sonuç dengesi',
    ],
    linkedGeneralCompetencyIds: [
      'planlama-onceliklendirme',
      'emniyet-kulturu-adil-kultur',
      'sonuc-odaklilik-hesap-verebilirlik',
    ],
  },
  {
    id: 'analitik-yaklasim',
    dimensionId: 'isime',
    kind: 'odak',
    name: 'Analitik Yaklaşım',
    keyConcepts: [
      'Veri toplama ve organizasyon',
      'Analiz etme',
      'Veri yorumlama',
      'Veri iletişimi',
    ],
    linkedGeneralCompetencyIds: ['analitik-dusunme'],
  },
  {
    id: 'global-ve-ticari-bakis-acisi',
    dimensionId: 'isime',
    kind: 'odak',
    name: 'Global ve Ticari Bakış Açısı',
    keyConcepts: [
      'Fırsat ve tehditlerin farkında olma',
      'Ticari farkındalık',
      'Bölgesel adaptasyon',
      'Kâr odaklılık',
    ],
    linkedGeneralCompetencyIds: ['stratejik-dusunme', 'musteri-hizmet-odaklilik'],
  },

  // ---- İlişkilerime Liderlik (1 temel + 2 odak) ----
  {
    id: 'etkili-iletisim-ve-isbirligi',
    dimensionId: 'iliskilerime',
    kind: 'temel',
    name: 'Etkili İletişim ve İşbirliği',
    keyConcepts: [
      'Açık ve net iletişim',
      'Aktif dinleme',
      'Bilgi paylaşımı ve işbirliği',
      'Yapıcı yaklaşım',
      'Kültürel çeviklik',
    ],
    linkedGeneralCompetencyIds: ['etkili-iletisim', 'isbirligi-catisma-yonetimi'],
  },
  {
    id: 'etkileme-ve-ikna-etme',
    dimensionId: 'iliskilerime',
    kind: 'odak',
    name: 'Etkileme ve İkna Etme',
    keyConcepts: [
      'Etki bırakma',
      'Etkili ikna stratejileri kurma',
      'Kazan kazan yaklaşımı',
      'Pozitif iklim oluşturma',
    ],
    linkedGeneralCompetencyIds: ['ikna-paydas-etkileme', 'etkili-iletisim'],
  },
  {
    id: 'is-aglarini-yonetme-ve-gelistirme',
    dimensionId: 'iliskilerime',
    kind: 'odak',
    name: 'İş Ağlarını Yönetme ve Geliştirme',
    keyConcepts: [
      'İş ilişkileri kurma',
      'İlişki ağları oluşturma',
      'İlişki ağlarının takibi',
      'İlişki ağlarından faydalanma',
    ],
    linkedGeneralCompetencyIds: ['ikna-paydas-etkileme', 'isbirligi-catisma-yonetimi'],
  },

  // ---- Kendime Liderlik (2 temel + 1 odak) ----
  {
    id: 'gelisim-zihniyeti',
    dimensionId: 'kendime',
    kind: 'temel',
    name: 'Gelişim Zihniyeti',
    keyConcepts: [
      'Öz farkındalık',
      'Gelişim odaklı geri bildirim',
      'Deneyimlerden öğrenme',
      'Öğrenme çevikliği',
      'Gelişime açık olma',
    ],
    linkedGeneralCompetencyIds: ['ekip-yonetimi-gelistirme', 'degisim-yonetimi-uyum'],
  },
  {
    id: 'duygusal-dayaniklilik',
    dimensionId: 'kendime',
    kind: 'temel',
    name: 'Duygusal Dayanıklılık',
    keyConcepts: [
      'Stres yönetimi',
      'Dirençli olma',
      'Duygularını yönetme',
      'Soğukkanlılık (duygularını yönetmeden ayrı bir madde)',
    ],
    linkedGeneralCompetencyIds: ['dayaniklilik-baski-performans', 'is-yuku-kriz-yonetimi'],
    sourceNote: 'Kaynak dokümanda "Soğukkanlılık", "Duygularını yönetme" maddesinden ayrı bir anahtar kavram olarak belirtilmiştir.',
  },
  {
    id: 'ceviklik-ve-adaptasyon',
    dimensionId: 'kendime',
    kind: 'odak',
    name: 'Çeviklik ve Adaptasyon',
    keyConcepts: [
      'Değişim yönetimi',
      'Karmaşık durumlarda yapıcı yaklaşım',
      'Performansı sürdürme',
      'Çevik yaklaşım',
    ],
    linkedGeneralCompetencyIds: ['degisim-yonetimi-uyum', 'dayaniklilik-baski-performans'],
  },
];

// 10 havacılık yetkinliği (01 §3 sırasıyla 1..10)
export const aviationCompetencies: AviationCompetency[] = [
  {
    no: 1,
    id: 'gorev-bilinci',
    name: 'Görev bilinci',
    linkedGeneralCompetencyIds: ['emniyet-kulturu-adil-kultur', 'sonuc-odaklilik-hesap-verebilirlik'],
  },
  {
    no: 2,
    id: 'iletisim-becerisi',
    name: 'İletişim becerisi',
    linkedGeneralCompetencyIds: ['etkili-iletisim'],
  },
  {
    no: 3,
    id: 'durum-farkindaligi',
    name: 'Durum farkındalığı',
    linkedGeneralCompetencyIds: ['durumsal-farkindalik-tem'],
  },
  {
    no: 4,
    id: 'sorun-cozme-ve-karar-verme',
    name: 'Sorun çözme ve karar verme',
    linkedGeneralCompetencyIds: ['analitik-dusunme', 'karar-verme-muhakeme'],
  },
  {
    no: 5,
    id: 'havacilik-planlama',
    name: 'Planlama',
    linkedGeneralCompetencyIds: ['planlama-onceliklendirme'],
  },
  {
    no: 6,
    id: 'ekip-calismasi',
    name: 'Ekip çalışması',
    linkedGeneralCompetencyIds: ['isbirligi-catisma-yonetimi'],
  },
  {
    no: 7,
    id: 'liderlik',
    name: 'Liderlik',
    linkedGeneralCompetencyIds: ['ekip-yonetimi-gelistirme', 'ikna-paydas-etkileme'],
  },
  {
    no: 8,
    id: 'mesleki-gelisim',
    name: 'Mesleki gelişim',
    linkedGeneralCompetencyIds: ['degisim-yonetimi-uyum', 'sonuc-odaklilik-hesap-verebilirlik'],
  },
  {
    no: 9,
    id: 'yolcu-sadakati-olusturma',
    name: 'Yolcu sadakati oluşturma',
    linkedGeneralCompetencyIds: ['musteri-hizmet-odaklilik'],
  },
  {
    no: 10,
    id: 'duygularini-kontrol-etme-ve-yonetme',
    name: 'Duygularını kontrol etme ve yönetme',
    linkedGeneralCompetencyIds: ['dayaniklilik-baski-performans', 'is-yuku-kriz-yonetimi'],
  },
];

// 6 kurumsal değer (01 §4)
export const corporateValues: CorporateValue[] = [
  { no: 1, name: 'Biriz' },
  { no: 2, name: 'Gelişim odaklıyız' },
  { no: 3, name: 'Özenliyiz' },
  { no: 4, name: 'Cesuruz' },
  { no: 5, name: 'Güveniliriz' },
  { no: 6, name: 'Çeviğiz' },
];

// 04 §A: Özellikle adı geçen liderlik yaklaşımları
export const leadershipApproaches: { name: string; description: string }[] = [
  {
    name: 'İlham veren liderlik',
    description: 'Vizyon, anlam ve örnek davranışla ekibi harekete geçirmek, motive etmek.',
  },
  {
    name: 'Güçlendiren liderlik',
    description: 'Yetki ve sorumluluk devri, ekibin karar alabilmesini ve gelişmesini desteklemek.',
  },
];

// 04 §A: İş ilanı ve bilgilendirme toplantılarında öne çıkan genel kavramlar (genel tanımlar; şirketin tanımı teyit edilmelidir)
export const jobPostingConcepts: {
  name: string;
  description: string;
  needsConfirmation?: boolean;
}[] = [
  {
    name: 'Temsiliyet',
    description: 'Şirketi, yurt dışında yerel paydaşlar ve ekip önünde temsil etmek.',
  },
  {
    name: 'Etkili planlama',
    description: 'Öncelik, kaynak ve zamanı birlikte planlamak, alternatif hazırlamak.',
  },
  {
    name: 'Çeviklik',
    description: 'Değişen koşullara hızla uyum sağlayıp performansı sürdürmek.',
  },
  {
    name: 'Adaptasyon',
    description: 'Yeni kültür, bölge ve koşullara uyum sağlamak.',
  },
  {
    name: 'Emniyetli operasyon',
    description: 'Hız ve zaman baskısına rağmen emniyet adımlarından taviz vermemek.',
  },
  {
    name: 'Müşteri odaklılık',
    description: 'Yolcunun ihtiyacını anlamak, belirsizliği gidermek, beklentiyi aşmak.',
  },
  {
    name: 'Merkez ve çevre vizyonu',
    description: 'Merkez ile istasyon arasında köprü olmak, iki tarafın önceliklerini birlikte görmek.',
  },
  {
    name: 'Dijitalleştirme',
    description: 'Dijital araçları kullanmak, ekibe benimsetmek, süreci iyileştirmek.',
  },
  {
    name: 'Başarı ve sonuç odaklılık',
    description: 'Hedefe ulaşmak, yüksek standart, ölçülebilir sonuç.',
  },
  {
    name: 'İnisiyatif',
    description: 'Beklemeden sorumluluk alıp harekete geçmek.',
  },
  {
    name: 'Çoklu görev',
    description: 'Aynı anda birden fazla işi öncelik sırasıyla yönetmek.',
  },
  {
    name: 'Kriz yönetimi',
    description: 'Gecikme, iptal, arıza gibi durumlarda sakin, net ve yetkiye uygun karar vermek.',
  },
  {
    name: 'AOC toplantıları',
    description:
      'Operasyon kontrol (koordinasyon) toplantıları; istasyon ile merkez arasında günlük operasyon durumu paylaşımı (genel tanım, kapsamı teyit edilmeli).',
    needsConfirmation: true,
  },
];

// 02 §1, §2, §3: Üç değerlendirme merkezi uygulaması rehberi
export const dmApplicationGuides: DmApplicationGuide[] = [
  {
    id: 'mulakat',
    name: 'Yetkinlik bazlı mülakat',
    commonName: 'Davranışsal olay mülakatı, competency-based interview',
    prepLabel: 'Yok',
    runLabel: '30 dk',
    observedBehaviors: [
      'Soruya doğrudan somut bir olayla girmek (genel alışkanlıkla başlamamak).',
      'STAR yapısı: Durum, Görev, Eylem, Sonuç.',
      'Sonucu rakamla vermek, rakamları baştan tutarlı kurmak.',
      'Hatayı sahiplenmek ve dersi somut bir uygulamaya bağlamak.',
      'Her cevabı yaklaşık iki dakikada bitirmek.',
      'Cevabı şirket yetkinlik modelindeki bir yetkinliğe bağlamak.',
      'Operasyon deneyimi yoksa bunu saklamamak, hızlı öğrenme örneğiyle desteklemek.',
    ],
    commonTraps: [
      'Somut bir olay yerine genel alışkanlıkla ("genelde şöyle yaparım") başlamak.',
      'Sonucu rakamla vermemek veya anlatım içinde tutarsız rakamlar kullanmak.',
      'Hatayı sahiplenmekten kaçınmak ya da alınan dersi somut bir uygulamaya bağlamamak.',
      'Cevabı iki dakikanın çok üstüne uzatarak odağı dağıtmak.',
      'Operasyon deneyimi eksikliğini saklamaya çalışmak.',
    ],
    estimatedCompetencies:
      'Modeldeki yetkinliklerin davranış göstergeleri; karar verme, ekip çalışması, gelişim zihniyeti, çeviklik ve adaptasyon, duygusal dayanıklılık.',
    isEstimated: true,
    practiceRoute: '/aday/mulakat',
  },
  {
    id: 'etkilesim',
    name: 'Ekip üyesi etkileşimi',
    commonName: 'Rol canlandırma, role-play',
    prepLabel: '20 dk',
    runLabel: '20 dk',
    observedBehaviors: [
      'Görüşmenin başında çerçeve çizmek (amaç, süre, birlikte adım belirleme).',
      'Aktif dinleme: söyleneni özetlemek, "biraz açar mısın" demek.',
      'Açık uçlu keşif soruları sormak, suçlayıcı veya sorgu gibi sorulardan kaçınmak.',
      'Duyguyu adlandırmak, yargılamamak.',
      'Kişiyi değil davranışı ele almak, kişiselleştirmemek.',
      'Çözümü karşı tarafla birlikte kurmak, sorumluluğu çalışanda bırakmak.',
      'Yetki sınırını bilmek: terfi, maaş, yazılı uyarı gibi konularda yetki dışı söz vermemek.',
      'Somut taahhüt ve takip planı: kim, ne, ne zamana kadar, geri dönüş tarihi.',
      'Kapanışta kısa özet yapıp onay almak.',
      'Gizli bilgilerin açılması için doğru soruyu sormak (keşif).',
    ],
    commonTraps: [
      'Direktif tavır.',
      'Yargılayıcı açılış.',
      'Yaşa veya makama dayanmak.',
      'Yetki dışı garanti vermek (terfi, maaş, yazılı uyarı vb.).',
      'Görüşmeyi belirsiz bitirmek.',
      'Üçüncü kişilerin özel bilgisini ifşa etmek.',
      'Çok sayıda fikri aynı anda sunmak.',
    ],
    estimatedCompetencies:
      'Etkili iletişim ve işbirliği (aktif dinleme, yapıcı yaklaşım, kültürel çeviklik), etkileme ve ikna etme, güvene dayalı ilişki kurma, duygularını yönetme.',
    isEstimated: true,
    practiceRoute: '/aday/ekip-etkilesimi',
  },
  {
    id: 'planlama',
    name: 'Planlama çalışması',
    commonName: 'Gelen kutusu egzersizi, in-basket',
    prepLabel: '15 dk',
    runLabel: '10 dk (sunum)',
    observedBehaviors: [
      'Önce sabit saatleri bir zaman çizelgesine dizmek.',
      'Her işe iki soru: bu benim yetkimde mi, son saati ne zaman.',
      'Önceliklendirme sırası: emniyet, sabit saatler, yetki içindeki işler, ertelenenler (tarihli), B planı, gün sonu kontrol.',
      'Kadro ve kaynağı işlerle eşleştirmek, açıkları rakamla hesaplamak.',
      'Çakışmaları ve riskleri görmek.',
      'Yetki dışı işleri gerekçeyle doğru birime iletmek.',
      'Delege ederken kime, ne, ne zamana kadar belirtmek.',
      '"Acil" etiketine değil gerçek saate bakmak.',
      'Her karara tek cümlelik gerekçe vermek.',
    ],
    commonTraps: [
      '"Acil" etiketine kapılıp gerçek son saati ve emniyet önceliğini atlamak.',
      'Sabit saatleri çizelgeye dizmeden çakışmaları gözden kaçırmak.',
      'Yetki dışı işleri üst birime iletmek yerine kendi üstünde tutmak.',
      'Kadro ve kaynak açıklarını rakamla hesaplamamak.',
      'Delege ederken kime, ne, ne zamana kadar bilgilerini eksik bırakmak.',
      'Ertelenen işlere tarih vermemek veya kararlara tek cümlelik gerekçe sunmamak.',
    ],
    estimatedCompetencies:
      'Planlama, karar verme, analitik yaklaşım, çoklu görev, kriz yönetimi, süreç odaklılık, başarı ve sonuç odaklılık, emniyetli operasyon.',
    isEstimated: true,
    practiceRoute: '/aday/planlama',
  },
];

// 04 §D: Üç yapıda ortak geçen 7 tema (eşleştirme önerisi — tahmini)
export const crossThemeMappings: CrossThemeMapping[] = [
  {
    id: 'emniyet',
    theme: 'Emniyet',
    jobPostingFocus: 'Emniyetli operasyon',
    modelMapping: 'Havacılık: görev bilinci, durum farkındalığı',
    dmMapping: 'Planlamada emniyet her şeyden önce',
    linkedGeneralCompetencyIds: ['emniyet-kulturu-adil-kultur', 'durumsal-farkindalik-tem'],
    practiceRoute: '/aday/planlama',
    isEstimated: true,
  },
  {
    id: 'planlama-ve-oncelik',
    theme: 'Planlama ve öncelik',
    jobPostingFocus: 'Etkili planlama, çoklu görev',
    modelMapping: 'Planlama, karar verme',
    dmMapping: 'Planlama çalışması',
    linkedGeneralCompetencyIds: ['planlama-onceliklendirme', 'karar-verme-muhakeme'],
    practiceRoute: '/aday/planlama',
    isEstimated: true,
  },
  {
    id: 'kriz-ve-baski',
    theme: 'Kriz ve baskı',
    jobPostingFocus: 'Kriz yönetimi',
    modelMapping: 'Duygusal dayanıklılık, çeviklik ve adaptasyon',
    dmMapping: 'Yolcu önü sahneleri, süre baskısı',
    linkedGeneralCompetencyIds: [
      'dayaniklilik-baski-performans',
      'is-yuku-kriz-yonetimi',
      'degisim-yonetimi-uyum',
    ],
    practiceRoute: '/aday/ekip-etkilesimi',
    isEstimated: true,
  },
  {
    id: 'iletisim-ve-iliski',
    theme: 'İletişim ve ilişki',
    jobPostingFocus: 'Temsiliyet, merkez ve çevre vizyonu',
    modelMapping: 'Etkili iletişim, etkileme ve ikna, iş ağları',
    dmMapping: 'Ekip üyesi etkileşimi',
    linkedGeneralCompetencyIds: [
      'etkili-iletisim',
      'ikna-paydas-etkileme',
      'isbirligi-catisma-yonetimi',
    ],
    practiceRoute: '/aday/ekip-etkilesimi',
    isEstimated: true,
  },
  {
    id: 'liderlik-tarzi',
    theme: 'Liderlik tarzı',
    jobPostingFocus: 'İlham veren, güçlendiren liderlik',
    modelMapping: 'Gelişim zihniyeti, liderlik (havacılık)',
    dmMapping: 'Delege, sorumluluğu çalışanda bırakma, mentorluk',
    linkedGeneralCompetencyIds: ['ekip-yonetimi-gelistirme', 'ikna-paydas-etkileme'],
    practiceRoute: '/aday/ekip-etkilesimi',
    isEstimated: true,
  },
  {
    id: 'dijital',
    theme: 'Dijital',
    jobPostingFocus: 'Dijitalleştirme',
    modelMapping: 'Teknolojiye uyum ve dijitalleşme',
    dmMapping: 'Mülakatta somut örnek',
    linkedGeneralCompetencyIds: ['degisim-yonetimi-uyum', 'stratejik-dusunme'],
    practiceRoute: '/aday/mulakat',
    isEstimated: true,
  },
  {
    id: 'musteri',
    theme: 'Müşteri',
    jobPostingFocus: 'Müşteri odaklılık',
    modelMapping: 'Hizmet ve müşteri tutkusu',
    dmMapping: 'Yolcu önü iletişim',
    linkedGeneralCompetencyIds: ['musteri-hizmet-odaklilik', 'etkili-iletisim'],
    practiceRoute: '/aday/mulakat',
    isEstimated: true,
  },
];
