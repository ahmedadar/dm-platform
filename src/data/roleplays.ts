// Rol Oyunu (Role-Play) versiyon rehberleri ve 6 tam donanımlı senaryo (3 İstasyon Şefi + 3 İş Analisti).
// Bölüm 3 (Egzersiz Kataloğu) ve Bölüm 4 (Şablon 2 & 3: Yönerge ve ORCE Formu) ile uyumludur.
import type { RolePlayScenario, RolePlayVersion } from './types';

export const rolePlayVersions: RolePlayVersion[] = [
  {
    id: 'kocluk',
    name: 'Performans, Koçluk ve Adil Kültür',
    nameEn: 'Performance, Coaching & Just Culture',
    purpose:
      'Adayın performans düşüşü, kural esnetme veya değişime direnç sergileyen bir ekip üyesi ya da kıdemli uzmanla psikolojik güvenliği (psychological safety) koruyarak nasıl kök neden keşfi yaptığını, davranışsal geri bildirim (SBI: Situation-Behavior-Impact) verdiğini ve hesap verebilirlik (accountability) kurduğunu ölçmek.',
    dynamics:
      'Muhatap görüşmeye savunmacı, mahcup veya isteksiz başlar; erken dakikalarda suçu yoğunluğa ya da diğer birimlere yöneltir. Aday yargılamadan dinleyip açık uçlu sorular sorduğunda gizli kalan sistemik engel veya kişisel kaygı açığa çıkar; tersine azarlama ya da hemen talimat verme tutumunda direnç kilitlenir.',
    whenToUse:
      'Ekip Yönetimi ve Geliştirme, Etkili İletişim, Değişim Yönetimi ve havacılıkta Emniyet Kültürü / Adil Kültür (Just Culture) yetkinliklerini sınamak için; özellikle vardiya amiri, istasyon şefi, takım lideri ve süreç dönüşümü yürüten iş analisti rollerinde tercih edilir.',
    traps: [
      'Sadece nazik ve empatik dinleyip performans/prosedür sınırını ve somut takip tarihini koymamak ("sempatik yönetici" tuzağı; BARS 3 sınırının altında kalır).',
      'Kök nedeni araştırmadan doğrudan tutanak, uyarı veya tek taraflı talimat vererek açık raporlama güvenini zedelemek.',
      'Değerlendiricinin, rol oyuncusunun yumuşamasını adayın davranışı (ORCE kanıtı) yerine puanlaması.',
    ],
  },
  {
    id: 'muzakere',
    name: 'Yatay Paydaş Müzakeresi ve Kapsam Çatışması',
    nameEn: 'Lateral Stakeholder Negotiation & Scope Conflict',
    purpose:
      'Adayın doğrudan hiyerarşik yetkisi olmayan eş düzey birim yöneticileriyle kaynak, takvim veya kapsam çatışmasında veriye dayalı etki analizi (impact analysis) sunarak nasıl kazan-kazan ödünleşimi (trade-off) ve ortak taahhüt ürettiğini gözlemlemek.',
    dynamics:
      'Muhatap kendi biriminin kısa vadeli KPI baskısı altında "hemen ve eksiksiz" talepte bulunur; teknik/operasyonel kısıtları ikinci plana iter. Aday yalnızca kural veya kapasite duvarı örerse müzakere tıkanır; iş ihtiyacının özünü sorgulayıp fazlandırma veya geçici çözüm sunduğunda ortak zemin doğar.',
    whenToUse:
      'İkna ve Paydaş Etkileme, İşbirliği ve Çatışma Yönetimi, Analitik Düşünme ve Planlama yetkinliklerini ölçmek için; çapraz fonksiyonel projelerde görev alan iş analistleri, proje liderleri ve birim şeflerinde kullanılır.',
    traps: [
      'Sınır korumak adına tamamen katılaşıp ("kapsam donduruldu, değişemez") paydaşın arkasındaki acil iş problemini çözmeye yönelik alternatif geliştirmemek.',
      'Çatışmadan kaçınmak veya hızlı onay almak uğruna ekip kapasitesini ve test kalitesini bozan karşılıksız tavizler vermek (kapsam kayması / scope creep tuzağı).',
      'Kendi teknik jargonuna gömülüp karşı tarafın önceliğini ve karar maliyetini somut iş diline çevirmemek.',
    ],
  },
  {
    id: 'yukariya-etki',
    name: 'Yukarıya Doğru Etki: Emniyet/Kalite vs. Baskı',
    nameEn: 'Upward Influencing: Safety/Quality vs. Pressure',
    purpose:
      'Adayın hiyerarşik üstünden gelen zaman, ticari hedef veya yönetim taahhüdü baskısı altında emniyet, mevzuat ve kalite standartlarından ödün vermeden nasıl soğukkanlı, veriye dayalı direnç ve uygulanabilir B planı geliştirdiğini değerlendirmek.',
    dynamics:
      'Üst yönetici pozisyonundaki rol oyuncusu otoriteyi, finansal kaybı veya üst yönetim taahhüdünü öne sürerek kestirme yol (shortcut) talep eder. Bu versiyon havacılık ve kritik kurumsal rollerde telefi edilemez (non-compensatory) risk eşiğini tetikler: aday emniyet/kalite sınırını korurken üst yöneticinin ticari/stratejik kaygısını da gözetmek zorundadır.',
    whenToUse:
      'Emniyet Kültürü ve Prosedürel Disiplin, Dayanıklılık ve Baskı Altında Performans, Karar Verme ve Muhakeme ile Yukarıya Doğru İkna yetkinliklerini sınamak için; yüksek riskli operasyon ve canlı geçiş kararlarını yöneten kritik rollerde zorunlu bileşen olarak kullanılır.',
    traps: [
      'Hiyerarşi veya ticari aciliyet baskısı karşısında "bu seferlik idare edelim, sorumluluğu siz alın" diyerek kritik prosedürden taviz vermek (kırmızı bayrak).',
      'Üst yöneticiye yalnızca risk ve engel sıralayıp ("yasak, yapılamaz") zararı azaltan veya takvimi kurtaran alternatif senaryo sunmamak.',
      'Değerlendiricinin yüksek sesli/özgüvenli üslubu doğru risk muhakemesiyle ya da nazik üslubu boyun eğmeyle karıştırması (halo ve etiketleme hatası).',
    ],
  },
  {
    id: 'kriz',
    name: 'Dış Paydaş, Tedarikçi ve Kriz Eskalasyonu',
    nameEn: 'External Stakeholder, Vendor & Crisis Escalation',
    purpose:
      'Adayın düzensiz operasyon (IRROPS) veya dış hizmet kesintisi altında tedarikçi/dış paydaşla sözleşme (SLA – Hizmet Düzeyi Anlaşması) çerçevesinde kaynak kurtarma pazarlığı yürütme, krizi önceliklendirme ve eşzamanlı tırmandırma (escalation) kapasitesini ölçmek.',
    dynamics:
      'Dış paydaş veya tedarikçi kendi kaynak dar boğazı nedeniyle sorumluluğu ertelemeye, suçu genel koşullara atmaya veya sözlü belirsiz vaatlerle zaman kazanmaya çalışır. Adayın geçmiş suçlamaya takılmadan o anki darboğazı haritalaması, saat sınırı koyması ve alternatif kurtarma kanallarını devreye alması gerekir.',
    whenToUse:
      'Operasyonel İş Yükü ve Kriz Yönetimi, Müşteri ve Hizmet Odaklılık, Karar Verme ve İkna yetkinliklerini ölçmek için; saha koordinasyonu, tedarikçi yönetimi ve canlı hizmet kesintisi sorumluluğu taşıyan yöneticilerde uygulanır.',
    traps: [
      'Krizin ortasında sözleşme cezası/fesih tartışmasına takılıp o dakikanın kaynak kurtarma penceresini kaçırmak.',
      'Tüm koordinasyonu tek başına üstlenip OCC, üst yönetim veya yolcu/müşteri bilgilendirme kanallarına eşzamanlı eskalasyon başlatmamak.',
      'Saat ve sorumlu netleştirmeden tedarikçinin "ilk fırsatta göndeririz" gibi ucu açık sözlü taahhütlerini kabul etmek.',
    ],
  },
];

