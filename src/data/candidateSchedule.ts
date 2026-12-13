import type { DmDayStage } from './types';

// Kaynak dosyalar:
// - 03-program-akisi.md (11 adım, toplam 150 dk)
// - 02-degerlendirme-merkezi-davranislar-ve-yetkinlik-setleri.md

export const DM_DAY_TOTAL_MINUTES = 150;

export const dmDayStages: DmDayStage[] = [
  {
    step: 1,
    title: 'Tanıtım',
    durationMinutes: 10,
    cumulativeStart: 0,
    cumulativeEnd: 10,
    kind: 'intro',
    guidance: [
      'Program akışını, her bölümün hazırlık ve uygulama sürelerini netleştir; belirsiz kalan kural varsa bu bölümde sor.',
      'Gözlemcilerin davranışları yetkinliklere göre kayda aldığını aklında tutarak sakin ve açık bir başlangıç yap.',
      'Not alma düzenini (STAR hatırlatıcıları, zaman çizelgesi taslağı) gözden geçir.',
    ],
    avoidTraps: [
      'Akış ve süre kurallarını tam anlamadan sessizce geçmek.',
      'İlk dakikalarda acele edip tempoyu gereksiz yere yükseltmek.',
    ],
  },
  {
    step: 2,
    title: 'Yetkinlik bazlı mülakat',
    durationMinutes: 30,
    cumulativeStart: 10,
    cumulativeEnd: 40,
    kind: 'mulakat',
    guidance: [
      'Soruya doğrudan somut bir olayla gir; STAR (Durum, Görev, Eylem, Sonuç) yapısını izle.',
      'Sonucu rakamla ver ve rakamları anlatımın başından sonuna tutarlı kur.',
      'Her cevabı yaklaşık iki dakikada tamamla ve şirket yetkinlik modelindeki bir yetkinliğe adıyla bağla.',
      'Hatayı sahiplenip alınan dersi somut bir uygulamaya bağla; operasyon deneyimi yoksa bunu saklamadan hızlı öğrenme örneğiyle destekle.',
    ],
    avoidTraps: [
      'Somut olay yerine genel alışkanlıkla ("genelde şöyle yaparım") başlamak.',
      'Ölçüsüz uzatmak veya birbiriyle çelişen rakamlar söylemek.',
      'Operasyon deneyimi eksikliğini gizlemeye çalışmak ya da hatayı dış etkenlere yüklemek.',
    ],
    linkedRoute: '/aday/mulakat',
    linkedLabel: 'Yetkinlik Bazlı Mülakat Pratiği',
  },
  {
    step: 3,
    title: 'Ara',
    durationMinutes: 15,
    cumulativeStart: 40,
    cumulativeEnd: 55,
    kind: 'break',
    guidance: [
      'Mülakat sorularını geride bırak; zihni sıfırlayıp bir sonraki ekip üyesi etkileşimine (rol canlandırma) odaklan.',
      'Rol canlandırmada kullanacağın temel çerçeveyi (amaç-süre açılışı, açık uçlu keşif soruları, yetki sınırları, somut takip) kısaca hatırla.',
    ],
    avoidTraps: [
      'Mülakatta "keşke şunu deseydim" diye takılıp enerjiyi tüketmek.',
      'Molayı dinlenmeden gerginlikle geçirmek.',
    ],
  },
  {
    step: 4,
    title: 'Ekip üyesi etkileşimi: açıklama',
    durationMinutes: 5,
    cumulativeStart: 55,
    cumulativeEnd: 60,
    kind: 'roleplay-brief',
    guidance: [
      'Senaryodaki rolünü, yetki sınırlarını ve görüşme süresini (20 dk hazırlık + 20 dk uygulama) dikkatle dinle.',
      'Değerlendiricilerin yönergede belirttiği kısıtları (ör. gizlilik, onay mekanizması) ilk andan not al.',
    ],
    avoidTraps: [
      'Yetki sınırlarına dair kısıtları kaçırmak.',
      'Yönergeyi dinlerken kendi senaryo varsayımına erken saplanmak.',
    ],
    linkedRoute: '/aday/ekip-etkilesimi',
    linkedLabel: 'Ekip Üyesi Etkileşimi Pratiği',
  },
  {
    step: 5,
    title: 'Ekip üyesi etkileşimi: hazırlık',
    durationMinutes: 20,
    cumulativeStart: 60,
    cumulativeEnd: 80,
    kind: 'roleplay-prep',
    guidance: [
      'Görüşme açılış çerçevesini hazırla: amaç, süre ve birlikte adım belirleme cümlesi.',
      'Gizli bilgileri ortaya çıkarabilecek açık uçlu keşif soruları ("biraz açar mısın", "senin açından en zorlayan kısım ne") yaz.',
      'Yetki sınırlarını (terfi, maaş, yazılı uyarı vb.) ve üçüncü kişilere ait ifşa edilmemesi gereken bilgileri netleştir.',
      'Kapanışta kuracağın somut taahhüt ve takip şablonunu (kim, ne, ne zamana kadar, geri dönüş tarihi) hazırla.',
    ],
    avoidTraps: [
      'Çalışanı dinlemeden tek taraflı çözüm paketi ve uzun bir konuşma metni yazmak.',
      'Çok sayıda fikri aynı anda sunacak dağınık bir gündem hazırlamak.',
    ],
    linkedRoute: '/aday/ekip-etkilesimi',
    linkedLabel: 'Ekip Üyesi Etkileşimi Pratiği',
  },
  {
    step: 6,
    title: 'Ekip üyesi etkileşimi: uygulama (rol canlandırma)',
    durationMinutes: 20,
    cumulativeStart: 80,
    cumulativeEnd: 100,
    kind: 'roleplay-run',
    guidance: [
      'Görüşmenin başında çerçeve çiz; aktif dinleme yap, söyleneni özetle ve duyguyu yargılamadan adlandır.',
      'Kişiyi değil davranışı ele al; açık uçlu keşif sorularıyla çalışanın paylaşmadığı gizli bilgileri ortaya çıkar.',
      'Çözümü karşı tarafla birlikte kur, sorumluluğu çalışanda bırak; yetki dışı hiçbir söz verme.',
      'Kapanışta kim, ne, ne zamana kadar ve geri dönüş tarihini özetleyip karşı tarafın onayını al.',
    ],
    avoidTraps: [
      'Direktif tavır takınmak, yargılayıcı açılış yapmak veya yaşa/makama dayanmak.',
      'Terfi, maaş veya yazılı uyarı gibi konularda yetki dışı garanti vermek.',
      'Üçüncü kişilerin özel bilgisini ifşa etmek, çok sayıda fikri aynı anda sunmak veya görüşmeyi belirsiz bitirmek.',
    ],
    linkedRoute: '/aday/ekip-etkilesimi',
    linkedLabel: 'Ekip Üyesi Etkileşimi Pratiği',
  },
  {
    step: 7,
    title: 'Ara',
    durationMinutes: 15,
    cumulativeStart: 100,
    cumulativeEnd: 115,
    kind: 'break',
    guidance: [
      'Rol canlandırmanın duygusal yoğunluğunu bırak; analitik ve zaman çizelgesi odaklı planlama moduna geç.',
      'Öncelik sırasını hatırla: emniyet, sabit saatler, yetki içindeki işler, ertelenenler (tarihli), B planı ve gün sonu kontrol.',
    ],
    avoidTraps: [
      'Rol canlandırma sahnesindeki diyaloglara zihnen takılı kalmak.',
      'Son uygulama öncesinde su/nefes molasını atlamak.',
    ],
  },
  {
    step: 8,
    title: 'Planlama çalışması: açıklama',
    durationMinutes: 5,
    cumulativeStart: 115,
    cumulativeEnd: 120,
    kind: 'plan-brief',
    guidance: [
      'Başlangıç saatini, toplam hazırlık (15 dk) ve sunum (10 dk) süresini, elindeki kadro ve yetki çerçevesini dikkatle not al.',
      'Sunumda değerlendiricilerin hangi formatta aktarım beklediğini (zaman çizelgesi, gerekçe, delege listesi) netleştir.',
    ],
    avoidTraps: [
      'Yetki sınırları ve sabit toplantı/operasyon saatlerine ilişkin bilgiyi kaçırmak.',
      'Yönerge bitmeden maddeleri rastgele çözmeye başlamak.',
    ],
    linkedRoute: '/aday/planlama',
    linkedLabel: 'Planlama Çalışması Pratiği',
  },
  {
    step: 9,
    title: 'Planlama çalışması: hazırlık',
    durationMinutes: 15,
    cumulativeStart: 120,
    cumulativeEnd: 135,
    kind: 'plan-prep',
    guidance: [
      'Önce tüm sabit saatleri bir zaman çizelgesine diz; çakışmaları ve riskleri işaretle.',
      'Her işe iki soru sor: "Bu benim yetkimde mi?" ve "Gerçek son saati ne zaman?" ("Acil" etiketine değil gerçek saate bak).',
      'Önceliklendirme sırasını uygula: emniyet, sabit saatler, yetki içindeki işler, ertelenenler (tarihli), B planı, gün sonu kontrol.',
      'Kadro ve kaynağı işlerle eşleştir, açıkları rakamla hesapla; yetki dışı işleri gerekçeyle doğru birime ilet ve delegelerde kime/ne/ne zamana kadar yaz.',
    ],
    avoidTraps: [
      '"Acil" etiketine aldanıp emniyet veya gerçek son saati daha yakın işi arkaya atmak.',
      'Kadro ve kaynak açığını rakamla hesaplamadan yüzeysel dağılım yapmak.',
      'Yetki dışı işi kendi üstünde tutmak ya da ertelenen işlere tarih vermemek.',
    ],
    linkedRoute: '/aday/planlama',
    linkedLabel: 'Planlama Çalışması Pratiği',
  },
  {
    step: 10,
    title: 'Planlama çalışması: sunum',
    durationMinutes: 10,
    cumulativeStart: 135,
    cumulativeEnd: 145,
    kind: 'plan-present',
    guidance: [
      'Planını net bir sırayla sun: emniyet kararları, sabit saatler çizelgesi, kaynak/kadro matematiği, delegasyonlar, üst birime iletilenler, tarihli ertelenenler ve B planı.',
      'Her kararın yanına tek cümlelik net bir gerekçe ekle.',
      'Delege ettiğin her iş için kime, ne, ne zamana kadar bilgisini açıkça söyle; takip/gün sonu kontrol noktasını belirt.',
    ],
    avoidTraps: [
      'Gerekçesiz madde sıralamak veya zamanı ilk birkaç maddede tüketip B planı ile gün sonu kontrolünü atlamak.',
      'Çakışmaları ve kaynak açıklarını gizlemek yerine rakamla ve çözümle ortaya koymamak.',
    ],
    linkedRoute: '/aday/planlama',
    linkedLabel: 'Planlama Çalışması Pratiği',
  },
  {
    step: 11,
    title: 'Kapanış',
    durationMinutes: 5,
    cumulativeStart: 145,
    cumulativeEnd: 150,
    kind: 'close',
    guidance: [
      'Değerlendiricilere teşekkür et; sonraki süreç adımlarıyla ilgili kısa ve yapıcı bir kapanış yap.',
      'Gün boyu sergilediğin sakin, profesyonel ve gelişime açık tutumu son dakikaya kadar koru.',
    ],
    avoidTraps: [
      'Performansın hakkında savunmacı açıklamalar yapmak veya değerlendiriciden anında puan/yorum istemek.',
      'Son dakikalarda odak ve profesyonelliği erken bırakmak.',
    ],
  },
];