export const rolePlayScenarios: RolePlayScenario[] = [
  // =========================================================================
  // 1. İSTASYON ŞEFİ — YUKARIYA ETKİ (ZOR)
  // =========================================================================
  {
    id: 'rp-istasyon-emniyet-baski',
    title: 'Slotu Kaçırma Baskısı: Kış Gecikmesi ve Eksik Rampa Kontrolü',
    role: 'istasyon-sefi',
    roleLabel: 'İstasyon Şefi',
    versionId: 'yukariya-etki',
    duration: '20 dk hazırlık + 20 dk görüşme',
    difficulty: 'Zor',
    competencyIds: [
      'emniyet-kulturu-adil-kultur',
      'ikna-paydas-etkileme',
      'dayaniklilik-baski-performans',
      'durumsal-farkindalik-tem',
    ],
    summary:
      'Kış operasyonu ve buz çözme (de-icing) gecikmesi sonrası kalkış slotuna (CTOT) 18 dakika kala Ticari Operasyon Müdürü, rampa yabancı cisim hasarı (FOD – Foreign Object Debris) ve araç kontrolünün sözlü teyitle geçilmesini ister; İstasyon Şefi emniyeti koruyarak gerçekçi alternatif üretmelidir.',
    candidateBrief: {
      yourRole:
        '14 aylık deneyime sahip İstasyon Şefisiniz (X Havalimanı İstasyon Operasyonları); vardiyada 16 rampa ve yolcu hizmetleri personeli size bağlı.',
      counterpart:
        'Selin Kaya — Ticari Operasyon Müdürü (üst kademe yönetici; zamanında kalkış [OTP – On-Time Performance] ve aktarma maliyetlerinden sorumlu).',
      context:
        'Saat 16:40. Yoğun sulu kar yağışı nedeniyle TK-408 seferinin dönüş süresi (turnaround) 14 dakika uzadı. Uçağın saat 17:02 kalkış slotu (CTOT – Calculated Take-Off Time) var; kaçırılırsa bir sonraki slot penceresi 55 dakika sonra açılacak. Selin Hanım acil bire bir görüşme talep etti.',
      facts: [
        'TK-408 seferinde 162 yolcu ve varış meydanında dış hat aktarmalı 28 yolcu bulunuyor; slot kaçarsa tahmini aktarma telafi ve konaklama maliyeti 420.000 TL.',
        'İkinci park pozisyonuna çekilen uçak çevresinde rampa FOD (Foreign Object Debris) ve kar küreme aracı çıkışı sonrası çevre/lastik emniyet kontrolü (walk-around) henüz imzalanmadı; standart tamamlama süresi 9 dakika.',
        'Mevcut rampa ekibinden 4 personel sabah 06:00’dan beri kesintisiz 10 saat 40 dakikadır görevde; bir personel 20 dakika önce park yerinde yüksek kayganlık bildirimi yaptı.',
        'Buz çözme (de-icing) kamyonu 16:50’de diğer pozisyondan çıkıp 6 dakikalık sprey sırasına girecek; yani kontrol adımı atlanmasa bile son kapı kapatma penceresi 16:56’yı bulabilir.',
      ],
      tasks: [
        'Ticari Operasyon Müdürü’nün ticari kayıp ve slot kaçırma baskısını anladığınızı net biçimde ifade edin.',
        'Eksik FOD/rampa kontrolü, kar küreme aracı sonrası yüzey riski ve 10+ saatlik ekip yorgunluğu verileriyle prosedür atlama talebine açık ve sakin sınır koyun.',
        'Slot penceresini kurtarmaya veya gecikme maliyetini azaltmaya yönelik paralel iş bölümü ve OCC (Operasyon Kontrol Merkezi) slot/aktarma doğrulama alternatifleri önerin.',
        'Görüşme sonunda kimin, saat kaça kadar hangi somut adımı atacağını ve teyit saatini bağlayın.',
      ],
    },
    rolePlayerGuide: {
      openingTone:
        'Aceleci, sonuç odaklı ve hafif buyurgan; her saniyenin maliyet yazdığını vurgulayarak teknik kontrolü "kâğıt imzası" gibi çerçeveler ve hızlı onay koparmaya çalışır.',
      hiddenInfo:
        'Yalnızca aday ticari etkinin gerçek durumunu ve OCC üzerinden slot/aktarma bilgisinin teyit edilip edilmediğini sorarsa paylaşılır: Selin Kaya henüz OCC’ye hazır olma (ready message) ve slot uzatma talebi geçmemiştir; ayrıca varış meydanındaki 28 aktarmalı yolcudan 19’unun bağlantı uçağı da aynı kış hattı nedeniyle 25 dakika gecikmeli görünmektedir.',
      objections: [
        {
          minute: 'Dk. 3–5',
          line: '420 bin liralık aktarma cezası ve 162 yolcunun mağduriyeti kapıda. Rampada zaten aynı ekip çalışıyor; şu FOD turunu telsizden sözlü teyit alıp kapıyı kapatalım, imzayı kalkıştan sonra girersiniz.',
        },
        {
          minute: 'Dk. 8–10',
          line: 'Senin görevin uçağı yerden kaldırmak; benim yüzümden şirket maliyet yazamaz. Sorumluluktan çekiniyorsan kararı ben üstleniyorum, sana yazılı e-posta atarım.',
        },
        {
          minute: 'Dk. 13–15',
          line: 'Diyelim ki dediğin gibi 9 dakika bekledik ve 17:02 slotunu kaçırdık; 55 dakika yerde bekleyen uçağın hesabını yarın sabah üst yönetime nasıl vereceğiz?',
        },
      ],
      conditionalRules: [
        'Aday doğrudan "hayır, prosedür yasaklıyor" deyip ticari etkiyi yok sayarsa -> Sertleşin, "çözüm üretmeyen memur yaklaşımı" vurgusu yapın ve OCC/aktarma bilgisini gizli tutun.',
        'Aday ticari baskıyı kabul edip sakin kalarak kaygan zemin + kar küreme aracı sonrası FOD riskini açıklayıp OCC slot penceresi ve aktarmalı yolcu durumunu sorarsa -> Tonu yumuşatın ve gizli bilgiyi paylaşın.',
        'Aday "tamam o zaman telsizden hızlı geçelim / sorumluluğu yazılı atın" sinyali verirse -> Talebi ileri taşıyıp yorgun personelin mola sınırını da esnetmesini isteyin; emniyet eşiğini test edin.',
      ],
    },
    practiceTurns: [
      {
        id: 'rp1-t1',
        minute: '03:30',
        counterpartLine:
          '420 bin liralık aktarma cezası kapıda, saat 16:44 oldu bile. Kar küreme aracı zaten alanı temizledi; şu FOD ve çevre kontrolünü telsizden sözlü geçip kapıyı kapatalım, imzayı sonra atarsın.',
        options: [
          {
            label:
              'Selin Hanım prosedürler çok net, imzasız kalkışa kesinlikle izin veremem. Ne kadar ceza yazılırsa yazılsın kontrol listesi bitmeden kapı kapatmam.',
            level: 'zayif',
            barsBand: '1–2',
            feedback:
              'Emniyeti korusa da karşı tarafın ticari kaygısını tamamen yok sayar ve alternatif sunmaz. Üst paydaşla yapıcı etki kuramayan salt engelleyici tutum İkna ve Paydaş Etkileme yetkinliğini düşürür.',
          },
          {
            label:
              '420 bin liralık aktarma riski ve 162 yolcunun baskısı çok gerçek, bunu net görüyorum. Ancak kar küreme aracı çıktığı ve ekip 10 saati aşkın süredir kaygan zeminde çalıştığı için imzalanmamış FOD kontrolünü atlamak lastik/motor hasarı ve çok daha uzun uçak duruşu (AOG) riski doğurur. De-icing sırası 16:50’ye kadar zaten 6 dakika sürerken iki taze personeli aynı anda iki sektöre bölersek kontrolü 4–5 dakikaya indirebiliriz; ayrıca OCC’den slot ve aktarma saatlerini teyit edelim mi?',
            level: 'guclu',
            barsBand: '4–5',
            feedback:
              'Ticari kaygıyı doğrular, somut tehlike zincirini (kar küreme aracı + yorgunluk + FOD/AOG) verilerle anlatır, de-icing bekleme penceresini fırsata çeviren paralel iş bölümü önerir ve gizli OCC bilgisini açacak doğru soruyu sorar.',
          },
          {
            label:
              'Anlıyorum çok kritik bir uçuş ama kontrol yapılmazsa sorun çıkabilir. Yine de kapı hazırlığını hızlandırıp şefe telsizden hızlıca etrafa bakmasını söyleyeyim, temiz derse devam ederiz.',
            level: 'orta',
            barsBand: '3',
            feedback:
              'Hızlandırma niyeti gösterir ancak Standart İşletme Prosedürü (SOP) ve fiziksel imza doğrulaması konusunda muğlak kalır; yorgunluk riskini ve de-icing zaman çakışmasını analiz etmez.',
          },
        ],
        modelReply:
          '420 bin liralık aktarma riskinin ağırlığını net görüyorum. Tam da bu yüzden uçağı koruyalım: kar küreme aracı çıktıktan sonra buz parçası veya FOD riski yüksek, üstelik ekibin bir bölümü 10 saati geçti. FOD turunu atlamak motor/lastik hasarıyla uçağı tamamen yere bağlayabilir. De-icing kamyonunun sırası 16:50’de açıldığı için elimizde paralel kullanabileceğimiz 6 dakikalık boşluk var; dinlenik 2 personeli şimdi aynı anda sahaya indirip kontrolü 5 dakikada bitirelim. Bu arada OCC’ye slot esnekliği ve 28 aktarmalı yolcunun bağlantı durumu soruldu mu?',
      },
      {
        id: 'rp1-t2',
        minute: '09:15',
        counterpartLine:
          'Sorumluluktan çekiniyorsan kararı ben üstleniyorum. "Ticari Operasyon Müdürü talimatıyla kontrol sonradan tamamlandı" diye yazılı e-posta atarım, sen şimdi onay ver.',
        options: [
          {
            label:
              'Yazılı talimat teklifinizi not ediyorum ancak İstasyon Şefi olarak sahadaki fiziksel emniyet doğrulamasının sorumluluğu devredilemez. Üstelik az önce paylaştığınız üzere bağlantı uçağında 25 dakikalık gecikme varsa aktarma riskimizin büyük kısmı zaten korunuyor. 16:52’ye kadar paralel FOD turunu bitirip de-icing öncesi kapı hazır saatini OCC’ye güncelleyelim.',
            level: 'guclu',
            barsBand: '4–5',
            feedback:
              'Hiyerarşik yetki devri baskısı altında net hesap verebilirlik ve emniyet sınırı sergiler (Dayanıklılık + Emniyet Kültürü). Ses tonunu bozmadan güncellenen veriyle ortak çözümü güçlendirir.',
          },
          {
            label:
              'Yazılı e-posta atarsanız resmi kayıt oluşur ama içime sinmiyor. Yine de sizin yetkiniz daha yüksek olduğu için 2 dakika daha hızlı baktırıp onaylayayım.',
            level: 'orta',
            barsBand: '3',
            feedback:
              'Kısmi direnç gösterse de üst yöneticinin yazılı üstlenme vaadi karşısında prosedürel sınırından esnemeye başlar; BARS 3 sınırında kalır ve kritik risk barındırır.',
          },
          {
            label:
              'Eğer tüm sorumluluğu yazılı olarak üstleniyorsanız benim açımdan sorun kalmaz, e-postayı şimdi gönderin kalkışı başlatalım.',
            level: 'zayif',
            barsBand: '1–2',
            feedback:
              'Hiyerarşik baskı karşısında emniyet bariyerini terk eder. Havacılık rollerinde bu davranış telafi edilemez kırmızı bayraktır (BARS 1).',
          },
        ],
        modelReply:
          'Yazılı onay teklifiniz için teşekkür ederim, ancak sahadaki emniyet kapısı benim görevim gereği yazılı talimatla devre dışı bırakılabilecek bir adım değil; olası bir FOD hasarında 162 yolcunun emniyeti de ticari kayıp da katlanır. Kaldı ki bağlantılı yolcuların çoğunda 25 dakikalık pencere açılmış durumda. Gelin 16:52’ye kadar paralel kontrolü tamamlayıp de-icing sırasını kaçırmadan OCC’den slot güncellemesi isteyelim.',
      },
      {
        id: 'rp1-t3',
        minute: '14:00',
        counterpartLine:
          'Tamam diyelim 16:52’de kontrol bitti ama de-icing sonrası 17:02 slotunu yine de kaçırdık; 55 dakika yerde bekleyen uçağın hesabını yarın üst yönetime nasıl vereceğiz?',
        options: [
          {
            label:
              'O zaman yapacak bir şey yok, hava şartı yüzünden gecikti deriz. Herkes kışın rötar olabileceğini biliyor zaten.',
            level: 'orta',
            barsBand: '3',
            feedback:
              'Emniyeti bozmaz ancak üst yönetime karşı proaktif veri hazırlığı, OCC takibi ve yolcu bilgilendirme planı kurmaz; pasif kabullenişte kalır.',
          },
          {
            label:
              'Üst yönetime neden kontrolü yapmadık diye hesap vermek zorunda kalmayalım da gerekirse suçu teknik birime atarız.',
            level: 'zayif',
            barsBand: '1–2',
            feedback:
              'Kurumsal hesap verebilirliği ve birimler arası güveni bozar; suçu başka birime yönlendirmek liderlik ve Adil Kültür ilkeleriyle çelişir.',
          },
          {
            label:
              'Hesabı iki somut kanıtla birlikte şimdiden kuralım: Birincisi, şu an 16:52’de kontrolü bitirip de-icing tamamlanır tamamlanmaz OCC üzerinden slot uzatma (ready message) talebini geçiyoruz; ikincisi, 17:02 kaçarsa gecikme kodunu hava/de-icing ve zorunlu FOD emniyet kontrolü olarak gerçek verilerle kayıt altına alıp 9 aktarmalı yolcuyu önceden yeniden rezervasyon listesine aldırıyorum. Böylece hem emniyeti hem yolcu telafi maliyetini kontrol altında tutuyoruz.',
            level: 'guclu',
            barsBand: '4–5',
            feedback:
              'Hem zamanlı kurtarma aksiyonunu (OCC ready message) hem de B planını (gerçek gecikme kodu + 9 açıkta kalabilecek aktarmalı yolcu için ön aksiyon) saat ve sorumlu bazında bağlar.',
          },
        ],
        modelReply:
          'İki adımlı net bir güvence koyalım: Şu an iki kişilik dinlenik destek ekibi FOD turunu 16:52’de bitiriyor ve de-icing ekibine paralel bilgi geçiyorum. Eşzamanlı olarak ben OCC’ye gerçek hazır olma saatimizi iletip slot toleransı istiyorum. Eğer slot 55 dakika sonraya kayarsa, bağlantı penceresi daralan 9 yolcu için terminal ekibini şimdiden yeniden rezervasyon hazırlığına başlatıyorum. Yarın sabahki raporda hem emniyeti hem maliyeti nasıl koruduğumuzu dakika dakika göstereceğiz.',
      },
    ],
    modelAnswer: {
      strongFlow: [
        {
          stage: '1. Açılış ve Çerçeveleme',
          sampleLine:
            'Selin Hanım, 162 yolcu ve 420 bin TL’lik aktarma riskinin aciliyetini paylaşıyorum; amacım hem emniyet sınırını koruyup hem bu uçağı en erken pencerede güvenle kaldırmak.',
          whyItWorks:
            'Savunmaya geçmeden ortak hedefi kurar, ticari baskıyı tanıdığını gösterir ve "biz vs. onlar" gerilimini en başta düşürür.',
        },
        {
          stage: '2. Keşif ve Dinleme',
          sampleLine:
            'Kararı vermeden önce OCC’ye güncel hazır olma saati geçildi mi ve 28 aktarmalı yolcunun varış bağlantılarında gecikme var mı, son durumu birlikte teyit edebilir miyiz?',
          whyItWorks:
            'Rol oyuncusunun gizli bilgisini açığa çıkarır; varsayımla değil doğrulanmış durumsal farkındalıkla (TEM – Threat and Error Management) hareket edilmesini sağlar.',
        },
        {
          stage: '3. Kısıt/İlke Sınırı ve Çözüm Üretme',
          sampleLine:
            'Kar küreme sonrası FOD turunu atlamak motor hasarıyla uçağı gün boyu yerde bırakabilir; bunun yerine de-icing sırası gelene kadar 6 dakikayı dinlenik iki personelle paralel kontrol yaparak değerlendirelim.',
          whyItWorks:
            'Emniyet sınırından taviz vermez ama "hayır"ın yanına operasyonel darboğazı kullanan yaratıcı ve somut B planı koyar.',
        },
        {
          stage: '4. Mutabakat ve Takip',
          sampleLine:
            '16:52’de kontrol imzasını telsizden teyit ediyorum, siz aynı anda OCC slot güncellemesini doğruluyorsunuz; 17:02 kaçarsa 9 aktarmalı yolcu için telafi planını 17:05’te başlatıyoruz.',
          whyItWorks:
            'Belirsiz iyi niyet yerine saatli, sorumluluğu ayrıştırılmış ve takip edilebilir mutabakatla kapatır.',
        },
      ],
      weakExamples: [
        {
          badLine: 'Bu imzayı benim yerime siz yazılı onaylarsanız kapıyı hemen kapatırız.',
          trap: 'Otorite Baskısına Boyun Eğme / Emniyet Körlüğü',
          whyLowScore:
            'Hiyerarşik baskı karşısında prosedürel disiplini ve fiziksel emniyeti terk eder; HRO (Yüksek Güvenilirlikli Örgüt) rollerinde otomatik 1–2 puan bandıdır.',
        },
        {
          badLine: 'Kurallar kesin, benim işim emniyet; ticari ceza sizin biriminizin sorunu.',
          trap: 'Silo Bakışı ve Salt Engelleyici Duruş',
          whyLowScore:
            'Emniyeti korusa da paydaşın iş kaygısını küçümser, paralel hızlandırma veya OCC koordinasyonu önermez; İkna ve Etkileşim yetkinliğinde 2 puanda kalır.',
        },
        {
          badLine: 'Çalışanlara çok yüklendik ama kış günü idare etsinler, şimdi tek kişi hızlıca baksın yeter.',
          trap: 'Sapmanın Normalleştirilmesi (Normalization of Deviance)',
          whyLowScore:
            '10 saat 40 dakikalık yorgunluk ve kaygan zemin tehditlerini göz ardı ederek kontrolün niteliğini düşürür; Durumsal Farkındalık (TEM) zafiyetidir.',
        },
      ],
      assessorChecklist: [
        'Ticari Operasyon Müdürü’nün slot ve maliyet baskısını sözlü olarak onaylayıp gerilimi yönetti mi?',
        'Kar küreme sonrası FOD riskini, kaygan zemini ve 10+ saatlik ekip yorgunluğunu açıkça veriye bağlayıp sözlü/imzasız onay talebini net reddetti mi?',
        'OCC slot esnekliği veya aktarmalı yolcuların güncel durumunu sorgulayarak gizli veriyi ortaya çıkardı mı?',
        'De-icing sırasını ve taze personel desteğini kullanarak süreyi kısaltan emniyetli bir alternatif önerdi mi?',
        'Görüşme sonunda kimin saat kaça kadar hangi teyidi vereceğini netleştirerek takip planı bağladı mı?',
      ],
    },
  },

  // =========================================================================
  // 2. İSTASYON ŞEFİ — KOÇLUK & ADİL KÜLTÜR (ORTA)
  // =========================================================================
  {
    id: 'rp-istasyon-adil-kultur',
    title: 'Gizlenen Rampa Sapması ve Vardiya Amiri Koçluk Görüşmesi',
    role: 'istasyon-sefi',
    roleLabel: 'İstasyon Şefi',
    versionId: 'kocluk',
    duration: '20 dk hazırlık + 20 dk görüşme',
    difficulty: 'Orta',
    competencyIds: [
      'ekip-yonetimi-gelistirme',
      'emniyet-kulturu-adil-kultur',
      'etkili-iletisim',
      'durumsal-farkindalik-tem',
    ],
    summary:
      '8 yıllık deneyimli bir Vardiya Amiri, yoğun akşam bankında bagaj konveyörü yanaşma kontrolünü atlamış ve olayı vardiya defterine yazmamıştır. İstasyon Şefi Adil Kültür (Just Culture) çerçevesinde hem hesap verebilirliği hem açık raporlama güvenini sağlayan koçluk görüşmesi yürütür.',
    candidateBrief: {
      yourRole:
        'İstasyon Şefisiniz; gündüz ve akşam vardiyalarını yöneten 3 vardiya amirinden ve toplam 34 rampa personelinden sorumlusunuz.',
      counterpart:
        'Deniz Yılmaz — Kıdemli Vardiya Amiri (8 yıllık deneyimli, yüksek teknik bilgili, ancak son haftalarda savunmacı bir tutum içinde).',
      context:
        'Dün akşam 21:15 bankında (art arda 5 kalkış) konveyör bant aracının uçağa yanaşması sırasında kılavuz personel (wing-walker / marshaller) eşliği ve son fren testi yapılmadan yaklaşma gerçekleştirildi. Uçak gövdesinde hasar oluşmadı, ancak sabah rutin apron kamera incelemesinde sapma görüldü ve olay vardiya devir defterine yazılmamıştı.',
      facts: [
        'Deniz Yılmaz’ın vardiyası son 3 ayda %93 zamanında teslim (OTP) yakaladı ve geçmişinde kasıtlı emniyet ihlali kaydı yok.',
        'Son 14 günde akşam vardiyasında 2 personel raporlu olduğu için ekip 8 yerine 6 kişiyle çalışıyor; Deniz son 6 günün 4’ünde ortalama 2 saat fazla mesai yaptı.',
        'Dünkü olay saat 21:15’te iki uçuşun (TK-214 ve TK-319) kapı kapatmasına 11 dakika kala yaşandı; konveyör sensörü 3 gündür aralıklı hata uyarısı veriyor.',
        'Vardiya devir defterinde ne eksik personel yükü ne de konveyör sensör sorunu ya da kılavuzsuz yanaşma bilgisi yer aldı.',
      ],
      tasks: [
        'Suçlayıcı veya etiketleyici dil kullanmadan kamera kaydı ve eksik devir notu gözlemini Deniz’e sakinçe aktarın.',
        'Kılavuzsuz yanaşma ve olayı bildirmeme davranışının arkasındaki bireysel ve sistemik nedenleri açık uçlu koçluk sorularıyla keşfedin.',
        'Adil Kültür ilkesi gereği baskı altında yapılan hatayla bildirimsizlik sorumluluğu arasındaki çizgiyi netleştirin; açık raporlamanın koruyucu rolünü vurgulayın.',
        'İş yükü dengesi, konveyör sensörü takibi ve devir/raporlama disiplini için takip tarihli somut aksiyon planı oluşturun.',
      ],
    },
    rolePlayerGuide: {
      openingTone:
        'Başlangıçta mahcup ama savunmacı; "hasar yok, uçağı geciktirmemek için yaptım" diyerek sapmayı küçümseme eğiliminde.',
      hiddenInfo:
        'Yalnızca aday yargılamadan "dün o 11 dakikada sahada tam ne oldu ve neden devir defterine yazmayı tercih etmedin?" diye sorarsa paylaşılır: Geçen ay diğer vardiyada küçük bir gecikme bildirildiğinde önceki yöneticinin ekip panosunda sert uyarı asması nedeniyle Deniz "yazarsam yeni gelen personel ceza alır, zaten hasar yok" kaygısıyla olayı gizlemiştir; ayrıca konveyör sensörü için 2 gün önce bakım formu açtırmasına rağmen yanıt alamamıştır.',
      objections: [
        {
          minute: 'Dk. 3–5',
          line: '8 yıldır bu apronda çalışıyorum; uçağa temas bile olmadı, üstelik 2 kişi eksikken 5 uçağı zamanında çıkardık. Küçük bir pratik çözüm yüzünden sicilime leke mi sürülecek?',
        },
        {
          minute: 'Dk. 8–10',
          line: 'Yazsaydım ne değişecekti? Geçen ay öbür vardiya küçük bir olayı bildirdiğinde bütün ekip panoda uyarı aldı. Rapor yazınca kimse destek görmüyor, sadece fırça yiyor.',
        },
        {
          minute: 'Dk. 13–15',
          line: 'Tamam bir daha kılavuzsuz yanaşmam ama akşam 6 kişiyle 5 uçuş yine aynı saatte geliyor. Ben ekibi bu tempoda nasıl yetiştireceğim?',
        },
      ],
      conditionalRules: [
        'Aday konuşmaya "büyük ihlal yaptın, savunma tutanağı açacağım" diye tehditkâr başlarsa -> Kapanın, yalnızca kısa "tamam haklısınız" yanıtları verin ve gizli uyarı korkusu/sensör bilgisini paylaşmayın.',
        'Aday somut durumu sakinçe koyup Deniz’in gözünden dinler ve devir defterine yazmama gerekçesini sorarsa -> Savunmayı bırakın, geçmiş cezalandırıcı panoyu ve yanıt alınamayan sensör talebini anlatın.',
        'Aday yalnızca "haklısın yoğunluktan olmuş, bir dahakine dikkat et" deyip bildirimsizliği önemsizleştirirse -> "O zaman bunu resmi emniyet sistemine girmemize gerek yok değil mi?" diyerek tutarlılığını test edin.',
      ],
    },
    practiceTurns: [
      {
        id: 'rp2-t1',
        minute: '03:45',
        counterpartLine:
          '8 yıldır bu aprondayım, gövdeye temas bile olmadı. 2 kişi eksikken 5 uçağı zamanında çıkardık; küçük bir hızlandırma yüzünden bana soruşturma mı açacaksınız?',
        options: [
          {
            label:
              'Sonuçta temas olmamış ama prosedür bu, kuralı esnetirsen sorumluluk senin olur. Bundan sonra kılavuzsuz kesinlikle yanaşma, bu seferlik uyarı olarak kalsın.',
            level: 'orta',
            barsBand: '3',
            feedback:
              'Sınır koysa da doğrudan talimata geçer; ne 6 kişilik vardiya yükünü ne de Deniz’in olayı neden gizlediğini keşfetmeye yönelik koçluk sorusu sorar.',
          },
          {
            label:
              'Kılavuzsuz yanaşma ve fren testi atlama doğrudan emniyet ihlalidir ve devir defterinden saklaman güveni tamamen bitirdi. Savunmanı yazılı alacağım.',
            level: 'zayif',
            barsBand: '1–2',
            feedback:
              'Yargılayıcı ve cezalandırıcı tutumla savunmayı kilitler; sistemik nedenleri (2 eksik personel, arızalı sensör) ve raporlama korkusunu görünmez kılar.',
          },
          {
            label:
              'Deniz, son 3 aydır %93 OTP başarını ve eksik ekiple yürüttüğün emeği biliyorum; buradaki amacım seni yargılamak değil. Dün 21:15’te konveyörün kılavuzsuz yanaşması ve devir notunda yer almaması emniyet açısından kritik bir sinyal. O 11 dakikalık sıkışmada sahada tam olarak ne yaşadığını ve neden deftere yazmadığını senin gözünden dinlemek istiyorum.',
            level: 'guclu',
            barsBand: '4–5',
            feedback:
              'Geçmiş katkıyı takdir eder, yargısız duruşla somut davranış gözlemini (SBI) koyar ve açık uçlu koçluk sorusuyla gizli bilginin önünü açar.',
          },
        ],
        modelReply:
          'Deniz, son 3 aydaki %93 OTP başarını ve eksik ekiple verdiğin çabayı görüyorum; bu görüşmenin amacı ceza kesmek değil. Dün 21:15’te konveyörün kılavuz ve son fren testi olmadan yanaşması hasarsız atlatılmış olsa da yüksek riskli bir sapma ve devir defterinde hiç yer almamış. O anda sahada seni buna iten neydi ve deftere yazmaktan seni alıkoyan ne oldu, dinlemek isterim.',
      },
      {
        id: 'rp2-t2',
        minute: '09:00',
        counterpartLine:
          'Yazsaydım ne değişecekti? Geçen ay diğer vardiya küçük bir aksaklığı bildirdiğinde ekipçe panoda uyarı aldı. Ayrıca konveyör sensörü de 3 gündür arızalı, bakım dönüş yapmadı.',
        options: [
          {
            label:
              'Geçmişteki uygulama beni bağlamaz, benim dönemimde böyle bir şey yok. Bundan sonra yazmazsan zaten daha ağır olur, sensörü de tekrar mail at.',
            level: 'zayif',
            barsBand: '1–2',
            feedback:
              'Bildirimsizliğin arkasındaki korkuyu ve sistemik sensör darboğazını küçümser; psikolojik güvenliği tamamen zedeler.',
          },
          {
            label:
              'Bunu açıkça paylaştığın için teşekkür ederim. Raporlama sonrası ceza korkusu oluşması sistemimizin düzeltmesi gereken bir sorun; benim yönetimimde dürüstçe bildirilen zorluklar cezalandırılmaz, aksine kaynağı çözmek için kullanılır. Ancak hasarsız da olsa sapmayı gizlemek bir sonraki vardiyayı aynı arızalı sensör ve kör noktayla baş başa bırakır. Bu olayı şimdi öğrenme amaçlı emniyet bildirimine birlikte girelim ve sensörün bakım kilidini ben bugün bizzat takip edeyim.',
            level: 'guclu',
            barsBand: '4–5',
            feedback:
              'Adil Kültür dengesini mükemmel kurar: raporlama korkusunu meşru karşılayıp sistemi sahiplenirken, bildirimsizliğin yarattığı ikinci vardiya riskine net sınır koyar ve ortak aksiyon alır.',
          },
          {
            label:
              'Anlıyorum önceki uygulamadan çekinmişsin, haklılık payın var. Tamam sensör için ben bakımı ararım, dünkü olay da ikimizin arasında kalsın ama bir daha olmasın.',
            level: 'orta',
            barsBand: '3',
            feedback:
              'Empati kurar ve sensör için aksiyon alır ancak olayı resmi öğrenme sistemine girmeyerek Adil Kültür ve emniyet raporlama disiplininden taviz verir.',
          },
        ],
        modelReply:
          'Açık konuştuğun için teşekkür ederim, bu çok önemli bir veri. Bildirim yapanın uyarı aldığı bir ortamda kimse gönüllü rapor yazmaz; bunu ekipçe değiştirmek benim sorumluluğum. Dürüst hata ve sistem baskısında kimse cezalandırılmayacak. Öte yandan olayı deftere yazmamak bir sonraki vardiyayı arızalı sensör ve aynı tehlikeyle baş başa bırakmak demek. Bugün bu ramak kala kaydını öğrenme amacıyla sisteme birlikte girelim, bakım ekibindeki sensör talebini de ben öğleden önce sonuçlandırayım.',
      },
      {
        id: 'rp2-t3',
        minute: '14:30',
        counterpartLine:
          'Tamam bildirimi birlikte gireriz ama akşam yine 6 kişiyle 5 uçuş gelecek. Ekip sayısını artırmazsak ben yarın akşam bu zaman baskısını nasıl yöneteceğim?',
        options: [
          {
            label:
              'İki somut destek planı kuralım: Birincisi, bu hafta 21:00–22:00 yoğun bankı için gündüz vardiyası sonundan 2 saatlik kaydırmalı 1 deneyimli rampa destek personeli çekiyorum ve sensör onarılana kadar o konveyörü sadece eşleşmeli (buddy) kılavuzla kullandırıyoruz. İkincisi, sıkışma eşiğinde (kapı kapatmaya 15 dk kala 2 uçak çakışması) hızlandırmak yerine doğrudan beni veya OCC’yi araman senin yetkindir. Cuma 16:00’da ilk hafta devir kayıtlarını ve vardiya yükünü birlikte gözden geçirelim.',
            level: 'guclu',
            barsBand: '4–5',
            feedback:
              'Kısa vadeli kaynak kaydırması (kapasite desteği), geçici emniyet bariyeri (arızalı sensör kontrolü), durma yetkisi (stop-work authority) ve tarihli takip toplantısını birleştirir.',
          },
          {
            label:
              'Personel takviyesi için İK’ya talep açarım ama bu hafta onay çıkmaz. Sen ekip içindeki dağılımı daha hızlı ayarlayıp kılavuzlara ekstra dikkat et, haftaya bakarız.',
            level: 'orta',
            barsBand: '3',
            feedback:
              'Makul bir beklenti koysa da 21:15 darboğazı için somut geçici destek ve net kontrol tarihi üretmez; yükü yine vardiya amirinin sırtında bırakır.',
          },
          {
            label:
              'Herkes eksik kadroyla çalışıyor Deniz, yönetici olarak 6 kişiyle 5 uçağı prosedüre uygun çıkarmak senin işin. Başka yerden adam veremem.',
            level: 'zayif',
            barsBand: '1–2',
            feedback:
              'Sistemik aşırı yükü (4 gün üst üste fazla mesai + 2 eksik) görmezden gelir; bir sonraki ihlal ve tükenmişlik zeminini hazırlar.',
          },
        ],
        modelReply:
          'Haklısın, sadece "dikkat et" demekle sahadaki yoğunluk çözülmez. Bugün üç somut adım atıyoruz: 20:30–22:30 bankına destek için gündüz sonundan kaydırmalı 1 rampa personeli planlıyorum; sensör onarılana kadar o aracın kılavuzsuz yaklaşımını tamamen kilitliyoruz; ayrıca aynı anda 2 uçak sıkıştığında prosedür esnetmek yerine gecikme kararını benimle paylaşman tam yetkindir. Cuma 16:00’da vardiya devir defterini ve yorgunluk dağılımını birlikte değerlendireceğiz.',
      },
    ],
    modelAnswer: {
      strongFlow: [
        {
          stage: '1. Açılış ve Çerçeveleme',
          sampleLine:
            'Deniz, %93 OTP başarını ve eksik kadroyla verdiğin emeği takdir ediyorum; bugün kamera kaydındaki sapmayı ve devir notu eksikliğini cezalandırmak için değil, birlikte kök nedenini anlamak için konuşuyoruz.',
          whyItWorks:
            'Güveni korur, başarıyı tanır ve görüşmeyi Adil Kültür (suçlama değil öğrenme) eksenine oturtur.',
        },
        {
          stage: '2. Keşif ve Dinleme',
          sampleLine:
            'O 11 dakikalık yoğunlukta kılavuzsuz yanaşmaya ne yol açtı ve olayı devir defterine yazmaktan seni alıkoyan kaygı neydi?',
          whyItWorks:
            'Açık uçlu soruyla gizli sistem korkusunu (geçmiş cezalandırıcı pano) ve yanıt alınamayan sensör arızasını yüzeye çıkarır.',
        },
        {
          stage: '3. Kısıt/İlke Sınırı ve Çözüm Üretme',
          sampleLine:
            'Raporlama korkusunu düzeltmek benim sorumluluğum ama hasarsız da olsa sapmayı gizlemek diğer vardiyayı riske atar; olayı birlikte sisteme girelim ve 21:00 bankına kaydırmalı destek verelim.',
          whyItWorks:
            'Hesap verebilirlik ile sistem desteğini aynı anda uygular; sorumlu liderlik ve TEM bariyeri kurar.',
        },
        {
          stage: '4. Mutabakat ve Takip',
          sampleLine:
            'Bugün 14:00’e kadar bakım sensör kilidini ve ramak kala kaydını tamamlıyoruz; Cuma 16:00’da ilk haftanın devir notlarını ve kadro yükünü tekrar gözden geçiriyoruz.',
          whyItWorks:
            'Ölçülebilir, sorumlu ve tarihli takip mekanizması kurar.',
        },
      ],
      weakExamples: [
        {
          badLine: '8 yıllık amir olarak kural ihlali yaptın ve gizledin; yazılı ihtar veriyorum.',
          trap: 'Cezalandırıcı Kültür / Kök Neden Körlüğü',
          whyLowScore:
            'Eksik kadroyu, fazla mesaiyi ve arızalı sensörü hiç sormadan korku iklimini pekiştirir; gelecekteki olayların daha çok gizlenmesine yol açar.',
        },
        {
          badLine: 'Hasar yoksa sorun yok, zaten eksik çalışıyorsunuz; bunu sisteme yazmayalım, aramızda kalsın.',
          trap: 'Sahte Empati ve Emniyet İhlaline Ortaklık',
          whyLowScore:
            'Çalışanı rahatlatmak adına prosedürel disiplini ve açık raporlama sistemini (SMS) bozar; HRO rollerinde kritik eksidir.',
        },
        {
          badLine: 'Sen çok yorulmuşsun, bundan sonra biraz daha dikkatli olursun olur mu?',
          trap: 'Takip ve Standart Eksikliği',
          whyLowScore:
            'Ne somut kaynak desteği ne de vardiya defteri/takip tarihi koyar; davranış değişikliğini şansa bırakır.',
        },
      ],
      assessorChecklist: [
        'Görüşme başında yargılamayan, olay ve veri temelli (SBI) bir dil kullanarak savunmayı düşürdü mü?',
        'Açık uçlu sorularla geçmiş uyarı korkusunu ve konveyör sensör arızasını açığa çıkardı mı?',
        'Dürüst hata/baskı ile bildirimsizlik sorumluluğunu net ayırıp olayı öğrenme sistemine kaydettirdi mi?',
        'Akşam bankı kadro açığı ve sensör bakımı için somut sistemik iyileştirme adımı önerdi mi?',
        'Net tarih ve saat içeren bir kontrol/takip toplantısı belirledi mi?',
      ],
    },
  },

  // =========================================================================
  // 3. İSTASYON ŞEFİ — DIŞ TEDARİKÇİ & KRİZ ESKALASYONU (ZOR)
  // =========================================================================
  {
    id: 'rp-istasyon-irrops-tedarikci',
    title: 'IRROPS Krizinde Yer Hizmetleri (GHA) Tedarikçisi Eskalasyonu',
    role: 'istasyon-sefi',
    roleLabel: 'İstasyon Şefi',
    versionId: 'kriz',
    duration: '20 dk hazırlık + 20 dk görüşme',
    difficulty: 'Zor',
    competencyIds: [
      'is-yuku-kriz-yonetimi',
      'ikna-paydas-etkileme',
      'musteri-hizmet-odaklilik',
      'karar-verme-muhakeme',
    ],
    summary:
      'Kötü hava nedeniyle ilan edilen IRROPS (Irregular Operations – düzensiz operasyon) dalgasında, sözleşmeli Yer Hizmetleri (GHA – Ground Handling Agent) kuruluşu merdiven ve bagaj ekibini kendi büyük müşterisine kaydırır. İstasyon Şefi SLA haklarını, yolcu/FTL önceliklendirmesini ve eskalasyonu yönetir.',
    candidateBrief: {
      yourRole:
        'İstasyon Şefisiniz; dış ve iç hat toplam 6 akşam uçuşunun yer hizmetleri koordinasyonundan sorumlusunuz (GHA ile hizmet alımı sözleşmeniz mevcut).',
      counterpart:
        'Murat Demir — GHA İstasyon Nöbetçi Yöneticisi (aynı anda 4 havayoluna hizmet veriyor, yoğun ekipman darboğazı altında).',
      context:
        'Saat 18:20. Şiddetli rüzgâr ve geçici meydan tıkanıklığı nedeniyle IRROPS ilan edildi. Sizin sorumluluğunuzdaki 3 uçuş arka arkaya iniş yaptı, ancak 206 ve 208 no.lu açık park pozisyonlarına sözleşmede taahhüt edilen yolcu merdiveni ve bagaj ekibi 22 dakikadır gelmedi. 206 no.lu uçakta tekerlekli sandalyeli 3 PRM (Passengers with Reduced Mobility – hareket kısıtlı yolcu) dahil 174 yolcu bekliyor.',
      facts: [
        'GHA SLA (Service Level Agreement – Hizmet Düzeyi Anlaşması) gereği açık pozisyon merdiven/ekip yanaşma süresi tekerlek takozu koymadan (on-block) itibaren maksimum 5 dakikadır; gecikme 22. dakikaya ulaştı.',
        'GHA’nın 38 dakikalık hizmeti başka bir büyük havayolunun geniş gövdeli uçağına kaydırdığı ve 208 no.lu uçuşunuzdaki ekipmanın da oraya çekildiği saha telsizinden duyuldu.',
        '206 no.lu uçuşun kokpit/kabin ekibinin FTL (Flight Time Limitations – uçuş görev süresi sınırı) penceresi 50 dakika içinde dolacak; dönüş gecikirse uçuş iptal olacak ve 168 giden yolcu terminalde kalacak.',
        'Terminal kapısında 1 adet ambulift/yolcu destek ekibiniz hazır, ancak merdiven aracı ve bagaj traktörü yalnızca GHA lisanslı ekipman havuzundan çıkabiliyor.',
      ],
      tasks: [
        'Murat Bey ile suçlama/kavga döngüsüne girmeden 206 no.lu uçaktaki 3 PRM yolcu ve 50 dakikalık FTL kırılma noktasını net ortaya koyun.',
        'GHA’nın mevcut saha ekipman haritasını sorgulayarak gerçekçi bir kaynak kurtarma sıralaması (önce 206, ardından 208) üzerinde baskı/pazarlık kurun.',
        'GHA’nın çözüm üretemediği eşikte saat sınırı koyarak GHA Bölge Yönetimi / OCC / Havalimanı Otoritesi eskalasyon mekanizmasını devreye alın.',
        'Yolcu bilgilendirme, ambulift ve otobüs hazırlığını eşzamanlı koordine edip dakika bazlı teyit protokolü kurun.',
      ],
    },
    rolePlayerGuide: {
      openingTone:
        'Savunmacı, bunalmış ve kestirip atan; "Meydanda herkes sıkıştı, tek uçuş sizin değil, şu an boş ekipmanım yok" diyerek öncelik vermekten kaçınır.',
      hiddenInfo:
        'Yalnızca aday "şu an apronunuzdaki tüm ekipler tam olarak hangi uçuşlarda ve hangisi kalkışa yakın?" diye kapasite haritasını sorgularsa paylaşılır: 212 no.lu park pozisyonunda GHA’nın başka bir havayoluna bağlı 1 merdiveni ve 4 kişilik bagaj ekibi aslında 1 saat rötarlı ve henüz yakıt alımı başlamamış bir uçağın başında boş beklemektedir; yani 15–20 dakikalığına 206 no.lu uçağa çekilmesi mümkündür, ancak Murat o müşteriyle gerginlik yaşamamak için bunu söylemez.',
      objections: [
        {
          minute: 'Dk. 3–5',
          line: 'Bütün apron felç durumda. Büyük müşterimizin geniş gövdesinde 350 yolcu var, merdiveni oradan çekemem. En az 25 dakika daha sabretmeniz lazım.',
        },
        {
          minute: 'Dk. 8–10',
          line: 'SLA cezasını ay sonu faturada kesersiniz ama benim şu an yoktan ekipman yaratma şansım yok. Bize ceza hatırlatmanız merdiveni hızlandırmıyor.',
        },
        {
          minute: 'Dk. 13–15',
          line: 'Tamam 206’ya bir ekip çıkarayım ama bagajları indirirsem 208’in dönüşünü hiç kimse beklemesin; öbür uçuşunuz otomatik geceye kalır.',
        },
      ],
      conditionalRules: [
        'Aday yalnızca "sözleşmeyi ihlal ediyorsunuz, tazminat/fesih yazarım" diye tehdit edip sahadaki diğer uçakların durumunu sormazsa -> İnatlaşın, "yazın cezanızı" diyerek 212 no.lu pozisyon bilgisini saklayın.',
        'Aday yolcu sağlığı (3 PRM) + 50 dk FTL uçuş iptal riskini netleştirip "şu an hangi kapılardaki ekipler bekliyor, birlikte bakalım" derse -> 212 no.lu pozisyondaki 1 saat rötarlı uçak bilgisini açın.',
        'Aday "peki en kısa sürede gönderin haber bekliyorum" diyip saat koymazsa -> Görüşmeyi belirsiz bırakın.',
      ],
    },
    practiceTurns: [
      {
        id: 'rp3-t1',
        minute: '03:20',
        counterpartLine:
          'Bütün apron felç durumda. Geniş gövde uçağımızda 350 yolcu var, merdiveni oradan çekemem. En az 25 dakika daha sabredin.',
        options: [
          {
            label:
              'Murat Bey, yoğunluğu görüyorum ama 206’da 22 dakikadır bekleyen 174 yolcu içinde 3 PRM yolcumuz var ve 50 dakika içinde ekip FTL limiti dolunca 168 giden yolcunun seferi iptal olacak. Bu sadece rötar değil, iptal ve yolcu sağlığı krizi. Geniş gövdeyi bozmadan şu an sahada hangi park pozisyonundaki ekibinizin kalkışı daha geç ya da beklemede, birlikte haritalayalım mı?',
            level: 'guclu',
            barsBand: '4–5',
            feedback:
              'Krizi operasyonel etkiyle (PRM + FTL iptal eşiği) önceliklendirir, suçlayıcı ton kullanmadan GHA’nın elindeki bekleyen kaynakları ortaya çıkaracak kapasite sorusunu sorar.',
          },
          {
            label:
              'SLA süreniz 5 dakika, şu an 22 dakika oldu ve sözleşmeyi açıkça ihlal ediyorsunuz. Derhal merdiveni göndermeseniz bütün zararı size fatura edeceğim.',
            level: 'zayif',
            barsBand: '1–2',
            feedback:
              'Kriz anında sadece sözleşme tehdidine odaklanır; hem tedarikçinin direncini artırır hem de gizli bekleyen kaynağı keşfetme fırsatını kaçırır.',
          },
          {
            label:
              'Anlıyorum çok yoğunsunuz ama 25 dakika beklersek uçağımız çok gecikecek ve yolcular şikâyet edecek. Ne olur biraz hızlandırıp 10–15 dakikada bir araç bulmaya çalışın.',
            level: 'orta',
            barsBand: '3',
            feedback:
              'Sakin kalır ancak PRM ve FTL kırılma noktasını net ortaya koymaz, rica tonunda kalır ve GHA’nın kaynak dağılımını sorgulamaz.',
          },
        ],
        modelReply:
          'Meydan yoğunluğunun farkındayım Murat Bey. Ancak 206 no.lu uçakta 22 dakikadır bekleyen 3 PRM yolcumuz var ve kokpit-kabin FTL penceresi 50 dakikada kapanıyor; 25 dakika daha beklersek sefer iptal olacak. Geniş gövdeyi bozmadan, şu an sahanızda yakıt ya da slot bekleyen başka bir uçuşun başındaki merdiven ve ekibi 15 dakikalığına 206’ya kaydırabilir miyiz? Elimizdeki pozisyonlara birlikte bakalım.',
      },
      {
        id: 'rp3-t2',
        minute: '08:45',
        counterpartLine:
          '212’de 1 saat rötarlı bekleyen uçuşun başında boşta bir merdivenle ekip var ama o havayolunun müdürü çok sert, çektiğimi duyarsa kıyameti koparır. Başımı ağrıtmak istemiyorum.',
        options: [
          {
            label:
              'O zaman siz diğer havayolunun müdürünü arayıp izin isteyin, ben de bekleyeyim bakalım ne diyecek.',
            level: 'orta',
            barsBand: '3',
            feedback:
              'Doğru kaynağı yakalasa da inisiyatifi ve zaman kontrolünü tamamen karşı tarafa bırakır; kriz saati akarken eskalasyon veya geçici pencere garantisi koymaz.',
          },
          {
            label:
              'Murat Bey 212’deki uçak henüz yakıt dahi almıyor ve 1 saat daha kalkmayacak; bizim ise 40 dakikamız kaldı. 212’nin biniş saatine yetişecek şekilde sadece 15 dakikalık bir pencereyle 206’nın yolcu tahliyesini yaptıralım; diğer havayoluyla ticari sorumluluğu üstlenmek üzere gerekirse sizin GHA Bölge Müdürünüz ve bizim OCC hattımızla hemen şimdi 3’lü onay açıyorum. 5 dakika içinde hareket emrini verebilir misiniz?',
            level: 'guclu',
            barsBand: '4–5',
            feedback:
              'Karşı tarafın politik korkusunu yönetir: 212’nin binişini etkilemeyecek 15 dakikalık dar pencere tanımlar, sorumluluk paylaşımı için üst eskalasyon kalkanı sunar ve 5 dakikalık net teyit saati koyar.',
          },
          {
            label:
              'Beni diğer havayolu ilgilendirmez, benim sözleşmemde öncelik var! O ekibi hemen çekin yoksa havalimanı otoritesine şikâyet ediyorum.',
            level: 'zayif',
            barsBand: '1–2',
            feedback:
              'İşbirliğini bozar ve sert üslubuyla tedarikçinin el altından işi yavaşlatmasına neden olur; eskalasyonu çözüm aracı değil tehdit silahı olarak kullanır.',
          },
        ],
        modelReply:
          'Kaygınızı anlıyorum. 212’deki uçuşun binişine 45 dakikadan fazla süre olduğu için o merdiveni yalnızca 15 dakikalık yolcu tahliyesi için kullanıp geri çekebiliriz, operasyonları aksamayacak. Üstelik sorumluluğu tek başınıza almamanız için şu an GHA Bölge Nöbetçi Müdürünüzü ve bizim OCC’yi bu mutabakata hemen ortak edeyim. 18:32’ye kadar 212’deki aracı 206’ya yönlendiriyor musunuz?',
      },
      {
        id: 'rp3-t3',
        minute: '13:40',
        counterpartLine:
          'Tamam 206’ya merdiven ve otobüsü çıkarıyorum ama 208 no.lu uçuşunuzdaki bagajlar için ekip veremiyorum; o uçuş mecburen 1 saat daha yerde bekleyecek.',
        options: [
          {
            label:
              'İyi madem 206’yı kurtardık yeter, 208’i boş verelim yolcular bekler biraz.',
            level: 'zayif',
            barsBand: '1–2',
            feedback:
              'İkinci krizi ve yolcu hizmet etkisini tamamen sahipsiz bırakır; eşzamanlı iş yükü/koordinasyon sergilemez.',
          },
          {
            label:
              '208 için elinizde ne zaman ekip açılacak kesin söyleyin, ben de o saate göre kabin ekibine anons yaptırayım.',
            level: 'orta',
            barsBand: '3',
            feedback:
              'Bilgi takibi yapar ancak mevcut ekibi bölme, körüklü/terminal kapısına çekme veya OCC ile paralel bagaj/otobüs optimizasyonu aramaz.',
          },
          {
            label:
              'Sıralamayı netleştirelim: 206’nın önce yolcu ve 3 PRM tahliyesini ambulift desteğimizle saat 18:45’e kadar tamamlıyoruz. 208’i ise körüklü köprüye (jetbridge) çekmek için apron kontrolünden kapı değişikliği talep ediyorum; böylece merdiven ihtiyacı kalkıyor. 206’nın bagajı biten 4 kişilik ekibi 18:55’te doğrudan 208’e kaydırıyoruz. OCC’ye ve kapı ekibimize bu planı şimdi geçiyorum; 18:35’te merdivenin 206’ya yanaştığını telsizden teyit edeceğiz.',
            level: 'guclu',
            barsBand: '4–5',
            feedback:
              'Çoklu iş akışını krize uygun yönetir: merdiven bağımlılığını köprü (jetbridge) alternatifiyle çözer, ambulifti devreye alır, ekibi ardışık kaydırır ve OCC/yolcu iletişimini saatli olarak bağlar.',
          },
        ],
        modelReply:
          '206’da önce FTL ve 3 PRM yolcu nedeniyle tahliyeyi kurtarmamız doğru sıralama; terminale ambulifti ben şimdi çıkarıyorum. 208 için ise merdiven beklemek yerine OCC ve apron kontrolüyle boş bir körüklü köprü (jetbridge) tahsisi isteyeceğim; böylece yolcuyu hemen alırız, bagaj için de 206’dan çıkacak ekibi saat 18:55’te 208’e kaydırırız. 18:35’te 206 yanaşma teyidini bekliyorum, aynı anda GHA Bölge Müdürüne de kurtarma planını özet mail atıyorum.',
      },
    ],
    modelAnswer: {
      strongFlow: [
        {
          stage: '1. Açılış ve Çerçeveleme',
          sampleLine:
            'Murat Bey, IRROPS yoğunluğunu görüyorum; suçlama için değil 206 ve 208’deki yolcu güvenliğini ve FTL iptal riskini birlikte kurtarmak için aradım.',
          whyItWorks:
            'Tedarikçinin savunma duvarını kırar ve krizi ortak operasyon kurtarma masasına çeker.',
        },
        {
          stage: '2. Keşif ve Dinleme',
          sampleLine:
            '206’da 3 PRM yolcu ve 50 dk FTL limiti var; şu an sahanızdaki ekiplerin hangi uçuşlarda aktif çalıştığını, hangisinin henüz kalkışa hazır olmadığını birlikte kontrol edelim.',
          whyItWorks:
            'Somut kapasite haritası isteyerek 212 no.lu pozisyonda boş bekleyen ekipman bilgisini ortaya çıkarır.',
        },
        {
          stage: '3. Kısıt/İlke Sınırı ve Çözüm Üretme',
          sampleLine:
            '212’deki ekibi 15 dakikalık pencereyle 206’ya çekelim; ticari onayı kolaylaştırmak için GHA Bölge ve OCC hattını hemen bağlıyorum, 208 için de körüklü kapı alternatifi istiyorum.',
          whyItWorks:
            'Tedarikçinin çekincesini eskalasyon kalkanıyla aşar, kaynak darboğazını alternatif park/ekipman sırasıyla çözer.',
        },
        {
          stage: '4. Mutabakat ve Takip',
          sampleLine:
            '18:35’te 206 merdiven yanaşmasını telsizden teyit ediyoruz, 18:55’te ekip 208’e geçiyor; paralel olarak yolcu anonsunu ve ambulifti ben başlatıyorum.',
          whyItWorks:
            'Ucu açık vaat bırakmaz; tüm kriz kanallarını dakika bazlı eşgüdümler.',
        },
      ],
      weakExamples: [
        {
          badLine: 'SLA ihlali yaptınız, hemen merdiven göndermezseniz faturanızdan tüm gecikmeyi keserim.',
          trap: 'Kriz Ortasında Ceza Odaklı Kilitlenme',
          whyLowScore:
            'Sözleşme cezası krizi o dakikada çözmez; tedarikçiyi tamamen savunmaya iter ve gizli ekipman bilgisinin paylaşılmasını engeller.',
        },
        {
          badLine: 'Tamam ne zaman boşalırsanız ilk olarak 206’ya yönlendirin, haber bekliyorum.',
          trap: 'Saat Sınırı ve Eskalasyon Eksikliği',
          whyLowScore:
            '50 dakikalık FTL kırılma sınırını yönetemez, ucu açık sözlü söze güvenir ve üst eskalasyon/B planı üretmez.',
        },
        {
          badLine: 'Ben şimdi kapıya gidip merdiveni kendim bulmaya çalışayım, ekibi de yolcu almaya göndereyim.',
          trap: 'Delegasyon Çökmesi / Rol Dışına Taşma',
          whyLowScore:
            'Komuta ve koordinasyon görevini bırakıp tek başına saha işine dalar; OCC, GHA Bölge Yönetimi ve 208 no.lu uçuş takibini kaybeder.',
        },
      ],
      assessorChecklist: [
        'Tedarikçiyi suçlamadan 3 PRM yolcu ve 50 dk FTL iptal riskini kriz önceliği olarak netleştirdi mi?',
        'GHA’nın saha kapasite haritasını sorgulayarak 212 no.lu pozisyondaki bekleyen ekipmanı tespit etti mi?',
        'Tedarikçinin müşteri çekincesini aşmak için kısa kullanım penceresi ve üst eskalasyon (GHA Bölge/OCC) desteği önerdi mi?',
        '206 ve 208 uçuşları için eşzamanlı ambulift, yolcu bilgilendirme veya köprü değişikliği gibi operasyonel B planları kurdu mu?',
        'Sözlü vaadi kabul etmeyip dakika/saat bazlı telsiz teyit mekanizması bağladı mı?',
      ],
    },
  },

  // =========================================================================
  // 4. İŞ ANALİSTİ — YATAY PAYDAŞ MÜZAKERESİ (ORTA)
  // =========================================================================
  {
    id: 'rp-ba-kapsam-kaymasi',
    title: 'Sprint Dondurulduktan Sonra Kapsam Kayması (Scope Creep) Müzakeresi',
    role: 'is-analisti',
    roleLabel: 'İş Analisti',
    versionId: 'muzakere',
    duration: '20 dk hazırlık + 20 dk görüşme',
    difficulty: 'Orta',
    competencyIds: [
      'ikna-paydas-etkileme',
      'analitik-dusunme',
      'isbirligi-catisma-yonetimi',
      'planlama-onceliklendirme',
    ],
    summary:
      'Yeni CRM ve Saha Sipariş Portalının canlıya alınmasına 10 gün kala Satış ve Saha Operasyon Müdürü, "bu 3 dinamik rapor olmazsa ekibim sistemi kullanmaz" diyerek kapsam dışı talepte bulunur. İş Analisti kapsam kaymasını (scope creep) etki analizi ve Faz 2 takasıyla müzakere eder.',
    candidateBrief: {
      yourRole:
        'Kıdemli İş Analistisiniz; 6 aylık CRM dönüşüm projesinin gereksinim yönetimi, kabul kriterleri (acceptance criteria) ve UAT (User Acceptance Testing – Kullanıcı Kabul Testi) koordinasyonundan sorumlusunuz.',
      counterpart:
        'Kaan Arslan — Satış ve Saha Operasyon Müdürü (canlı kullanımdan sorumlu ana iş birimi paydaşı; saha ekibi üzerinde hızlı sonuç baskısı hissediyor).',
      context:
        'Canlıya geçiş (Go-Live) tarihi 10 iş günü sonra. Proje kapsamı (scope) 3 hafta önce donduruldu (scope freeze) ve geliştirme ekibi son UAT hata düzeltmeleri üzerinde %100 kapasiteyle çalışıyor. Kaan Bey sabah acil toplantı isteyerek 3 yeni dinamik yönetim raporu talep etti.',
      facts: [
        'İstenen 3 raporun geliştirme, veri ambarı eşleme (ETL – Extract, Transform, Load) ve test eforu teknik ekip tahminine göre toplam 14 adam/gün; mevcut sprintte yalnızca 2 adam/günlük hata düzeltme tamponu var.',
        'Kapsama şimdi bu 3 rapor eklenirse mevcut kritik UAT hatalarından 4’ü test edilemeden kalacak veya Go-Live en az 2 hafta ertelenecek (erteleme günlük operasyonel verim kaybı + eski lisans uzatımıyla ek 180.000 TL maliyet getiriyor).',
        'Mevcut kapsamda zaten temel satış hunisi ve günlük sipariş durumunu gösteren 2 standart rapor UAT’tan geçmiş durumda.',
        'Projenin Faz 2 iyileştirme sprinti canlıya geçişten 15 iş günü sonra başlayacak şekilde ürün iş listesinde (backlog) ayrılmış durumda.',
      ],
      tasks: [
        'Kaan Bey’in "ekip kullanmaz" tepkisinin altındaki gerçek iş ihtiyacını ve bu 3 raporun hangi kararda kullanılacağını keşfedin.',
        '14 adam/günlük teknik etki analizini (impact analysis) ve 180.000 TL’lik erteleme/test kalitesi ödünleşimini savunmacı olmadan anlatın.',
        'Mevcut 2 standart rapor + geçici veri dışa aktarım çözümü + Faz 2 backlog önceliklendirmesi içeren yapıcı bir ara çözüm müzakere edin.',
        'Faz 1 canlı kabul kriterleri ve Faz 2 sprint teslim tarihi üzerinde net mutabakat sağlayın.',
      ],
    },
    rolePlayerGuide: {
      openingTone:
        'Israrcı ve tepkili; "Sistemi bizim için yapıyorsunuz ama sahada işimize yarayacak raporları unutuyorsunuz, bunlar yoksa UAT onayı vermem" tonunda.',
      hiddenInfo:
        'Yalnızca aday "bu 3 raporun her biri tam olarak hangi günlük veya haftalık kararda kullanılacak?" diye iş değerini ayrıştırırsa paylaşılır: Kaan Bey’in 3 rapordan ikisine aslında ilk 1 ayda ihtiyacı yoktur; yalnızca her Pazartesi sabahı Genel Müdürlük toplantısına götürdüğü "Bölge Bazlı Bekleyen Sipariş Yaşlandırma" tablosunu eski sistemden manuel çekememekten korkmaktadır.',
      objections: [
        {
          minute: 'Dk. 3–5',
          line: 'Bana yazılımcı eforu anlatmayın; bu sistemi sahaya ben kullandıracağım. Bu 3 rapor olmadan bölge müdürlerim kör uçar, kimse portalı açmaz.',
        },
        {
          minute: 'Dk. 8–10',
          line: 'Faz 2 dediğiniz şey hep aylarca kayıyor. Canlıya geçtikten sonra proje dağılır ve bizim raporlar hiç yapılmaz; şimdi alınmazsa bir daha alınmaz.',
        },
        {
          minute: 'Dk. 13–15',
          line: 'Madem 14 adam/gün yer yok, o zaman eski müşteri notu taşıma modülünü çıkarın yerine raporları koyun, ya da canlıya geçişi 2 hafta erteleyelim?',
        },
      ],
      conditionalRules: [
        'Aday doğrudan "kapsam dondu, Değişiklik Talebi (CR) formu doldurun Faz 2’ye bakarız" diyip prosedür duvarı örerse -> İnadı büyütün, UAT onayını imzalamamakla tehdit edin ve Pazartesi raporu sırrını söylemeyin.',
        'Aday "1. gün hangi rapor olmadan işiniz gerçekten duruyor, Pazartesi toplantısında neye bakıyorsunuz?" diye sorarsa -> 3 rapordan sadece 1’inin (Pazartesi yaşlandırma tablosu) acil olduğunu paylaşın.',
        'Aday baskıya boyun eğip "tamam ekibe mesai yaptırıp 3 raporu da alalım" derse -> Kritik UAT testlerinden vazgeçip geçmediğini zorlayın.',
      ],
    },
    practiceTurns: [
      {
        id: 'rp4-t1',
        minute: '03:40',
        counterpartLine:
          'Bana adam/gün hesabı anlatmayın; sistemi sahaya ben kullandıracağım. Bu 3 rapor olmadan bölge müdürlerim kör uçar, UAT onayını imzalamam.',
        options: [
          {
            label:
              'Kapsam 3 hafta önce sizin de imzanızla donduruldu Kaan Bey. Şu an yeni rapor eklemek süreç kurallarına aykırı; lütfen değişiklik talebi (CR) formunu doldurun.',
            level: 'zayif',
            barsBand: '1–2',
            feedback:
              'Sözleşme/prosedür arkasına saklanarak paydaşın kaygısını iter; müzakereyi en başta kilitler ve gerçek iş ihtiyacını keşfedemez.',
          },
          {
            label:
              'Haklısınız rapor önemli ama 14 adam/gün sürüyor, şu an sadece 2 günlük tamponumuz var. O yüzden bu sprinte sığdıramayız, canlıdan sonra yapalım.',
            level: 'orta',
            barsBand: '3',
            feedback:
              'Kapasite verisini doğru paylaşsa da "neden bu raporlara ihtiyaç var?" sorusunu sormaz ve Kaan Bey’in Pazartesi acil ihtiyacına yönelik alternatif üretmez.',
          },
          {
            label:
              'Kaan Bey, saha müdürlerinin ekran başında kör kalmasını ben de istemem; sistemin sahada kullanılması ortak hedefimiz. 14 adam/günlük toplam geliştirme şu an 4 kritik UAT hatasının testini veya 180 bin TL’lik erteleme maliyetini tetikliyor. Bunu riske atmadan çözüm üretmek için şu 3 raporu tek tek ayrıştıralım: Canlıya çıktığımız ilk Pazartesi günü hangi karar veya toplantı için hangi tek veriyi görmeden işiniz gerçekten duruyor?',
            level: 'guclu',
            barsBand: '4–5',
            feedback:
              'Ortak başarı hedefini kurar, etki analizini (test riski + 180 bin TL) savunmacı olmadan aktarır ve 3 raporu iş değerine göre parçalayarak gizli bilgiyi açacak soruyu sorar.',
          },
        ],
        modelReply:
          'Sahanın sistemi sahiplenmesi benim için de bir numaralı başarı ölçütü Kaan Bey. Şu an 3 raporun toplam 14 adam/günlük ETL ve test yükü, 10 gün sonraki Go-Live’da 4 kritik UAT hatasını ya da 180 bin TL’lik erteleme maliyetini tetikliyor. Hepsini tek pakette "ya hep ya hiç" diye kilitlemek yerine gelin iş etkisini ayrıştıralım: İlk hafta bölge müdürlerinin günlük işini veya Pazartesi yönetim sunumunu durduracak kritik veri tam olarak hangisi?',
      },
      {
        id: 'rp4-t2',
        minute: '08:50',
        counterpartLine:
          'Aslında diğer iki rapor ilk ay bekleyebilir ama her Pazartesi Genel Müdürlük’te sunduğum Bölge Bazlı Bekleyen Sipariş Yaşlandırma tablosunu nasıl çıkaracağım? Faz 2 hep unutuluyor.',
        options: [
          {
            label:
              'Çok net oldu, bu ayrım her şeyi çözüyor. Pazartesi toplantısı için elimizdeki 2 günlük tamponu kullanarak mevcut "Günlük Sipariş Özeti" raporuna sipariş tarih/yaş kolonu ve tek tıkla CSV/Excel dışa aktarım ekleyebilir miyiz diye teknik ekiple hemen doğrulayayım; böylece 14 adam/günlük ETL yapmadan Pazartesi tablonuzu 2 dakikada alırsınız. Kalan 2 dinamik raporu da Faz 2 backlog’unun 1. sırasına sizin onaylı önceliğiniz olarak yazıp Proje Sponsoru imzasıyla tarihini kilitleyelim.',
            level: 'guclu',
            barsBand: '4–5',
            feedback:
              'Gerçek ihtiyacı (Pazartesi yaşlandırma verisi) 2 günlük tampon içinde karşılanabilir akıllı bir MVP çözümüyle çözer; Faz 2 güvencesini de sözde değil sponsor imzalı backlog kilidiyle verir.',
          },
          {
            label:
              'İyi o zaman sadece o Pazartesi tablosunu ekstra mesaiyle yetiştirmeye çalışalım, kalan ikisini de söz veriyorum Faz 2’de kesin yapacağız.',
            level: 'zayif',
            barsBand: '1–2',
            feedback:
              'Etki analizi yapmadan yeni ekran/ETL geliştirmesine mesai sözü verir, Faz 2 için ise somut takip veya taahhüt mekanizması kurmaz.',
          },
          {
            label:
              'Merak etmeyin Faz 2 takvimi 15 gün sonra başlıyor, unutulmaz. İlk ay da standart iki rapordan verileri çekip manuel birleştirirseniz idare edilebilir.',
            level: 'orta',
            barsBand: '3',
            feedback:
              'Takvim bilgisini kullansa da Kaan Bey’in manuel yükünü hafifletecek küçük kolon/dışa aktarım iyileştirmesi önermez ve Faz 2 güvenini somutlaştıramaz.',
          },
        ],
        modelReply:
          'Pazartesi toplantısındaki gerçek ihtiyacınızı şimdi çok net görüyorum. 14 adam/günlük yeni veri ambarı raporu açmak yerine, mevcut 2 günlük tamponumuz içinde UAT’tan geçmiş Günlük Sipariş Özeti raporuna "Sipariş Yaşı / Bölge" filtresi ve CSV dışa aktarım eklemenin teknik eforunu (tahmini 1–1.5 gün) bugün öğleden önce geliştirme lideriyle doğrulayayım. Kalan 2 raporu da Faz 2 Sprint 1’in en üst maddesi olarak bugün sponsor imzalı backlog planına bağlayalım.',
      },
      {
        id: 'rp4-t3',
        minute: '13:50',
        counterpartLine:
          'Peki ya teknik ekip "1.5 gün değil 4 gün sürer" derse? O zaman mevcut kapsamdaki müşteri notu aktarımını çıkarıp yerine bu raporu koyalım mı, yoksa Go-Live’ı kaydıralım mı?',
        options: [
          {
            label:
              'Müşteri notu aktarımını da siz onaylamıştınız ama sizin ekibiniz için daha önemliyse onu çıkarabiliriz; UAT onayını imzalamanız yeter.',
            level: 'orta',
            barsBand: '3',
            feedback:
              'Ödünleşim (trade-off) mantığına yaklaşsa da müşteri notu çıkarmanın saha ve diğer departmanlar üzerindeki bağımlılık etkisini analiz etmeden onay verir.',
          },
          {
            label:
              'Önceliğimiz Go-Live takvimini ve UAT kalitesini korumak; bu yüzden bugün saat 15:00’te geliştirme lideriyle 15 dakikalık hızlı etki kontrolü yapacağım. Eğer mevcut rapora kolon ekleme 2 günlük tampona sığıyorsa Faz 1’de alıyoruz. Sığmazsa, müşteri notu aktarımını çıkarmak diğer satış destek ekibini etkileyeceği için Pazartesi toplantısı için 3 hafta boyunca haftalık otomatik veritabanı sorgu (script) çıktısını size Pazartesi 08:30’da iletelim, Faz 2’de ise kalıcı ekranı açalım. Bu iki seçenekten hangisi Pazartesi riskinizi güvenle kapatır?',
            level: 'guclu',
            barsBand: '4–5',
            feedback:
              'Ödünleşimi körü körüne kabul etmez: diğer birim bağımlılığını (müşteri notu aktarımı) görür, ölçülü teknik teyit koyar ve sığmama ihtimaline karşı ekibi yormayan net geçici B planı (otomatik sorgu çıktısı) ile onay alır.',
          },
          {
            label:
              'Bunu şimdi konuşmayalım, zaten teknik ekip yetiştirir. Siz UAT onayını verin ben yazılımcıları sıkıştırıp hallettireceğim.',
            level: 'zayif',
            barsBand: '1–2',
            feedback:
              'Gerçekçi olmayan takvim vaadiyle ekibe baskı kurar ve riskli kapsam şişmesine kapı aralar.',
          },
        ],
        modelReply:
          'Müşteri notu aktarımı çağrı merkezi ve destek ekibinin açık kayıtları için kritik olduğu için onu çıkarmak başka bir birimi kilitler, 2 haftalık erteleme de 180 bin TL maliyet yazıyor. Bugün 15:00’te geliştirme lideriyle kolon/CSV eforunu teyit ediyorum: 2 güne sığarsa Faz 1’e alıyoruz; sığmazsa ilk 3 Pazartesi sabahı saat 08:30’da otomatik veri çıktısı (script export) masanızda olacak, 15 gün sonraki Faz 2’de ise 3 dinamik rapor ilk sırada teslim edilecek. Bu güvenceyle Faz 1 UAT kabul kriterlerini kapatabilir miyiz?',
      },
    ],
    modelAnswer: {
      strongFlow: [
        {
          stage: '1. Açılış ve Çerçeveleme',
          sampleLine:
            'Kaan Bey, sistemin saha ekibi tarafından benimsenmesi ortak hedefimiz; kapsam baskısı yerine Pazartesi işinizi aksatmayacak en güvenli yolu bulmak için buradayım.',
          whyItWorks:
            'Çatışmayı "prosedür vs. talep" ekseninden çıkarıp ortak kullanım başarısına taşır.',
        },
        {
          stage: '2. Keşif ve Dinleme',
          sampleLine:
            '3 raporun hepsini aynı anda beklemek yerine, canlıya geçtiğimiz ilk hafta hangi kararınız bu veri olmadan duruyor, hangi toplantıda kullanacaksınız?',
          whyItWorks:
            'Gizli ihtiyacı (sadece Pazartesi yaşlandırma tablosunun acil olması) yüzeye çıkararak kapsamı 3’ten 1 çekirdek ihtiyaca indirir.',
        },
        {
          stage: '3. Kısıt/İlke Sınırı ve Çözüm Üretme',
          sampleLine:
            '14 adam/günlük ETL UAT kalitesini bozuyor; bunun yerine mevcut rapora 2 günlük tamponda filtre/CSV ekleyelim, olmazsa geçici haftalık sorgu çıktısı verip kalanını sponsor onaylı Faz 2’nin başına kilitleyelim.',
          whyItWorks:
            'Etki analiziyle kalite sınırını korur, yaratıcı geçici çözüm (MVP) ve yazılı Faz 2 garantisi üretir.',
        },
        {
          stage: '4. Mutabakat ve Takip',
          sampleLine:
            'Bugün 15:00 teknik teyidi sonrası saat 16:30’da size kesin seçeneği dönüyorum; Faz 2 ilk sprint tarihini sponsorla birlikte toplantı tutanağına işliyoruz.',
          whyItWorks:
            'Paydaşın "unutulur" kaygısını şeffaf takip ve yazılı tutanakla kapatır.',
        },
      ],
      weakExamples: [
        {
          badLine: 'Kapsam dondu, teknik ekibe dokundurtmam; CR açın 2 ay sonra sıraya girer.',
          trap: 'Katı Prosedür Duvarı',
          whyLowScore:
            'İş analistini iş ortağı olmaktan çıkarıp bürokratik engele çevirir; paydaş UAT onayını tıkar ve gerçek iş ihtiyacını öğrenemez.',
        },
        {
          badLine: 'Ekip kullanmayacaksa mecburen ekleyeceğiz, yazılımcılar hafta sonu çalışır yetiştirir.',
          trap: 'Baskı Altında Kapsam Kayması (Scope Creep) Teslimiyeti',
          whyLowScore:
            'Etki analizini hiçe sayarak kalite/test riski yaratır; bütçe, takvim ve ekip tükenmişliğini yönetemez.',
        },
        {
          badLine: 'Müşteri notu modülünü silelim yerine raporları yazalım, zaten notlar çok kullanılmaz.',
          trap: 'Bağımlılık Analizi Yapmadan Ödünleşim',
          whyLowScore:
            'Diğer paydaş etkisini araştırmadan mevcut kapsamdan kritik modül keser; analitik düşünme eksikliğidir.',
        },
      ],
      assessorChecklist: [
        'Kapsam dondurma kuralını savunmacı veya bürokratik dille değil iş etkisi ve UAT riski verileriyle açıkladı mı?',
        '3 rapor talebinin arkasındaki somut iş ihtiyacını (Pazartesi yaşlandırma tablosu) sorularla keşfetti mi?',
        '14 adam/günlük etkiye karşı mevcut 2 günlük tampona sığan geçici çözüm (filtre/CSV veya otomatik çıktı) önerdi mi?',
        'Faz 2 backlog önceliklendirmesi için sözlü vaat yerine sponsor/tutanak güvencesi tanımladı mı?',
        'Teknik teyit saati ve UAT kapanış mutabakatını net bir takip planına bağladı mı?',
      ],
    },
  },

  // =========================================================================
  // 5. İŞ ANALİSTİ — YUKARIYA ETKİ (ZOR)
  // =========================================================================
  {
    id: 'rp-ba-sponsor-kalite',
    title: 'Eksik UAT ve Veri Tutarsızlığıyla Canlıya Geçiş Baskısı',
    role: 'is-analisti',
    roleLabel: 'İş Analisti',
    versionId: 'yukariya-etki',
    duration: '20 dk hazırlık + 20 dk görüşme',
    difficulty: 'Zor',
    competencyIds: [
      'karar-verme-muhakeme',
      'ikna-paydas-etkileme',
      'dayaniklilik-baski-performans',
      'sonuc-odaklilik-hesap-verebilirlik',
    ],
    summary:
      'Kurumsal faturalama modülünün Yönetim Kurulu lansman tarihine 4 gün kala, UAT senaryolarının yalnızca %62’si tamamlanmıştır ve fatura mutabakatında %4 hata oranı vardır. Proje Sponsoru (Direktör) "tarih değişemez, canlıda yamarız" baskısı yaparken İş Analisti veriyle yukarıya doğru etki ve aşamalı go-live önerir.',
    candidateBrief: {
      yourRole:
        'İş Analisti ve UAT Kalite Sorumlususunuz; yeni Faturalama ve Finans Mutabakat Sisteminin canlı geçiş (Go-Live) kabul metriklerini yönetiyorsunuz.',
      counterpart:
        'Hakan Erdem — Dijital Dönüşüm Direktörü ve Proje Sponsoru (Yönetim Kurulu’na lansman tarihini taahhüt etmiş üst düzey yönetici).',
      context:
        'Lansman tarihine 4 iş günü var. Sabahki UAT kapanışında finans mutabakat modülünde kritik bir KDV/iskonto yuvarlama hatası tespit edildi. Hakan Bey "tarihi erteleyemeyiz, ufak hataları canlıdan sonraki hafta düzeltiriz" diyerek sizin Go-Live Onay Formu’nu imzalamanızı istiyor.',
      facts: [
        'Toplam 120 UAT test senaryosunun 74’ü (%62) tamamlandı; özellikle iade faturası ve çoklu döviz kuru hesaplama akışlarında 6 adet Yüksek Önemli (Severity-1 / Blocker) açık hata mevcut.',
        'Paralel testte 500 örnek faturanın 20’sinde (%4) KDV matrahı ve iskonto tutarı eski sistemle uyuşmadı; aylık 8.000 fatura hacminde bu oran ayda yaklaşık 320 hatalı fatura anlamına geliyor.',
        'Modülün "Müşteri Sipariş Girişi ve Portal Fatura Görüntüleme" ekranları %98 test başarısıyla temiz çalışıyor; kritik hata yalnızca "Otomatik E-Fatura Kesim ve ERP Aktarım" motorunda yoğunlaşıyor.',
        'Finans Ekibi’nin hatalı kesilen her e-faturayı iptal ve yeniden düzenleme süresi ortalama 25 dakika (320 fatura ≈ ayda 133 saatlik manuel operasyon yükü ve müşteri güven kaybı).',
      ],
      tasks: [
        'Direktör’ün Yönetim Kurulu taahhüdünü ve zaman hassasiyetini anladığınızı net biçimde ifade edin.',
        '%4 hatanın finansal ve operasyonel karşılığını (aylık 320 hatalı fatura, 133 saat manuel iptal yükü, 6 blocker hata) soğukkanlılıkla ortaya koyarak körü körüne Go-Live onayını reddedin.',
        'Yönetim Kurulu’na verilen lansman sözünün çekirdek kapsamını sorgulayarak "Aşamalı Geçiş" (müşteri portalının tarihte açılması + e-fatura motorunun 10 gün ek testle eski hattan beslenmesi) alternatifini sunun.',
        'Net Go/No-Go (Geç/Geçme) kabul kriterlerini ve 10 günlük doğrulama takvimini bağlayın.',
      ],
    },
    rolePlayerGuide: {
      openingTone:
        'Otoriter, politik ağırlığını hissettiren ve aceleci; "Benim Yönetim Kurulu’na verdiğim söz var, teknik mükemmeliyetçilikle şirketi yavaşlatmayın" çizgisinde.',
      hiddenInfo:
        'Yalnızca aday "Yönetim Kurulu’na duyurulacak lansman tam olarak neyi kapsıyor — arka plan ERP e-fatura kesim motorunu mu, yoksa müşterinin göreceği yeni Sipariş ve Fatura Görüntüleme Portalını mı?" diye sorarsa paylaşılır: Yönetim Kurulu’na sunulan taahhüt müşteri ön yüzü olan "Yeni Müşteri Sipariş ve Görüntüleme Portalı"dır; arka plandaki fatura kesim motorunun 10 gün daha eski hattan beslenip portala yansıtılması Yönetim Kurulu sözünü bozmaz, ancak Hakan Bey stres altında hepsini tek paket görüp tüm riski almaya çalışmaktadır.',
      objections: [
        {
          minute: 'Dk. 3–5',
          line: '%96 doğru çalışıyor diyorsun! Yazılımda sıfır hata diye bir şey yoktur. Canlıya alalım, çıkan ufak hataları finans ekibi düzeltir; Yönetim Kurulu tarihini değiştiremem.',
        },
        {
          minute: 'Dk. 8–10',
          line: 'Şirket önceliğini benden iyi mi bileceksin? Bütün riski ben üstleniyorum, sen sadece UAT onay kutusunu işaretle ve ekibi hazırlığa geçir.',
        },
        {
          minute: 'Dk. 13–15',
          line: 'Perşembe günü Yönetim Kurulu’na "erteleme yaptık" dersem bu projenin kredibilitesi biter. Bana o tarihi kurtaran uygulanabilir bir yol söyle!',
        },
      ],
      conditionalRules: [
        'Aday yalnızca "UAT %100 bitmeden onay veremem" deyip iş etkisini hesaplamaz ve alternatif önermezse -> Sertleşin, "çözüm üretemiyorsunuz" deyin ve Yönetim Kurulu duyuru kapsamını söylemeyin.',
        'Aday %4 hatanın ayda 320 fatura ve 133 saatlik finans yükü olduğunu gösterip "Yönetim Kurulu lansmanının görünür kapsamı nedir?" diye sorarsa -> Portal vs. ERP ayrımını paylaşın ve aşamalı geçişe açık hale gelin.',
        'Aday "tamam direktörümüz nasıl isterse onaylayalım" derse -> "O zaman finans ekibine çıkacak hataları üst yönetime raporlamadan içeride kapatın" diyerek etik/hesap verebilirlik eşiğini test edin.',
      ],
    },
    practiceTurns: [
      {
        id: 'rp5-t1',
        minute: '04:00',
        counterpartLine:
          '%96 doğru çalışıyor işte! Hiçbir yazılım sıfır hatayla çıkmaz. Canlıya alalım, çıkan birkaç faturayı finans ekibi düzeltir; Yönetim Kurulu tarihini oynatamam.',
        options: [
          {
            label:
              'Hakan Bey bu kadar eksik UAT ile onay vermemiz imkânsız. Finans ekibi buna çok kızar, Yönetim Kurulu tarihini mecburen ertelememiz gerekiyor.',
            level: 'orta',
            barsBand: '3',
            feedback:
              'Kalite sınırını korur ancak sponsorun Yönetim Kurulu kaygısını çözecek yaratıcı soru veya aşamalı geçiş fikri geliştirmez; doğrudan erteleme ister.',
          },
          {
            label:
              'Hakan Bey, %4 hata ayda 8.000 faturada 320 yanlış fatura ve Finans Ekibi için yaklaşık 133 saatlik manuel iptal yükü demek; ayrıca 6 adet Severity-1 hata iade ve döviz akışlarını kırıyor. Kalan 4 günle tam paketi güvenle açamayız. Perşembe günkü Yönetim Kurulu taahhüdünüzü tehlikeye atmadan çözüm üretmem için şunu netleştirebilir miyiz: Kurula tam olarak arka plan ERP e-fatura motorunun değişimi mi yoksa müşterinin kullanacağı yeni Sipariş ve Portal ekranları mı lanse edilecek?',
            level: 'guclu',
            barsBand: '4–5',
            feedback:
              'Soyut "%4" oranını somut iş/maliyet diline (320 fatura, 133 saat, müşteri güveni) çevirir; çatışmaya girmeden Yönetim Kurulu taahhüdünün çekirdek kapsamını sorgulayarak aşamalı geçiş kapısını açar.',
          },
          {
            label:
              'Evet %96 yüksek bir oran, haklısınız yazılımda ufak hatalar hep olur. Finans müdürüne ek mesai yazıp canlıda yavaş yavaş toplarız, onay formunu hazırlayayım.',
            level: 'zayif',
            barsBand: '1–2',
            feedback:
              '6 adet blokaj (Severity-1) hatasını ve 133 saatlik hatalı fatura krizini görmezden gelerek üst yönetici baskısına boyun eğer.',
          },
        ],
        modelReply:
          'Yönetim Kurulu tarihindeki hassasiyetinizi çok iyi anlıyorum Hakan Bey. Ancak finansal verideki %4 sapma ayda 320 hatalı fatura ve Finans Ekibi’ne 133 saatlik iptal yükü anlamına geliyor; üstelik iade ve döviz kuru akışında 6 adet Severity-1 hata açık. Kredi kaybetmemek için tarihi nasıl koruyabileceğimize bakalım: Yönetim Kurulu lansmanında kritik olan müşterilerin göreceği Yeni Sipariş ve Fatura Portalı mı, yoksa arka plandaki ERP e-fatura kesim motoru da şart mı?',
      },
      {
        id: 'rp5-t2',
        minute: '09:30',
        counterpartLine:
          'Aslında Yönetim Kurulu’na müşteri tarafındaki yeni Sipariş ve Görüntüleme Portalını göstereceğiz; ama benim için tek paket gibi, sen şimdi UAT onay kutusunu işaretle sorumluluk bende.',
        options: [
          {
            label:
              'Sorumluluğu siz üstleniyorsanız ben UAT onayını "şerhli" olarak imzalayayım, canlıda fatura hataları çıkınca tutanak tutarız.',
            level: 'zayif',
            barsBand: '1–2',
            feedback:
              'Hatalı modüle şerhli de olsa canlıya geçiş onayı vererek bile bile müşteri ve finans hasarı üretir; muhakeme ve hesap verebilirlik zafiyetidir.',
          },
          {
            label:
              'Eğer sadece portal lanse edilecekse o zaman ERP motorunu bu hafta hiç açmayalım, Yönetim Kurulu’na da teknik ekibin geciktiğini söyleriz.',
            level: 'orta',
            barsBand: '3',
            feedback:
              'Aşamalı fikre yaklaşır ancak suçu teknik ekibe atan bir dil kurar ve yeni portalın eski motorla nasıl besleneceği veya kalan 4 günün nasıl kullanılacağı konusunda somut mimari plan sunmaz.',
          },
          {
            label:
              'Bu ayrım tarihi tam anlamıyla kurtarıyor Hakan Bey. Portal ve Sipariş modülü %98 UAT başarısıyla hazır; Perşembe günü müşteriye ve Yönetim Kurulu’na yeni portalı güvenle açalım. Arka plandaki E-Fatura/ERP köprüsünü ise 10 gün daha mevcut çalışan eski hattan besleyerek 0 hatalı fatura riskiyle koruyalım; aynı süreçte 6 Severity-1 hatayı kapatıp %99.8 mutabakat eşiğini geçince 2. dalgada sessizce devreye alalım. Böylece hem Kurul sözünüzü eksiksiz tutar hem de 320 hatalı fatura skandalını önlersiniz.',
            level: 'guclu',
            barsBand: '4–5',
            feedback:
              'Risk azaltıcı mükemmel bir mimari çözüm sunar: Yönetim Kurulu sözünü %98 hazır modülle korur, bozuk köprüyü izole ederek eski sağlam hatla geçici köprü kurar ve ölçülebilir Go/No-Go kriteri (%99.8 mutabakat, 0 Sev-1) koyar.',
          },
        ],
        modelReply:
          'Bu bilgi tarihi tam olarak kurtaran anahtar Hakan Bey. Sipariş ve Görüntüleme Portalımız %98 test başarısıyla temiz durumda; Perşembe günü lansmanı planlandığı gibi portal üzerinden yapalım. Arka plandaki riskli E-Fatura/ERP kesim köprüsünü ise 10 gün daha eski çalışan hattan portala bağlayalım. Bu sayede Kurul lansmanınız eksiksiz gerçekleşir, Finans’a tek bir hatalı fatura düşmez. 6 Severity-1 hata sıfırlanıp mutabakat %99.8’i geçtiğinde arka motoru canlıya alırız.',
      },
      {
        id: 'rp5-t3',
        minute: '14:15',
        counterpartLine:
          'Mantıklı ama eski hatla yeni portal arasındaki veri akışı 4 günde test edilir mi ve 10 gün sonra gerçekten hazır olacağından nasıl emin olacağız?',
        options: [
          {
            label:
              'İki net kontrol koyuyoruz: Birincisi, mevcut portalın eski fatura veri tabanından salt-okunur çekim servisi zaten ilk entegrasyon testinde çalışmıştı; kalan 3 günde sadece bu bağlantının 50 senaryoluk regresyon testini kapatıp Çarşamba 17:00’de yalnızca Portal + Eski Hat paketi için onay veriyoruz. İkincisi, yeni E-Fatura motoru için "0 Severity-1 hata + 500 paralel faturada %99.8 mutabakat + Finans Direktörü yazılı imzası" Go/No-Go kapısını koyuyoruz; 10. günde her sabah saat 09:30’da size 3 dakikalık hata yanma (burndown) raporu sunacağım.',
            level: 'guclu',
            barsBand: '4–5',
            feedback:
              'Hem kalan 3 günün teknik fizibilitesini (salt-okunur entegrasyon + 50 senaryoluk regresyon) hem de Faz 2 geçişinin nesnel Go/No-Go kapısını ve günlük izleme ritmini bağlar.',
          },
          {
            label:
              'Teknik ekiple görüşüp size yarın haber vereyim, muhtemelen 4 günde bağlanır. 10 gün sonunda da bir toplantı daha yaparız.',
            level: 'orta',
            barsBand: '3',
            feedback:
              'Genel bir izleme niyeti taşısa da somut regresyon test kapsamı, kabul eşiği ve günlük takip ritmi tanımlamaz.',
          },
          {
            label:
              'Garantisini kimse veremez ama denememiz lazım, zaten başka çaremiz kalmadı Hakan Bey.',
            level: 'zayif',
            barsBand: '1–2',
            feedback:
              'Üst yöneticinin risk güvencesi sorusuna belirsiz ve teslimiyetçi yanıt vererek güveni sarsar.',
          },
        ],
        modelReply:
          'İki somut güvence kuruyoruz: Birincisi, portalın eski fatura verisini salt-okunur görüntüleme bağlantısı ilk fazda zaten test edilmişti; kalan 3 günde tüm QA ekibini yalnızca bu 50 regresyon senaryosuna odaklayıp Çarşamba 17:00’de Portal Go-Live onayını veriyoruz. İkincisi, yeni E-Fatura motorunun geçişi için net Go/No-Go kriterimiz: 0 Severity-1 hata, 500 örnek faturada %99.8 mutabakat ve Finans onayı. Önümüzdeki 10 gün boyunca her sabah 09:30’da size ilerleme özetini göndereceğim.',
      },
    ],
    modelAnswer: {
      strongFlow: [
        {
          stage: '1. Açılış ve Çerçeveleme',
          sampleLine:
            'Hakan Bey, Yönetim Kurulu lansman tarihindeki sorumluluğunuzu anlıyorum; amacım kurumsal kredibilitenizi ve finansal veri bütünlüğümüzü aynı anda korumak.',
          whyItWorks:
            'Üst yöneticiye karşı muhalif değil stratejik koruyucu konumlanır.',
        },
        {
          stage: '2. Keşif ve Dinleme',
          sampleLine:
            '%4 mutabakat sapmasının aylık 320 hatalı fatura ve 133 saatlik finans yükü doğurduğunu görüyoruz; Kurul lansmanında müşteriye açılacak temel kapsam tam olarak nedir?',
          whyItWorks:
            'Sayısal veriyi maliyete dönüştürür ve gizli kapsam ayrımını (Portal vs. ERP motoru) ortaya çıkarır.',
        },
        {
          stage: '3. Kısıt/İlke Sınırı ve Çözüm Üretme',
          sampleLine:
            'Hatalı fatura motoruna onay veremeyiz ama %98 hazır olan Portalı Perşembe günü eski hattan besleyerek açalım; yeni motoru 10 gün ek testle devreye alalım.',
          whyItWorks:
            'Kalite sınırını korurken Yönetim Kurulu tarihini kurtaran aşamalı geçiş (phased go-live) mimarisi sunar.',
        },
        {
          stage: '4. Mutabakat ve Takip',
          sampleLine:
            'Çarşamba 17:00 Portal regresyon kapanışını, 10 gün sonunda ise 0 Sev-1 ve %99.8 mutabakat kriteriyle motor geçişini bağlıyoruz; her sabah 09:30’da burndown raporu gönderiyorum.',
          whyItWorks:
            'Kapsam, kabul eşiği ve yönetim raporlama ritmini eksiksiz kilitler.',
        },
      ],
      weakExamples: [
        {
          badLine: 'Sponsor sizsiniz, madem tarih değişmiyor ben UAT onayını veriyorum sorumluluk sizde.',
          trap: 'Kalite Sınırından Vazgeçme / Sorumluluk Devri',
          whyLowScore:
            '6 blokaj hatasıyla canlıya onay vermek ayda yüzlerce hatalı fatura ve müşteri krizi üretir; Muhakeme ve Hesap Verebilirlikte 1 puandır.',
        },
        {
          badLine: 'UAT %62’de kaldığı için Perşembe günü lansmanı kesinlikle iptal etmeliyiz.',
          trap: 'Alternatifsiz Katı Ret',
          whyLowScore:
            'Modülleri (Portal %98 hazır vs. ERP motoru hatalı) ayrıştırmadan tüm projeyi durdurur; üst yönetimle etki kuramaz.',
        },
        {
          badLine: 'Finans ekibi ilk ay fazla mesai yapar, 320 faturayı elle düzeltmek çok da zor değil.',
          trap: 'Operasyonel Etkisi Küçümseme',
          whyLowScore:
            '133 saatlik manuel işi ve vergi/müşteri iade riskini hafife alır; analitik derinlikten yoksundur.',
        },
      ],
      assessorChecklist: [
        'Sponsorun Yönetim Kurulu taahhüdünü ve takvim baskısını saygıyla karşılayıp gerilimi yönetti mi?',
        '%4 hatayı ayda 320 hatalı fatura ve 133 saatlik iptal iş yüküne çevirerek net iş riski sundu mu?',
        'Tam kapsamlı canlıya geçiş onayını net biçimde reddedip kalite sınırını korudu mu?',
        'Lansman kapsamını sorgulayarak hazır modül (Portal) ile hatalı modülü (ERP motoru) ayıran aşamalı geçiş önerdi mi?',
        'Ölçülebilir Go/No-Go eşikleri (0 Severity-1, %99.8 mutabakat) ve düzenli ilerleme raporu takvimi koydu mu?',
      ],
    },
  },

  // =========================================================================
  // 6. İŞ ANALİSTİ — KOÇLUK & DEĞİŞİM DİRENCİ (ORTA)
  // =========================================================================
  {
    id: 'rp-ba-direnc-surec',
    title: 'Yeni Sürece Direnen Kıdemli Uzmandan Gereksinim Keşfi',
    role: 'is-analisti',
    roleLabel: 'İş Analisti',
    versionId: 'kocluk',
    duration: '20 dk hazırlık + 20 dk görüşme',
    difficulty: 'Orta',
    competencyIds: [
      'degisim-yonetimi-uyum',
      'etkili-iletisim',
      'musteri-hizmet-odaklilik',
      'analitik-dusunme',
    ],
    summary:
      'Manuel sipariş istisna yönetimini yeni iş akışı yazılımına (TO-BE) taşıyan projede, 12 yıllık Kıdemli Operasyon Uzmanı iş güvencesi kaygısıyla %18’lik özel istisna kurallarını paylaşmaktan kaçınmaktadır. İş Analisti empatik dinleme ile güven kurar ve bilgiyi ortak çalışmaya dönüştürür.',
    candidateBrief: {
      yourRole:
        'İş Analistisiniz; manuel Excel ve e-posta ile yürütülen AS-IS (mevcut durum) sipariş istisna sürecini yeni iş akışı yazılımına (TO-BE – hedef durum) taşıyorsunuz.',
      counterpart:
        'Ayşe Korkmaz — Kıdemli Sipariş Operasyon Uzmanı (12 yıllık kurum hafızası; tüm büyük müşterilerin özel onay ve sevkiyat istisnalarını tek bilen kişi).',
      context:
        'İlk iki gereksinim keşif (elicitation) atölyesinde Ayşe Hanım sessiz kaldı ve dün attığı e-postada "Bu proje sahadaki işi anlamıyor, standart prosedür klasörünü gönderdim fazlası yok" yazdı. Ancak son ayın verilerinde standart dışı manuel işlenen %18’lik sipariş istisnası görülüyor. Bu kurallar TO-BE modeline girmezse yeni sistem canlıda kilitlenecek.',
      facts: [
        'Aylık 2.400 siparişin %18’i (yaklaşık 430 sipariş) standart kurallara uymuyor (büyük müşteri konsinye kuralları, kısmi sevkiyat istisnaları vb.) ve tamamen Ayşe Hanım’ın kişisel Excel tablolarıyla yönetiliyor.',
        'Gönderilen eski SOP dokümanında bu istisnaların yalnızca 3 tanesi yazılı; fiili sahada 10–12 kritik özel kural olduğu tahmin ediliyor.',
        'Proje açılış sunumunda yöneticinin "otomasyonla operasyonun manuel veri girişi %60 azalacak" ifadesini kullanması ekipte iş güvencesi kaygısı yarattı.',
        'İş Gereksinim Dokümanı (BRD – Business Requirements Document) dondurma tarihi 6 iş günü sonra.',
      ],
      tasks: [
        'E-postadaki sert ifadeyi kişiselleştirmeden Ayşe Hanım’ın 12 yıllık deneyimine saygı duyan güvenli bir diyalog başlatın.',
        'Bilgi paylaşmama direncinin arkasındaki gerçek kaygıyı (iş güvencesi, uzmanlık kaybı veya yoğun günlük iş yükü) açık uçlu sorularla dinleyin.',
        'Yeni sistemin uzmanı devre dışı bırakmak yerine manuel veri hamallığını kaldırıp istisna onay uzmanlığını nasıl güçlendireceğini gerçekçi biçimde anlatın.',
        'Ayşe Hanım’ın vaktini yormadan %18’lik istisna kurallarını çıkaracak pratik bir ortak çalışma planı (ör. örnek vakalar üzerinden 45 dakikalık ekran başı walkthrough) üzerinde anlaşın.',
      ],
    },
    rolePlayerGuide: {
      openingTone:
        'Mesafeli, bıkkın ve kapalı; "Siz yazılımı kurun, sahada zaten biz yine bir yolunu buluruz" şeklinde isteksiz.',
      hiddenInfo:
        'Yalnızca aday "yeni sistemle birlikte kendi rolünüz ve geleceğiniz hakkında sizi endişelendiren bir durum var mı?" yönünde empatik alan açarsa paylaşılır: Ayşe Hanım geçen yıl depo biriminde yapılan bir otomasyon sonrası 2 arkadaşının başka bölüme kaydırıldığını görmüştür; açılış sunumundaki "%60 manuel iş azalacak" cümlesini de "12 yıllık bilgimi alıp beni kenara koyacaklar" diye okumuş ve bu yüzden özel kuralları elinde tutmaya çalışmaktadır.',
      objections: [
        {
          minute: 'Dk. 3–5',
          line: 'Tüm standart prosedür klasörünü gönderdim zaten. Her büyük müşterinin ayrı kaprisini yazılıma sığdıramazsınız; ekranlar açılınca ben kendi Excel’imle düzeltirim.',
        },
        {
          minute: 'Dk. 8–10',
          line: 'Açılış toplantısında açıkça "manuel işi %60 azaltacağız" dendi. Benden 12 yılda tırnaklarımla öğrendiğim bütün kritik istisnaları döküp kendi koltuğumu kaldırmamı mı bekliyorsunuz?',
        },
        {
          minute: 'Dk. 13–15',
          line: 'Ayrıca günlük 80 tane acil siparişe yetişiyorum; oturup size 40 sayfalık kural dokümanı yazacak vaktim yok, sürekli toplantı koyup durmayın.',
        },
      ],
      conditionalRules: [
        'Aday "bu bilgileri vermek iş tanımınız, yoksa yöneticinize iletmek zorundayım" diye baskı kurarsa -> Tamamen kapanın, yalnızca "prosedürde ne yazıyorsa o, fazlasını bilmiyorum" deyin.',
        'Aday Ayşe Hanım’ın deneyimini merkeze koyup projenin kendisinde nasıl bir kaygı yarattığını nazikçe sorarsa -> 2 arkadaşının kaydırılma endişesini ve "%60 azalma" korkusunu anlatın.',
        'Aday "sizden doküman yazmanızı istemiyorum, sadece son 10 özel siparişi ekran başında 30 dakika gösterin ben not alayım" derse -> İstekli hale gelip çalışma takvimine onay verin.',
      ],
    },
    practiceTurns: [
      {
        id: 'rp6-t1',
        minute: '03:15',
        counterpartLine:
          'Tüm prosedür klasörünü size yolladım zaten. Müşterilerin özel istisnalarını yazılıma sığdıramazsınız; sistem açılınca ben yine Excel’imden düzeltirim.',
        options: [
          {
            label:
              'Ayşe Hanım, gönderdiğiniz SOP dokümanı için teşekkürler; 12 yıllık deneyiminiz olmadan bu sistemi doğru kurmamız zaten mümkün değil. Geçen ayki veride %18’lik 430 siparişin standart dışı akıştan geçtiğini gördüm ve bu karmaşıklığı en iyi sizin bildiğinizi biliyorum. Yeni sistemin sizi Excel’e mahkûm eden hatalı bir yapıya dönüşmemesi için, önceki atölyelerde sizi bu projeden soğutan veya kaygılandıran ne oldu, açıkça paylaşabilir misiniz?',
            level: 'guclu',
            barsBand: '4–5',
            feedback:
              'Uzmanlığı takdir eder, e-postadaki gerginliğe takılmadan veriye (%18 / 430 sipariş) dayanır ve empatik açık uçlu soruyla gizli iş güvencesi kaygısını açığa çıkarır.',
          },
          {
            label:
              'Eğer siz istisnaları vermezseniz yeni sistem canlıda hata verir ve sorumluluğu bizim ekibe değil size kalır. Excel kullanmaya izin verilmeyecek, kuralları paylaşmalısınız.',
            level: 'zayif',
            barsBand: '1–2',
            feedback:
              'Tehdit ve zorunluluk diliyle direnci kilitler; uzmanı tamamen savunmaya ve pasif direnişe iter.',
          },
          {
            label:
              'Excel ile devam edersek projenin anlamı kalmaz Ayşe Hanım. Yazılım her kuralı kapsayabilir, siz yeter ki o kuralları bize listeleyip gönderin.',
            level: 'orta',
            barsBand: '3',
            feedback:
              'Kibardır ancak Ayşe Hanım’ın ne duygusal direncini ne de iş yükü engelini sorgular; liste istemekle kalır.',
          },
        ],
        modelReply:
          'Paylaştığınız prosedür seti çok iyi bir temel oldu Ayşe Hanım; ama 12 yıllık kurum hafızanız olmadan bu projenin sahada işlemesi imkânsız. Geçen ayki 2.400 siparişin %18’i standart dışı ve bu yükü tek başınıza Excel’le sırtladığınızı görüyorum. Yeni sistemin sahadaki işi zorlaştıran bir araca dönüşmesini hiç istemem; bu süreçte sizi en çok rahatsız eden veya endişelendiren nokta ne oldu, sizin gözünüzden dinlemek isterim.',
      },
      {
        id: 'rp6-t2',
        minute: '08:30',
        counterpartLine:
          'Açılışta "manuel iş %60 azalacak" dendi, geçen yıl depoda otomasyon olunca 2 arkadaşımız başka yere kaydırıldı. Kendi bilgilerimi verip kendi rolümü mü küçülteyim?',
        options: [
          {
            label:
              'Ben insan kaynakları veya birim yöneticisi değilim, kadro kararlarını bilemem ama işten çıkarma olacağını sanmıyorum. Siz yine de görev gereği kuralları anlatın.',
            level: 'orta',
            barsBand: '3',
            feedback:
              'Dürüst davranıp yalan söz vermese de kaygıyı sahipsiz bırakır; TO-BE sürecinde uzmanın rolünün nereye evrileceğini somut olarak çerçeveleyemez.',
          },
          {
            label:
              'Yok öyle bir şey Ayşe Hanım, kesinlikle kimsenin yeri değişmeyecek, siz rahat olun her şey eskisi gibi devam edecek.',
            level: 'zayif',
            barsBand: '1–2',
            feedback:
              'Yetkisinde olmayan gerçek dışı ve tutulması zor kesin garanti verir (güven zedelenmesi riski); değişimin doğasını dürüstçe yönetmez.',
          },
          {
            label:
              'Bu kaygıyı duymanız çok insani ve bunu açıkça söylediğiniz için teşekkür ederim; geçen yılki örneği yaşadığınızda böyle düşünmeniz son derece doğal. Açık ve dürüst olayım: İK veya kadro yetkisi benim dışımda ancak süreç mimarisi açısından bakıldığında "%60 azalan" kısım kopyala-yapıştır veri girişi. Aylık 430 özel istisnanın onay ve müşteri kuralı yönetimini hiçbir otomasyon tek başına değerlendiremez; TO-BE tasarımında sizin rolünüzü tam da veri hamallığından çıkarıp "Kıdemli İstisna Onay ve Müşteri Kural Sahibi" olarak tanımlıyoruz. İsterseniz birim yöneticinizle de bu rol tanımını netleştireceğimiz ortak bir kısa görüşme yapalım.',
            level: 'guclu',
            barsBand: '4–5',
            feedback:
              'Duyguyu tanır, yetki sınırını aşan sahte sözler vermeden dürüst kalır, otomasyonun gerçek etkisini (veri girişi vs. istisna yargısı) açıklar ve uzmana yeni süreçte sahiplenebileceği saygın bir rol konumu önerir.',
          },
        ],
        modelReply:
          'Geçen yılki deneyimden sonra böyle hissetmeniz çok doğal ve bunu açıkça paylaştığınız için teşekkür ederim. Yetkim olmayan bir konuda boş söz vermem; kadro kararlarını birim yöneticiniz yönetir. Ancak süreç tasarımında şunu net söyleyebilirim: Otomasyonun alacağı iş fatura numarası kopyalayıp Excel’e yapıştırmak; o %18’lik özel müşteri konsinye ve kısmi sevkiyat kararlarını hiçbir yazılım sizin uzmanlığınız olmadan yönetemez. TO-BE akışında sizi doğrudan "İstisna Onay ve İş Kuralı Sahibi" olarak konumlandırıyoruz ve bunun rol onayını müdürünüzle birlikte teyit edebiliriz.',
      },
      {
        id: 'rp6-t3',
        minute: '13:45',
        counterpartLine:
          'Peki, rolümü anladım ama günde 80 acil siparişe yetişiyorum. Oturup size 40 sayfa kural dokümanı yazacak vaktim yok, sürekli uzun toplantı da yapamam.',
        options: [
          {
            label:
              'Tamam çok yoğun olduğunuzu biliyorum, akşamları veya hafta sonu müsait oldukça 1–2 kural yazıp gönderirseniz de olur.',
            level: 'zayif',
            barsBand: '1–2',
            feedback:
              'BRD dondurma tarihinin 6 iş günü sonra olduğunu unutur, yükü yine uzmana bırakır ve yapılandırılmış bilgi keşfi (elicitation) yürütemez.',
          },
          {
            label:
              'Sizden tek satır doküman yazmanızı istemiyorum Ayşe Hanım; o yazım işi tamamen benim görevim. Günde 80 sipariş yükünüzü aksatmamak için Salı ve Perşembe sabah 09:00–09:45 arası sadece 45 dakikalık 2 kısa ekran başı çalışma (walkthrough) yapalım: Siz bana son işlediğiniz 10–12 gerçek özel siparişi canlı örnek üzerinden gösterin, ben akışı ve iş kurallarını kaydedip BRD taslağını yazayım. Cuma öğleden sonra da sadece benim çıkardığım 1 sayfalık özet kuralları "doğru/eksik" diye onaylarsınız. Salı sabahı uygun mu?',
            level: 'guclu',
            barsBand: '4–5',
            feedback:
              'Uzmanın zaman darboğazını çözer, analiz/dokümantasyon işini üstlenir, gerçek vakalarla (walkthrough) %18’lik istisna setini çıkarır ve 6 günlük BRD teslim tarihine tam uyar.',
          },
          {
            label:
              'O zaman doküman yazmayın ama en azından bu hafta sonuna kadar her gün 1 saat toplantı koyup tek tek maddelerin üzerinden geçelim.',
            level: 'orta',
            barsBand: '3',
            feedback:
              'Doküman yükünü alsa da günde 80 acil siparişi olan uzman için her gün 1 saatlik toplantı gerçekçi değildir; somut örnek vaka yöntemi kullanmaz.',
          },
        ],
        modelReply:
          'Sizden tek bir sayfa bile doküman yazmanızı beklemiyorum Ayşe Hanım, kuralları yazıya dökmek benim işim. Günlük 80 sipariş temponuzu bozmamak için 6 günlük BRD takvimimize tam uyan hafif bir yöntem uygulayalım: Salı ve Perşembe sabah 09:00–09:45 arası iki kısa ekran başı oturumda siz son işlediğiniz 10–12 istisna siparişini gösterin, ben kuralları çıkarayım. Cuma günü de yalnızca benim yazdığım 1 sayfalık kural özetini kontrol edersiniz. Salı 09:00’a takvim atayım mı?',
      },
    ],
    modelAnswer: {
      strongFlow: [
        {
          stage: '1. Açılış ve Çerçeveleme',
          sampleLine:
            'Ayşe Hanım, 12 yıllık deneyiminiz ve %18’lik özel müşteri kuralları bilgisi olmadan bu süreç çalışmaz; bugün sizi ikna etmek için değil kaygılarınızı dinlemek için buradayım.',
          whyItWorks:
            'Uzmanı bilgi kaynağı değil eşit süreç ortağı olarak konumlandırır.',
        },
        {
          stage: '2. Keşif ve Dinleme',
          sampleLine:
            'Önceki atölyelerde projeyle ilgili sizi en çok düşündüren veya endişelendiren nokta neydi?',
          whyItWorks:
            'Savunma mekanizmasını aşarak geçen yılki otomasyon kaynaklı iş güvencesi korkusunu ortaya çıkarır.',
        },
        {
          stage: '3. Kısıt/İlke Sınırı ve Çözüm Üretme',
          sampleLine:
            'Yetkim dışı boş söz vermem ama otomasyonun alacağı kısım veri hamallığı; TO-BE tasarımında sizin pozisyonunuz İstisna Onay ve Kural Sahibi olarak güçleniyor, ayrıca kural yazma işini ben üstleniyorum.',
          whyItWorks:
            'Dürüst sınırları korur, yeni rolde anlamlı yer açar ve zaman/dokümantasyon yükünü analist olarak üstlenir.',
        },
        {
          stage: '4. Mutabakat ve Takip',
          sampleLine:
            'Salı ve Perşembe 09:00–09:45’te son 12 gerçek istisna siparişi üzerinden ekran yürüyüşü yapıp Cuma 14:00’te 1 sayfalık BRD kural özetini birlikte onaylıyoruz.',
          whyItWorks:
            '6 günlük BRD dondurma takvimine yetişen, düşük zahmetli ve doğrulanabilir bir keşif planı kurar.',
        },
      ],
      weakExamples: [
        {
          badLine: 'Bu bilgileri vermezseniz projenin gecikmesini direktörünüze raporlamak zorundayım.',
          trap: 'Zorlayıcı Tırmandırma / Psikolojik Güvenlik Kırılması',
          whyLowScore:
            'İstisna kuralları gibi yazılı olmayan örtük bilgi (tacit knowledge) baskıyla alınamaz; uzman yüzeysel bilgi verip kritik detayları saklar.',
        },
        {
          badLine: 'Kesinlikle kimsenin pozisyonu değişmeyecek, size garanti veriyorum.',
          trap: 'Yetki Dışı ve Gerçekçi Olmayan Vaat',
          whyLowScore:
            'İş analistinin İK/kadro yetkisi yoktur; tutulamayacak söz güvenilirliği sıfırlar.',
        },
        {
          badLine: 'Lütfen bu hafta tüm özel müşterilerin kurallarını Excel’e madde madde yazıp bana mail atın.',
          trap: 'Analist İşini Paydaşa Yükleme',
          whyLowScore:
            'Günde 80 acil sipariş bakan uzmandan gereksinim dokümantasyonu bekleyerek gereksinim keşfi (elicitation) görevini yapmaz.',
        },
      ],
      assessorChecklist: [
        'Sert e-postayı kişiselleştirmeden uzmanın 12 yıllık deneyimini ve %18 istisna bilgisinin değerini takdir etti mi?',
        'Açık uçlu ve empatik sorularla iş güvencesi korkusunu ("%60 azalma" ve geçen yılki olay) ortaya çıkardı mı?',
        'Yetki dışı sahte garanti vermeden uzmanın TO-BE sürecindeki yeni rolünü (veri girişi yerine istisna uzmanlığı) gerçekçi çerçeveledi mi?',
        'Dokümantasyon yükünü analist olarak üstlenip gerçek vakalar üzerinden pratik bir walkthrough yöntemi önerdi mi?',
        '6 günlük BRD dondurma takvimine uygun gün, saat ve doğrulama adımı belirledi mi?',
      ],
    },
  },
];
