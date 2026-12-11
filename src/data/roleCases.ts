// Role özgü vaka analizleri (4 adet: 2 Havayolu İstasyon Şefi, 2 İş Analisti).
// Bilgi tabanı (Bölüm 3: Vaka Analizi + Havacılık uyarlaması) ve competencies.ts ID'leriyle %100 uyumludur.
import type { RoleCaseStudy } from './types';

export const roleCases: RoleCaseStudy[] = [
  {
    id: 'rc-istasyon-otp-donusum',
    title: 'Bölgesel İstasyon Operasyon Dönüşümü: %OTP Düşüşü, Rampa Hasarı ve Vardiya Krizi',
    role: 'istasyon-sefi',
    roleLabel: 'Havayolu İstasyon Şefi',
    duration: '60 dk analiz + 15 dk sunum + 10 dk Q&A',
    competencyIds: [
      'analitik-dusunme',
      'planlama-onceliklendirme',
      'karar-verme-muhakeme',
      'ekip-yonetimi-gelistirme',
      'durumsal-farkindalik-tem',
      'emniyet-kulturu-adil-kultur',
    ],
    summary:
      'Yaz tarifesiyle günlük kalkışları %33,3 artan bölgesel istasyonda %OTP %89’dan %78’e düşmüş, rampa hasarları 1’den 5’e çıkmış ve bütçe %12 aşılmıştır. Emniyetten ödün vermeden 90 günlük dönüşüm planı kurmanız beklenir.',
    context:
      'Yönettiğiniz bölgesel havalimanı istasyonu, yaz tarifesine geçişle birlikte Q1’de günlük 18 kalkıştan Q2’de günlük 24 kalkışa (+%33,3 hacim artışı) çıkmıştır. Toplam saha kadrosu 72 kişiden 84 kişiye çıkarılmış; ancak Q2 başında 3 kıdemli ekip şefi istifa/tayin ile ayrılmış, işe alınan 24 yeni personelin yalnızca 14’ü işbaşı eğitimini (On-the-Job Training — OJT) ve yer destek ekipmanı (Ground Support Equipment — GSE) yetkilendirmesini tamamlayabilmiştir. Kalan 10 yeni personel modül eksiğiyle gözetimi zayıf gece vardiyasına (23:00–06:00) verilmiştir. Q2’de yaşanan 5 rampa hasar/emniyet olayının 4’ü gece vardiyasında meydana gelmiştir. Ayrıca push-back traktörü ve yer güç ünitesi (GPU) bakımını yapan tek yerel tedarikçinin yedek parça teslim süresi 2 günden 9 güne çıktığından 2 push-back aracı eşzamanlı arızada beklemektedir. Vardiya devir tesliminde (shift handover) standart kontrol listesi yoktur. Q2 çeyreklik istasyon işletme bütçesi 10,0 milyon TL olarak planlanmışken gerçekleşen 11,20 milyon TL olmuş (+1,20 milyon TL = +%12,0 sapma: 540 bin TL fazla mesai aşımı, 420 bin TL GSE hasar/acil kiralama gideri ve 240 bin TL gecikme kaynaklı yolcu telafi/taşeron desteği).',
    dataTable: {
      caption: 'Bölgesel İstasyon Q1 vs. Q2 Operasyonel ve Finansal Gösterge Tablosu',
      headers: ['Gösterge', 'Q1 Gerçekleşen', 'Q2 Gerçekleşen', 'Hedef / Eşik', 'Operasyonel Not'],
      rows: [
        [
          'Zamanında Kalkış (%OTP, D-15)',
          '%89,0',
          '%78,0',
          '≥ %88,0',
          '-11,0 puan düşüş; gecikmelerin ana sürükleyicisi istasyon içi yer dönüşleri',
        ],
        [
          'Rampa Hasar / Emniyet Olay Sayısı',
          '1 olay',
          '5 olay',
          '0 (kabul ≤ 1)',
          '+4 olay; 5 olayın 4’ü gece vardiyasında ve yeni personel ağırlıklı ekiplerde',
        ],
        [
          'Gecikmeli Turnaround Oranı (>45 dk)',
          '%8,5',
          '%18,5',
          '≤ %10,0',
          '+10,0 puan artış; sabah (05:00–08:30) ve gece (22:30–01:30) dalgalarında sıkışma',
        ],
        [
          'Vardiya Fazla Mesai Saati (Aylık)',
          '380 saat/ay',
          '1.140 saat/ay',
          '≤ 450 saat/ay',
          '+%200 artış; hedef üstü +690 saat/ay (çeyrekte +2.070 saat, kıdemlilerde yorgunluk)',
        ],
        [
          'Yeni Personel OJT Tamamlanma Oranı',
          '%94,4 (17/18)',
          '%58,3 (14/24)',
          '%100 (≥ %95)',
          '-36,1 puan; OJT’siz 10 personel gece vardiyasında ekipman bölgesine çıkarılmış',
        ],
        [
          'İstasyon Çeyrek Bütçe Sapması',
          '%+1,5 (+150 bin TL)',
          '%+12,0 (+1,20 mn TL)',
          '≤ %+2,0',
          '10,0 mn TL plana karşı 11,20 mn TL (540 bin mesai + 420 bin hasar/GSE + 240 bin telafi)',
        ],
      ],
    },
    constraints: [
      'İlk 30 gün içinde ek kalıcı personel alımı (headcount artışı) onaylanmamıştır; mevcut 84 kişilik kadro içinde çözüm üretilmelidir.',
      'Hiçbir uçuşta emniyet, GSE kullanım yetkilendirmesi veya dinlenme/yorgunluk prosedüründen taviz verilemez.',
      'Günlük 24 kalkışlık yaz tarifesi azaltılamaz; 90 gün sonunda %OTP en az %88,0 bandına çıkarılmalıdır.',
      'İkinci yarı bütçesinde ilave açık kabul edilmemektedir; Q2’deki +%12,0 sapma 90 gün içinde ≤ +%2,0 hedefine indirilmelidir.',
    ],
    tasks: [
      'Q1 → Q2 verilerindeki belirtiler (semptomlar) ile sistemik kök nedenleri (root causes) net biçimde ayırın.',
      'Emniyet ve OJT bariyerini kuran acil önlemleri, fazla mesai düşüşünü ve vardiya rotasyonu ödünleşimlerini (trade-off) tanımlayın.',
      'Tek tedarikçi GSE darboğazı, vardiya devir teslimi ve bütçe kontrolü için 3 fazlı (0–15, 16–45, 46–90 gün) ölçülebilir yol haritası oluşturun.',
      'Üst yönetim kurulunun bütçe baskısı, ticari %OTP beklentisi ve ekip direnci sorularına kanıta dayalı yanıtlar hazırlayın.',
    ],
    modelAnswer: {
      executiveSummary:
        'Q2 krizi bir "performans tembelliği" değil; %33,3’lük uçuş artışına karşı eski 18 uçuşluk vardiya şablonuyla devam edilmesinin, OJT tamamlamayan 10 yeni çalışanın gözetimsiz gece vardiyasına verilmesinin ve kıdemlilerin aylık 1.140 saat fazla mesaiyle yorulmasının ürettiği sistemik bir emniyet ve kapasite kırılmasıdır. İlk 15 günde eğitimsiz personelin riskli rampa manevralarından çekilmesi, kıdemli-yeni personel karma eşleştirmesi ve dalga bazlı vardiya kaydırmasıyla hasar zinciri kesilir; 45–90 gün arasında ekipman bakım darboğazı ve devir disiplini kalıcılaştırılarak +%12 bütçe sapması (özellikle 960 bin TL’lik mesai ve hasar kalemi) kontrol altına alınır.',
      rootCauses: [
        'Semptom vs. Kök Neden Ayrımı: %OTP düşüşü (%78) ve +%12 bütçe aşımı sonuçtur (semptom). Ana kök neden, eğitim bariyeri (OJT %58,3) kırılmadan artan gece uçuşlarına gözetimsiz yeni personel atanmasıdır.',
        'Hatalı Vardiya Mimarisi ve Yorgunluk Döngüsü: Vardiya çizelgesi hâlâ Q1’deki 18 uçuşluk dengeli dağılıma göre kuruludur; sabah (05:00–08:30) ve gece (22:30–01:30) pik dalgalarındaki 6 uçaklı yoğunluğu kapatmak için kıdemliler aşırı fazla mesaiye (aylık 1.140 saat) yüklenmiş, yorgunluk hata riskini büyütmüştür.',
        'Tek Tedarikçi Ekipman Darboğazı (Single Point of Failure): Push-back/GPU bakımında tek yerel tedarikçiye bağımlılık, 9 günlük parça bekleme süresiyle 2 kritik aracın aynı anda yatmasına ve turnaround süresinin %8,5’tan %18,5’e sıçramasına yol açmıştır.',
        'Vardiya Devir Teslimi ve Adil Kültür (Just Culture) Eksikliği: Standart yazılı devir kontrol listesi olmadığı için arızalı GSE ve yarım işler sözlü kalmakta; küçük ramak kalalar raporlanmadığı için 5 hasara kadar zincir büyümektedir.',
      ],
      prioritizedDecisions: [
        {
          decision: 'Karar 1 (Gün 1): OJT/GSE yetkisiz 10 personeli kritik sürüş/yanaşma görevlerinden derhâl çekip "Gölge Eşleştirme (Buddy System)" ile gündüz/akşam yoğunluğuna kaydırmak.',
          rationale: '5 rampa olayının 4’ü gece ve yeni personelle gerçekleşmiştir; yetkisiz ekipman kullanımı durdurulmadan hasar ve sigorta/AOG maliyeti (420 bin TL) kesilemez.',
          tradeoff: 'İlk 10–14 gün gece vardiyasında ekip sayısı dar görünebilir; bu açık, orta vardiyadaki deneyimli personelin uçuş dalgalarına kaydırılmasıyla kapatılır.',
        },
        {
          decision: 'Karar 2 (Gün 3–7): Sabit 3x8 saat vardiya yerine uçuş dalgalarıyla hizalı kaydırılmış (staggered) vardiya saatleri ve 4 saatlik üst üste bindirme (overlap) kurmak.',
          rationale: 'Kadro artırmadan (84 kişi sabit) 05:00–08:30 ve 22:30–01:30 pik saatlerindeki kişi başı iş yükü dengelenir; aylık 1.140 saatlik fazla mesainin hedef olan ≤ 450 saate inmesinin tek sürdürülebilir yoludur.',
          tradeoff: 'Ekip alışkanlıkları değişeceği için ilk haftada vardiya direnci doğabilir; 15 gün önceden duyuru, şeffaf rotasyon ve adil hafta sonu dağılımıyla yönetilir.',
        },
        {
          decision: 'Karar 3 (Gün 7–20): Tek GSE bakım tedarikçisiyle SLA sözleşmesini revize etmek, kritik sarf/yedek parçalar için küçük istasyon tampon stoku (konsinye) açmak ve 2. yerel bakım alternatifini yetkilendirmek.',
          rationale: '9 günlük parça beklemesi nedeniyle kaybedilen turnaround süresi (%18,5) istasyon içi kaynaklı gecikmelerin ana sebebidir.',
          tradeoff: 'Küçük tampon parça stoku başlangıçta ~60–80 bin TL işletme sermayesi bağlar ancak tek çeyrekte 420 bin TL’lik acil kiralama/hasar giderini ve 240 bin TL’lik gecikme telafisini önler.',
        },
        {
          decision: 'Karar 4 (Gün 5): Standart 5 dakikalık dijital/yazılı Vardiya Devir Kontrol Listesi ve cezalandırıcı olmayan Ramak Kala (Near-Miss) bildirimi başlatmak.',
          rationale: 'Adil Kültür iklimi kurulmazsa ekip hasar öncesi zayıf sinyalleri saklar; standart devir aracı arızalı GSE’nin kapıya çağrılmasını önler.',
          tradeoff: 'Her vardiya değişiminde 5–10 dakikalık ilave koordinasyon süresi ayrılır ancak kapıda yaşanan 20–30 dakikalık ekipman değişim gecikmelerini ortadan kaldırır.',
        },
      ],
      roadmap: [
        {
          phase: 'Faz 1: 0–15 Gün — Acil Emniyet & Gözetim Bariyeri',
          actions:
            'Yetkisiz 10 yeni personelin push-back/köprü/konveyör sürüşünü durdur ve OJT hızlandırılmış tamamlama programı aç (14 gün). Gece vardiyasına her ekip için en az 1 kıdemli ekip şefi/mentor ata. Kıdemli çalışanlarda ardışık fazla mesai tavanını sınırla ve 5 dk’lık zorunlu Vardiya Devir Checklist’ini devreye al.',
          ownerOrMetric: 'İstasyon Şefi & Rampa Şefi | Hedef: 0 yeni rampa hasarı; 10 yeni personelin %100’ü OJT’de eşleştirilmiş.',
        },
        {
          phase: 'Faz 2: 16–45 Gün — Süreç, Dalga Vardiyası & Ekipman Darboğazı',
          actions:
            'Uçuş dalgalarına (05:00–08:30 ve 22:30–01:30) uyumlu staggered vardiya çizelgesini canlıya al. İkinci GSE bakım tedarikçisiyle çerçeve anlaşma yap ve 2 arızalı push-back için hızlı tamir + kritik parça konsinye stoku kur. Kritik turnaround adımları (chocks-on → T-15 kapı kapanışı) için kapı başı dar boğaz takibi başlat.',
          ownerOrMetric: 'Vardiya Planlama & Bakım Sorumlusu | Hedef: OJT ≥ %95; gecikmeli turnaround %18,5 → ≤ %13,0; aylık fazla mesai ≤ 650 saat.',
        },
        {
          phase: 'Faz 3: 46–90 Gün — Sürdürülebilirlik & Bütçe Normalleşmesi',
          actions:
            'Ekipler arası çapraz yetkilendirme (cross-training) ile tek nokta bağımlılıklarını kapat. Haftalık Adil Kültür ramak kala bülteni ve OTP kök neden değerlendirmesi yap. Maliyet kontrolüyle fazla mesai ve acil GSE giderlerini bütçe sınırına çekerek çeyreklik finansal dengeyi sağla.',
          ownerOrMetric: 'İstasyon Şefi & Bölge Finans | Hedef: %OTP ≥ %88,0; gecikmeli turnaround ≤ %10,0; fazla mesai ≤ 450 saat/ay; bütçe sapması ≤ %+2,0.',
        },
      ],
      qaResponses: [
        {
          question: 'İlk 15 günde OJT’si eksik 10 kişiyi sürüşten çekerseniz %OTP daha da %70’in altına düşmez mi? Ticari birim uçuşların zamanında kalkmasını bekliyor.',
          strongAnswer:
            'Kısa vadede kontrolsüz risk almak daha büyük gecikme üretir: Q2’deki 5 rampa hasarı sadece emniyeti tehlikeye atmadı, uçak yerde kalma ve GSE arızasıyla 420 bin TL maliyet ve zincirleme gecikme yarattı. OJT’si eksik 10 kişiyi işten çıkarmıyoruz; gündüzün gözetimli pozisyonlarında (bagaj ayrıştırma, koni/takoz refakatçisi) değerlendirip 14 gün içinde yoğunlaştırılmış OJT ile yetkilendiriyoruz. Böylece ilk iki haftada %OTP’yi korurken sıfır hasar bariyerini kurarız.',
          weakTrap:
            '"Ticari birim haklı, OJT belgelerini kağıt üzerinde tamamlayıp geceye devam ettirelim" veya "OTP için ilk ay hasar riskini mecburen göze alırız" demek (emniyet veto eşiği ihlali).',
        },
        {
          question: 'Mevcut 84 kişilik kadro artmayacaksa ve ek bütçe yoksa 1.140 saat fazla mesaiyi nasıl 450 saate indireceksiniz?',
          strongAnswer:
            'Sorun toplam adam-saat eksikliği değil, mesai saatlerinin uçuş dalgalarıyla yanlış hizalanmasıdır. Ölü saatlerde (11:00–15:00) fazla personel beklerken sabah ve gece piklerinde açık kalıyor, bu açık fazla mesaiyle kapatılıyor. Kaydırılmış (staggered) vardiya + 10 yeni personelin 15 günde OJT ile tam kapasiteye girmesi sayesinde ek kadro almadan 690 saatlik fazla mesai fazlalığını eritir, çeyreklik 540 bin TL tasarrufu doğrudan bütçeye geri yazarız.',
          weakTrap:
            '"Kadro artışı olmadan bu iş matematiksel olarak imkânsız" deyip sorumluluğu İK’ya atmak ya da "herkese ücretsiz/kayıtsız fazla mesai yaptırırız" demek.',
        },
        {
          question: 'Gece vardiyasındaki deneyimli teknisyen ve operatörler vardiya kaydırmasına direnip iş yavaşlatırsa ne yaparsınız?',
          strongAnswer:
            'Önce veriyi ekiple açıkça paylaşırım: aylık 35–42 saatlik ek mesai yükünün kendi sağlık ve hata risklerini nasıl artırdığını gösteririm. Değişikliği tek taraflı dayatmak yerine 3 kıdemli vardiya şefiyle çizelge alternatiflerini birlikte tasarlar, dinlenme sürelerini (min. 11–12 saat vardiya arası) korur ve ilk 30 gün haftalık geri bildirim toplantısıyla adil rotasyonu teyit ederim.',
          weakTrap:
            '"Yönetim kararıdır, uymayana disiplin tutanağı tutarım" diyerek sertleşmek veya ilk itirazda eski hatalı vardiya düzenine geri dönmek.',
        },
      ],
      weakTraps: [
        'Semptom–kök neden ayrımını kaçırıp "personel disiplinsizleşmiş, herkese yazılı uyarı verelim" demek.',
        'Emniyet/OJT açığını görmezden gelip yalnızca "%OTP artsın diye turnaround’ı 35 dakikaya sıkıştıralım" önerisi sunmak.',
        'Q2’deki 1,20 milyon TL’lik bütçe sapmasını çözmek için eğitim veya bakım bütçesini kesmek (hasarı ve maliyeti daha da büyütür).',
        'Tek tedarikçi GSE darboğazını ve vardiya devir eksikliğini tamamen göz ardı etmek.',
      ],
      rubric: [
        'BARS 1 (Yetersiz / Riskli): OTP veya bütçe için OJT/emniyet kurallarını esnetir; semptomları kök neden sanır, tablodaki sayısal ilişkileri (mesai–hasar–bütçe bağı) kuramaz.',
        'BARS 2 (Gelişime Açık): Sorunları genel başlıklarla listeler ancak 84 kişilik kadro/bütçe kısıtını aşan gerçekçi olmayan talepler yazar; vardiya ve tedarikçi bağlantısını kuramaz.',
        'BARS 3 (Yetkin / Rol Standardı): Emniyet ve OJT önceliğini korur, temel kök nedenleri doğru teşhis eder ve 3 fazlı makul bir aksiyon planı çıkarır.',
        'BARS 4 (Güçlü / İleri Düzey): Semptom–kök neden ayrımını net kurar; dalga bazlı vardiya, buddy sistemi ve 2. tedarikçi kararlarını ödünleşimleriyle (trade-off) savunur; Q&A’da bütçe ve ticari baskıyı veriye dayanarak göğüsler.',
        'BARS 5 (Rol Modeli / Üstün): Operasyon, emniyet (Adil Kültür) ve finansı tek sistemde birleştirir; 90 günlük ölçülebilir KPI köprüsüyle +%12 sapmayı nasıl kapatacağını ve ekibin sahiplenmesini nasıl sağlayacağını tutarlı biçimde ortaya koyar.',
      ],
    },
  },
  {
    id: 'rc-istasyon-kis-irrops',
    title: 'Kış Fırtınası ve AOG Kurtarma Planı: Slot, Ekip Limiti ve Kapı Önceliklendirme',
    role: 'istasyon-sefi',
    roleLabel: 'Havayolu İstasyon Şefi',
    duration: '45 dk analiz + 15 dk kriz brifingi + 10 dk Q&A',
    competencyIds: [
      'is-yuku-kriz-yonetimi',
      'durumsal-farkindalik-tem',
      'emniyet-kulturu-adil-kultur',
      'karar-verme-muhakeme',
      'planlama-onceliklendirme',
      'musteri-hizmet-odaklilik',
    ],
    summary:
      'Saat 18:00 itibarıyla yoğun kar yağışı nedeniyle Düzensiz Operasyon (IRROPS) ilan edilmiştir. Kısıtlı 2 de-icing aracı, 3 apron otobüsü, 1 köprü işgal eden AOG uçak ve 75 dk içinde dolan 2 ekip FTL limiti altında 6 aktif uçuşu önceliklendirmeniz gerekir.',
    context:
      'İstasyonunuzda saat 18:00 itibarıyla yoğun kar yağışı ve düşük görüş nedeniyle Düzensiz Operasyon (Irregular Operations — IRROPS) yürütülmektedir. Apronda kalkış bekleyen 6 aktif uçuş vardır. De-icing filosunda aynı anda yalnızca 2 araç çalışmaktadır (3. araç teknik arıza nedeniyle servis dışıdır; bir uçağı bitiren aracın ikmal ve diğer pozisyona geçiş süresi ortalama 8 dakikadır). Açık park pozisyonları için aktif yalnızca 3 apron otobüsü vardır (otobüs başına 60 yolcu kapasite; bir gidiş-dönüş turu 20 dakika sürdüğü için 3 otobüs tek dalgada en fazla 180 yolcuyu taşıyabilir). Köprü Kapı 206 ise şu an AOG (Aircraft on Ground) olan TK-105 uçağı tarafından işgal edilmektedir. Saat 18:00 baz alınarak her uçuşun canlı operasyon verileri tabloda verilmiştir.',
    dataTable: {
      caption: 'Saat 18:00 İtibarıyla Canlı Kış IRROPS Harekât Tablosu (6 Aktif Uçuş)',
      headers: [
        'Uçuş & Park',
        'Rota / Tip',
        'Planlanan → Kısıt / Hedef',
        'Teknik / De-icing Durumu',
        'Ekip Kalan FTL',
        'Yolcu & Özel Durum',
      ],
      rows: [
        [
          'TK-408 (Köprü 204)',
          'IST → ZRH / A321 (178 y.)',
          '18:15 → ZRH gece curfew: en geç 19:05 push-back',
          'Yoğun kar/buzlanma: Type I+IV De-icing gerekli (22 dk); teknik hazır',
          '70 dk kaldı (19:10’da doluyor)',
          '34 aktarmalı yolcu, 2 refakatsiz çocuk (UM), 18 business; biniş kapıda hazır',
        ],
        [
          'TK-612 (Açık Park 412)',
          'IST → ADB / A320 (165 y.)',
          '18:25 → Tahmini 19:05',
          'MEL maddesi süresi 19:20’de doluyor + hafif buzlanma De-icing (15 dk)',
          '75 dk kaldı (19:15’te doluyor)',
          '48 aktarmalı (son gece bağlantısı), 3 tekerlekli sandalyeli (WCHR)',
        ],
        [
          'TK-105 (Köprü 206)',
          'IST → FRA / B737-MAX8 (154 y.)',
          '17:20 → AOG (Tahmini 20:30+)',
          'AOG: Hidrolik sızıntı, bakım & parça min. 3 saat (21:00 öncesi kalkamaz)',
          '50 dk kaldı (18:50’de doluyor)',
          '6 VIP protokol yolcusu, 12 FRA aktarmalı; yoğun VIP şikâyet baskısı',
        ],
        [
          'TK-820 (Köprü 208)',
          'IST → ESB / A320 (148 y.)',
          '18:45 → Tahmini 19:30',
          'Hafif kırağı De-icing (16 dk); teknik arıza yok',
          '145 dk kaldı (20:25’e kadar)',
          '8 kurumsal yolcu, acil aktarma yok (21:30 yedek sefer opsiyonu var)',
        ],
        [
          'TK-330 (Açık Park 414)',
          'IST → AYT / A321 (190 y.)',
          '19:00 → Tahmini 19:50',
          'Orta buzlanma De-icing (20 dk); teknik arıza yok',
          '165 dk kaldı (20:45’e kadar)',
          '4 WCHR yolcu, 10 iç hat bağlantısı; açık parkta 2 tur otobüs riski var',
        ],
        [
          'TK-518 (Açık Park 415)',
          'IST → ASR / B737-800 (132 y.)',
          '19:20 → ASR pist kar temizliği: 21:15 öncesi inemez (en erken 19:55 kalkış)',
          'Buzlanma De-icing (18 dk); teknik hazır',
          '190 dk kaldı (21:10’a kadar; yedek ekip 20:00 hazır)',
          '42 gelen uçuş bagaj aktarmalı yolcu (yükleme 19:15’e kadar sürüyor)',
        ],
      ],
    },
    constraints: [
      'Aynı anda yalnızca 2 de-icing aracı aktiftir; bir uçuşu tamamlayan aracın ikmal ve diğer parka geçişi ortalama 8 dakika sürer.',
      '2 uçuşun ekip görev süresi limiti (Flight Time Limitations — FTL) 75 dk içinde dolmaktadır: TK-408 (70 dk / 19:10) ve TK-612 (75 dk / 19:15). TK-105 ekibi ise 50 dk (18:50) içinde dolacaktır.',
      'TK-408 (ZRH) varış meydanında gece gürültü kısıtı (curfew) nedeniyle 19:05 push-back sınırını kaçırırsa uçuş gece boyunca iptal olur. TK-518 (ASR) ise varış pist NOTAM’ı nedeniyle 19:55’ten önce kalkmamalıdır.',
      'Açık park pozisyonları için aktif yalnızca 3 apron otobüsü (3 × 60 = 180 yolcu/tur, 20 dk tur süresi) çalışmaktadır; Köprü 206 şu an AOG TK-105 tarafından işgal edilmektedir.',
    ],
    tasks: [
      'FTL limiti, MEL süresi, curfew ve de-icing/otobüs kapasitesini matematiksel olarak hizalayarak 6 uçuş için kesin müdahale ve kalkış öncelik sırasını kurun.',
      'AOG olan TK-105 (köprü işgali, 12 aktarmalı ve 6 VIP yolcu) ile otobüs darboğazını çözecek kapı/ekip/uçak yönetimini belirleyin.',
      'Acil (0–30 dk), Kurtarma (30–120 dk) ve Normalleşme (2–12 saat) fazlarında yolcu, ekip ve OCC iletişim planını yazın.',
      'Yönetim baskısı, VIP önceliği ve FTL/emniyet esnetme taleplerine karşı savunma argümanlarınızı hazırlayın.',
    ],
    modelAnswer: {
      executiveSummary:
        'Saat 18:00 krizinde "ilk planlanan" veya "VIP baskısı olan" uçağa göre değil; geri döndürülemez kayıp eşiklerine (FTL, curfew, MEL) göre sıraya dizmek zorunludur. AOG olan TK-105’in mevcut ekiple kurtarılması fiziksel olarak imkânsızdır (3 saat bakım vs. 50 dk FTL); bu yüzden TK-105 derhâl Köprü 206’dan bakım parkına çekilerek köprü kapasitesi açılır ve 2 de-icing aracı aynı anda Dalga 1’deki iki zamana karşı yarışan uçağa (TK-408 ve TK-612) yönlendirilir. Tüm 3 apron otobüsünün tek turda TK-612’ye tahsis edilmesi ve boşalan Köprü 206’nın Dalga 2’deki 190 kişilik TK-330’a verilmesi sayesinde hem iki kritik ekip/curfew/MEL uçağı zamanında kalkar hem de otobüs darboğazı çözülür.',
      rootCauses: [
        'De-icing Kaynak İsrafı Riski: AOG olan TK-105 veya 19:55 öncesi kalkamayacak TK-518 üzerinde de-icing yapmak (holdover süresi dolup tekrar de-icing gerektireceği için) 2 araçlık kapasiteyi boşa yakar.',
        'Kapı ve Otobüs Darboğazı Etkileşimi: TK-105’in Köprü 206’yı işgal etmesi, 190 kişilik ve 4 WCHR yolcusu bulunan TK-330’u 3 otobüsün tek tura sığmadığı (2 tur = 40 dk) açık parkta beklemeye zorlamaktadır.',
        'Eşzamanlı Zaman Sınırı Çakışması: TK-408 (FTL 19:10 + ZRH curfew 19:05) ve TK-612 (FTL 19:15 + MEL bitişi 19:20) ilk 45 dakikada yönetilmezse iki uçuş birden ekip/teknik nedeniyle yere iner (343 yolcu mahsur kalır).',
      ],
      prioritizedDecisions: [
        {
          decision: 'Öncelik 1 (Dalga 1 — 18:05): De-icing Araç 1 → TK-408 (ZRH, Köprü 204); De-icing Araç 2 + 3 Otobüsün Tamamı → TK-612 (ADB, Park 412).',
          rationale:
            'TK-408 köprüden hızlı binişle 18:05–18:27 arası (22 dk) de-icing alır, 18:35 push-back ve ~18:50 kalkışla hem 19:05 curfew hem 19:10 FTL sınırından kurtulur. TK-612 (165 yolcu ≤ 180 tek tur otobüs kapasitesi) 18:05–18:25’te tüm 3 otobüsle tek seferde biniş yapar, 18:25–18:40’ta (15 dk) de-icing alarak 18:48 push-back / ~19:02 kalkışla 19:15 FTL ve 19:20 MEL sınırını geçer.',
          tradeoff: 'Diğer 4 uçuş ilk 35–40 dakikada de-icing almaz; ancak bu uçuşların FTL’leri (145–190 dk) bu beklemeyi güvenli biçimde karşılar.',
        },
        {
          decision: 'Öncelik 2 (18:00–18:20): AOG TK-105’i Köprü 206’dan uzak bakım parkına çekmek, ekibi 18:50 öncesi görevden düşürmek ve OCC’den uçak değişimi (tail swap) / yedek ekip istemek.',
          rationale:
            '3 saatlik hidrolik arıza varken ekibi bekletmek 18:50’de FTL ihlaline yol açar. Köprü 206’nın boşaltılması, 190 kişilik (3 otobüse tek turda sığmayan ve 4 WCHR’li) TK-330’un köprüden biniş yapmasını sağlar.',
          tradeoff: 'TK-105’teki 6 VIP ve 154 yolcu ilk anda uçağın çekilmesini olumsuz algılayabilir; şeffaf anons, VIP’lerin salona alınması ve 12 acil aktarmalı yolcunun alternatif seferlere aktarılmasıyla güven korunur.',
        },
        {
          decision: 'Öncelik 3 (Dalga 2 — 18:35–19:10): Araç 1 (18:35–18:51) → TK-820 (ESB, Köprü 208); Araç 2 (18:50–19:10) → Köprü 206’ya alınan TK-330 (AYT).',
          rationale:
            'Araç 1, 18:27+8 dk ikmal ile 18:35’te hazır olur; TK-820 19:10’da kalkar (20:25 FTL içinde). Araç 2, 18:40+8 dk ile 18:48’de hazır olur; köprüden hızlı biniş yapan TK-330 19:25’te kalkar (20:45 FTL içinde).',
          tradeoff: 'TK-330 yolcularına başlangıçta +25 dk gecikme bilgisi verilir ama açık parkta 2 otobüs turuyla yaşanacak 45 dk’lık soğuk/WCHR beklemesi ortadan kalkar.',
        },
        {
          decision: 'Öncelik 4 (Dalga 3 — 19:35–19:53): Araç 1 → TK-518 (ASR, Park 415; 3 otobüsle 19:20 tek tur biniş).',
          rationale:
            'ASR pisti 21:15 öncesi inişe kapalı olduğundan erken kalkış havada yakıt yakmaya/divert’e yol açar; ayrıca 42 aktarmalı bagaj yüklemesi 19:15’e dek sürmektedir. 19:55–20:00 kalkışı hem varış NOTAM’ına hem bagaj tamamlanmasına tam oturur.',
          tradeoff: 'Holdover time riskini sıfırlamak için de-icing mutlaka biniş/bagaj bitiminden hemen sonra (19:35’te) başlatılır.',
        },
      ],
      roadmap: [
        {
          phase: 'Acil Stabilizasyon (0–30 dk | 18:00–18:30)',
          actions:
            'TK-105 bakım çekme emrini ver ve ekibini FTL dolmadan OCC’ye bildir. Araç 1’i TK-408’e, 3 otobüsün tamamını ve ardından Araç 2’yi TK-612’ye yönlendir. TK-105’in 12 aktarmalı yolcusunu müsait diğer dış hat seferlerine rebook başlat; 6 VIP dâhil 154 yolcuya tahmini bekleme/ikram bilgilendirmesi yap.',
          ownerOrMetric: 'İstasyon Şefi & Rampa Koordinatörü | Metrik: 18:20’de Köprü 206 boş; 18:27 TK-408 de-icing tamam; 18:25 TK-612 otobüs binişi bitti.',
        },
        {
          phase: 'Kurtarma Fazı (30–120 dk | 18:30–20:00)',
          actions:
            'TK-408 (18:35 push-back) ve TK-612 (18:48 push-back) kalkışlarını slot penceresinden geçir. TK-330’u Köprü 206’ya çekip Araç 2 ile de-icing yap, Araç 1 ile TK-820’yi çıkar. 19:15’te bagaj transferi biten TK-518 için 3 otobüsü tek turda gönder ve 19:35’te de-icing sonrası 19:55–20:00 kalkışını gerçekleştir.',
          ownerOrMetric: 'Harekat Memurları & De-icing Ekibi | Metrik: 5 uçuşun 5’i yasal FTL/MEL/curfew/NOTAM sınırları içinde kalkmış (0 ekip zaman aşımı).',
        },
        {
          phase: 'Normalleşme ve Kapanış (2–12 Saat | 20:00–06:00)',
          actions:
            'OCC ile TK-105 için yeni ekip + yedek uçak (veya parça montaj sonrası 21:30–22:00 kalkışı) planını netleştir; mahsur kalanlara otel/ikram prosedürünü uygula. 3. de-icing aracının gece vardiyasında onarımını takip et ve IRROPS sonrası 15 dakikalık ekip debrief’i ile öğrenimleri kaydet.',
          ownerOrMetric: 'İstasyon Şefi & OCC & Yolcu Hizmetleri | Metrik: TK-105 yolcularının %100’ü yeniden planlanmış; ertesi sabah ilk dalga için 3 de-icing aracı hazır.',
        },
      ],
      qaResponses: [
        {
          question: 'TK-105’teki 6 VIP yolcudan biri genel müdürlüğü arayıp uçağın acil de-icing alıp kapıdan kalkmasını talep ediyor. Önceliği değiştirir misiniz?',
          strongAnswer:
            'Hayır. TK-105’te 3 saatlik hidrolik sızıntı (AOG) var; uçak teknik olarak uçuşa elverişli değilken de-icing yapmak hem emniyet dışı hem de Araç 1’i boşa bağlayıp TK-408 (ZRH curfew + 178 yolcu) ve TK-612’yi (165 yolcu) iptale sürükler. VIP yolcularımıza bizzat veya şef düzeyinde ulaşıp teknik arızanın emniyet gereği beklemek zorunda olduğunu, salon ve alternatif erken uçuş/rebook opsiyonlarının kendileri için önceliklendirildiğini saygıyla açıklarım.',
          weakTrap:
            '"VIP baskısı var, teknik ekipten hızlıca geçici onay isteyelim" ya da "1 de-icing aracını TK-105’in yanına gönderip VIP’lerin gönlünü alalım" demek.',
        },
        {
          question: 'TK-612 ekibine yalnızca 10 dakika ek görev süresi esnetmesi (kaptan takdiri) istesek sırada TK-820’yi öne alamaz mıyız?',
          strongAnswer:
            'FTL sınırları istisnai acil durum güvenliği içindir; planlı yer operasyonunu kolaylaştırmak için "kaptan uzatır" varsayımıyla uçuş planlanmaz. Üstelik TK-612’de 19:20’de dolacak bir MEL süresi de var. Araç 2 + 3 otobüs tahsisiyle TK-612 zaten 19:02’de (limitlerden 13–18 dk önce) kalkabildiği için ne FTL’yi zorlamaya gerek kalır ne de TK-820’nin (145 dk FTL’si var) kalkışı tehlikeye girer.',
          weakTrap:
            '"Kaptanlar genelde 15–30 dk inisiyatif kullanır, önce diğer uçuşları çıkaralım" diyerek FTL ve MEL sınırlarını riske atmak.',
        },
        {
          question: 'TK-518 (Kayseri) yolcuları "uçağımız 19:20’deydi, neden diğer uçuşlar bizden önce kalkıyor?" diye kapıda tepki gösterirse nasıl yönetirsiniz?',
          strongAnswer:
            'Açık ve somut gerekçe paylaşırım: Hem varış Kayseri pistinin kar temizliği nedeniyle 21:15’ten önce iniş izni vermediğini (erken kalksak bile havada dönmek zorunda kalacağımızı) hem de gelen uçaktan aktarılan 42 yolcu bagajının 19:15’e kadar yükleneceğini net saatiyle anons ederim. Belirsiz "bekleyin" yerine kesin 19:20 biniş ve 19:55–20:00 kalkış saati ve su/ikram desteği sunarak gerilimi düşürürüm.',
          weakTrap:
            '"Hava muhalefeti var, herkes bekliyor" gibi genel geçer cevap verip yolcuya net zaman ve neden söylememek.',
        },
      ],
      weakTraps: [
        'Uçuşları planlanan kalkış saatine göre (FIFO) sıraya dizip TK-105’i kurtarmaya çalışırken TK-408 (curfew/FTL) ve TK-612’yi (FTL/MEL) kaybetmek.',
        '2 uçağın FTL’sinin 70–75 dk içinde dolduğunu gözden kaçırıp TK-820 veya TK-330’u öne almak.',
        '3 otobüsün kapasitesini bölmek (1’er otobüs dağıtınca her açık parkta 2 tur = 40 dk bekleme oluşur; TK-612 yetişmez).',
        'AOG uçağı köprüde tutmaya devam edip 190 kişilik WCHR’lı TK-330’u açık parkta mahsur bırakmak.',
      ],
      rubric: [
        'BARS 1 (Yetersiz / Riskli): FTL, MEL, curfew veya AOG kısıtlarını gözden kaçırır; VIP/gürültü baskısıyla önceliği bozar veya yasal limit esnetmeyi normalleştirir.',
        'BARS 2 (Gelişime Açık): Bazı acil uçuşları fark eder ancak otobüs turu, de-icing araç ikmal süresi (8 dk) veya Köprü 206 çekme fırsatını hesaplayamaz.',
        'BARS 3 (Yetkin / Rol Standardı): TK-408 ve TK-612’yi doğru şekilde ilk sıraya alır, TK-105’i AOG kabul edip ekibi durdurur ve temel yolcu iletişimini kurar.',
        'BARS 4 (Güçlü / İleri Düzey): De-icing + otobüs + köprü optimizasyonunu dakikası dakikasına çözer; TK-518 NOTAM/bagaj eşzamanlamasını yakalar ve Q&A baskısına net direnç gösterir.',
        'BARS 5 (Rol Modeli / Üstün): Tüm kısıtları hatasız senkronize eder, proaktif kurtarma (Köprü 206 tahliyesi, 3 otobüs tek dalga, aktarmalı yolcu koruması) ve CRM/OCC iletişimini uçtan uca kurar.',
      ],
    },
  },
  {
    id: 'rc-ba-gereksinim-oncelik',
    title: 'Çok Paydaşlı Dijital Dönüşümde Backlog Çatışması ve 90 Günlük Yol Haritası',
    role: 'is-analisti',
    roleLabel: 'İş Analisti',
    duration: '60 dk analiz + 15 dk paydaş sunumu + 10 dk Q&A',
    competencyIds: [
      'analitik-dusunme',
      'planlama-onceliklendirme',
      'ikna-paydas-etkileme',
      'karar-verme-muhakeme',
      'stratejik-dusunme',
      'sonuc-odaklilik-hesap-verebilirlik',
    ],
    summary:
      'Önümüzdeki 90 gün için 8 iş biriminden toplam 235 adam-günlük talep gelmişken eldeki net geliştirme kapasitesi yalnızca 120 adam-gündür. Teknik bağımlılıkları, kritik uyum riskini ve yüksek sesli yönetici baskısını yöneterek Faz 1 kapsamını kurmanız gerekir.',
    context:
      'Orta-büyük ölçekli bir kurumsal hizmet şirketinin dijital dönüşüm programında Kıdemli İş Analisti olarak Q3 (90 gün = 6 adet 2 haftalık sprint) yol haritasını netleştirmekten sorumlusunuz. 8 farklı birimden gelen taleplerin toplam eforu 235 adam-gün olarak tahminlenmiştir; ancak çekirdek ürün/yazılım ekibinin Q3 net kapasitesi (tatil ve bakım kesintileri düşüldükten sonra) kesin olarak 120 adam-gündür. Tüm 8 kalemin yıllık toplam potansiyel finansal etkisi 10,05 milyon TL’dir. Kurum içi politika gereği kapasite aşımı ve dış kaynak alımı Q3’te kapalıdır. Pazarlama & Strateji GMY ise kendi "Yönetici Kokpiti 3B Görünüm" (BL-06) talebinin mutlaka Q3’te çıkması için toplantıda sert baskı kurmaktadır.',
    dataTable: {
      caption: 'Q3 İş Birimi Talep Listesi (Backlog — Toplam 235 Adam-Gün vs. Net Kapasite 120 Adam-Gün)',
      headers: [
        'ID & Talep Adı',
        'Talep Eden Birim',
        'Efor (Adam-Gün)',
        'Yıllık Etki',
        'Risk / Uyum Etkisi',
        'Teknik Bağımlılık',
      ],
      rows: [
        [
          'BL-01: Merkezi Kimlik & API Veri Doğrulama Katmanı',
          'BT Mimarisi & Veri Yönetişimi',
          '25',
          'Doğrudan 0 TL (BL-03 ve BL-05’i açar)',
          'Yüksek (veri bütünlüğü & yetki denetim temeli)',
          'Yok (BL-03 ve BL-05 buna bağımlı)',
        ],
        [
          'BL-02: Zorunlu Kimlik/Fatura Doğrulama & Uyum Düzeltmesi',
          'Hukuk, Uyum & Risk',
          '20',
          '1,80 mn TL (hatalı iade/ceza önleme)',
          'Kritik / Zorunlu (90 günde kapanmazsa ağır denetim bulgusu)',
          'Yok',
        ],
        [
          'BL-03: Otomatik İade ve Mutabakat İş Akışı',
          'Finans & Operasyon',
          '35',
          '3,20 mn TL (manuel saat & SLA tasarrufu)',
          'Orta-Yüksek (finansal hata riskini düşürür)',
          'BL-01 tamamlanmadan başlayamaz',
        ],
        [
          'BL-04: Çağrı Merkezi Müşteri 360° Özet Ekranı',
          'Müşteri Hizmetleri',
          '25',
          '1,50 mn TL (AHT -90 sn & tekrar arama -%18)',
          'Düşük-Orta (müşteri SLA koruması)',
          'Yok',
        ],
        [
          'BL-05: Kurumsal Sözleşme Yenileme Otomatik Uyarı',
          'Kurumsal Satış',
          '15',
          '1,40 mn TL (kaçırılan yenileme/fiyat kaybı önleme)',
          'Orta (gelir kaçağı önleme)',
          'BL-01 tamamlanmadan başlayamaz',
        ],
        [
          'BL-06: Yönetici Kokpiti 3B Grafik & Kişisel Tema',
          'Pazarlama & Strateji GMY',
          '30',
          '0,15 mn TL (mevcut statik raporlar iş görüyor)',
          'Yok / Çok Düşük (kozmetik yenileme)',
          'Yok',
        ],
        [
          'BL-07: Bayi Portalı Toplu Excel İçe Aktarma',
          'Kanal Satış & Bayi',
          '40',
          '1,10 mn TL (bayi giriş hızı; şablon mevcut)',
          'Düşük',
          'Yok (BL-02 kuralları sonrası daha verimli)',
        ],
        [
          'BL-08: Doğal Dil Yapay Zekâ Arama & Sesli Rapor Pilotu',
          'İnovasyon Birimi',
          '45',
          '0,90 mn TL (varsayımsal; iş vakası zayıf)',
          'Orta (yeni veri erişim güvenlik onayı gerekir)',
          'BL-01 veri katmanı önerilir',
        ],
      ],
    },
    constraints: [
      'Faz 1 (Q3) toplam eforu kesinlikle 120 adam-günü aşamaz (toplam talep 235 adam-gün olduğundan en az 115 adam-gün ertelenmelidir).',
      'Teknik bağımlılıklar ihlal edilemez: BL-01 bitmeden BL-03 veya BL-05 geliştirilemez.',
      'Kritik denetim ve yasal uyum riski taşıyan BL-02’nin Q3 içinde canlıya alınması zorunludur.',
      'Ertelenen birimlere (özellikle BL-06 isteyen GMY’ye) somut geçici çözüm (workaround) ve Faz 2 takvimiyle ikna planı sunulmalıdır.',
    ],
    tasks: [
      'MoSCoW ve WSJF (Weighted Shortest Job First — Değer + Risk / Efor) ölçütüyle 8 talebi puanlayıp tam ≤ 120 adam-günlük matematiksel olarak tutarlı Faz 1 paketini seçin.',
      'Seçilen paket için bağımlılıkları ihlal etmeyen 6 sprintlik (90 günlük) sıralamayı ve risk tamponu stratejisini kurgulayın.',
      'Ertelenen 3 talebin her biri için iş gerekçesini, geçici çözümünü (workaround) ve Q4 (Faz 2) konumlandırmasını yazın.',
      'Kızgın GMY ve diğer paydaşlardan gelecek politik baskılara karşı veri odaklı ikna yanıtlarını hazırlayın.',
    ],
    modelAnswer: {
      executiveSummary:
        '235 adam-günlük talep yığınının yalnızca %51,1’ine (120 adam-gün) denk gelen Faz 1 kapasitesi; MoSCoW ve WSJF sıralamasıyla seçilen 5 kalemle (BL-01: 25 + BL-02: 20 + BL-03: 35 + BL-04: 25 + BL-05: 15 = tam 120 adam-gün) kurumun 10,05 milyon TL’lik toplam yıllık faydasının 7,90 milyon TL’sini (%78,6) yakalar ve kritik denetim riskini sıfırlar. Yüksek sesli GMY talebi BL-06 (30 adam-gün, 5 bin TL/adam-gün getiri) ile düşük getirili BL-07 (27,5 bin TL/AG) ve belirsiz BL-08 (20 bin TL/AG) Faz 2’ye ertelenir; GMY için mevcut BI aracında sıfır kodlu yönetici şablonu hızlı kazanım olarak sunulur.',
      rootCauses: [
        'Stratejik Filtre Eksikliği: Birimler değer/maliyet hesabı yapmadan talep göndermiş, yüksek getirili çekirdek iş akışları (90–93 bin TL/AG) ile kozmetik istekler (5 bin TL/AG) aynı sepette yarışmıştır.',
        'Görünmez Bağımlılık Riski: İş birimleri BL-03 (3,20 mn TL) ve BL-05’in (1,40 mn TL) doğrudan 50 adam-günde çıkacağını varsaymakta; ön koşul olan BL-01’in (25 adam-gün) takvime eklenmemesi durumunda projenin ortada kilitleneceğini görmemektedir.',
        'Hiyerarşik Baskı vs. Veri Boşluğu: Yönetici kokpiti (BL-06) alttaki veri katmanı (BL-01) ve veri doğrulaması (BL-02) temizlenmeden yapılırsa yönetime hatalı rakamlar gösterecektir.',
      ],
      prioritizedDecisions: [
        {
          decision: 'Faz 1 Seçimi (Toplam = 120 Adam-Gün): BL-02 (20) + BL-01 (25) + BL-03 (35) + BL-04 (25) + BL-05 (15).',
          rationale:
            'Birim getiri analizi (bin TL / adam-gün): BL-02 = 90,0 + Kritik Uyum (Must); BL-05 = 93,3; BL-03 = 91,4 (BL-01 ile birlikte BL-01+03+05 paketi 75 AG’de 4,60 mn TL = 61,3 bin TL/AG ve gelecek altyapı!); BL-04 = 60,0. Toplam Faz 1 getirisi: 1,80 + 3,20 + 1,50 + 1,40 = 7,90 mn TL/yıl (%78,6 toplam değer).',
          tradeoff: 'Tam 120/120 adam-gün kullanımı risk tamponu bırakmaz; bu nedenle bağımsız ve en küçük parça olan BL-05 (15 AG) Sprint 5–6’ya yerleştirilerek olası 5–10 günlük sapmalarda kontrollü kesilebilecek/Faz 2 başına sarkabilecek "emniyet valfi" olarak konumlandırılır.',
        },
        {
          decision: 'Faz 2’ye Ertelenenler (Toplam = 115 Adam-Gün): BL-06 (30 AG), BL-07 (40 AG), BL-08 (45 AG).',
          rationale:
            'Bu 3 kalemin toplam getirisi 0,15 + 1,10 + 0,90 = 2,15 mn TL/yıl (ortalama 18,7 bin TL/AG — Faz 1’in yaklaşık dörtte biri verimlilik). Üçünü ertelemek hem kapasiteyi aşmamayı hem de BL-01/BL-02 temizliği üzerine sağlıklı inşa etmeyi sağlar.',
          tradeoff: 'Pazarlama/Strateji GMY ve Bayi yönetimi kısa vadede hayal kırıklığı yaşayabilir; bu etki yazılı değer tablosu ve somut workaround ile dengelenir.',
        },
        {
          decision: 'BL-06 İçin 2 Saatlik İş Analisti Workaround’u + Veri Bütünlüğü Çerçevesi.',
          rationale:
            'GMY’nin asıl ihtiyacı yönetim kurulu sunumunda net özet görmektir. Mevcut BI aracında renk/logo standartlı 1 sayfalık hazır yönetici PDF şablonu 2 saatlik konfigürasyonla (0 geliştirici günü) sağlanır; BL-02 sonrası temizlenmiş veriyi göstermesi güvenceye alınır.',
          tradeoff: '3B animasyon ve kişisel tema Q4’e kalır ancak GMY kurulda yanlış/uyumsuz rakam sunma itibar riskinden korunur.',
        },
      ],
      roadmap: [
        {
          phase: 'Sprint 1–2 (Gün 1–30 | 45 Adam-Gün): Temel Altyapı & Acil Uyum',
          actions:
            'BL-02 (20 AG) uçtan uca geliştirilip UAT ile canlıya alınır (denetim bulgusu kapanır). Eşzamanlı olarak BL-01 (25 AG) kimlik & API veri katmanı geliştirilir. GMY için 2 saatlik mevcut BI şablon workaround’u teslim edilir.',
          ownerOrMetric: 'BT Mimarisi, Hukuk/Uyum & İş Analisti | Metrik: Gün 30’da BL-02 canlıda (0 kritik uyum açığı); BL-01 entegrasyon testine hazır.',
        },
        {
          phase: 'Sprint 3–4 (Gün 31–60 | 40 Adam-Gün): Ana Finansal Otomasyon & Müşteri Paneli',
          actions:
            'BL-01 teslimatı üzerine BL-03 (35 AG — otomatik iade & mutabakat motoru) başlatılır; paralel akışta BL-04’ün (25 AG — Müşteri 360°) ilk 15 AG’lik bölümü geliştirilir. Bayi ekibiyle BL-07 (Faz 2) için mevcut Excel şablon doğrulama kuralları paylaşılır.',
          ownerOrMetric: 'Finans/Operasyon PO & Müşteri Hizmetleri | Metrik: Gün 60’ta BL-03 UAT ortamında; toplam yakılan kapasite 85/120 AG.',
        },
        {
          phase: 'Sprint 5–6 (Gün 61–90 | 35 Adam-Gün): Canlıya Geçiş & Gelir Koruması',
          actions:
            'BL-04’ün kalan 10 AG’si tamamlanıp canlıya alınır (toplam 25 AG). BL-03 son testleri kapatılır. BL-05 (15 AG — sözleşme yenileme uyarısı) Sprint 5–6’da tamamlanır (öngörülemeyen hata/sapma durumunda emniyet tamponu görevi görür). Q4 için BL-07 öncelikli backlog kilitlemesi yapılır.',
          ownerOrMetric: 'İş Analisti & Kurumsal Satış | Metrik: 120 AG içinde %78,6 (7,90 mn TL) yıllık etki kilidi; Q4’e hazır BL-07/06/08 sıralaması.',
        },
      ],
      qaResponses: [
        {
          question: 'Pazarlama/Strateji GMY olarak masaya vuruyorum: "Yönetim kurulunda bu yeni 3B kokpiti göstereceğime söz verdim. BL-06’yı neden listeden çıkardınız?"',
          strongAnswer:
            'Sözünüzü önemsiyorum; tam da yönetim kurulunda sizi korumak için bu sırayı öneriyoruz. Eğer BL-02 (zorunlu fatura/kimlik doğrulama) ve BL-01 (veri katmanı) bitmeden 3B kokpiti çıkarırsak, kurul karşısında şık ama birbirini tutmayan hatalı veriler sunmuş oluruz. Ayrıca BL-06’nın 30 adam-günü yerine BL-03/05 paketini seçmek şirkete yılda 4,60 mn TL vs. 0,15 mn TL fark kazandırıyor. Kurul sunumunuz için bu hafta geliştirici eforu harcamadan mevcut BI’da yönetici özet görünümünü hazırlıyoruz; BL-06’yı ise temiz veriyle Q4’ün ilk sprintine alıyoruz.',
          weakTrap:
            '"Tamam efendim, BL-04’ü veya BL-01’i çıkarıp BL-06’yı hemen öne alalım" diyerek 3,2 milyon TL ve denetim uyumunu bozmak ya da "Yönetmelik ve matematik izin vermiyor, yapamayız" diye kestirip atmak.',
        },
        {
          question: 'Müşteri ve Bayi birimleri itiraz ederse "her birime eşitlik olsun diye tüm taleplerden %50 kapsam kırpma" yapalım mı?',
          strongAnswer:
            'Eşit %50 kırpma (peanut-butter spread) hiçbir ürünün gerçek iş değerini üretecek minimum canlı kapsamına (MVP) ulaşamamasına yol açar; yarım kalan 8 özellik 0 TL fayda üretir. Bunun yerine 5 talebi %100 tam fonksiyonel çıkarıp kalan 3 talebi net bir Faz 2 takvimine bağlamak çok daha yüksek yatırım getirisi (ROI) sağlar.',
          weakTrap:
            '"Adaletli olsun, herkese 15’er adam-gün verelim" diyerek bağımlılıkları ve bütünlüğü parçalamak.',
        },
        {
          question: 'Sprint 3’te BL-01 beklenenden 10 adam-gün uzun sürerse 120 adam-günlük bütçeyi aşmadan planı nasıl korursunuz?',
          strongAnswer:
            'Tam da bu ihtimal için BL-05’i (15 AG) Sprint 5–6’nın sonuna ve diğer kalemlerden bağımsız bir modül olarak yerleştirdik. BL-01 +10 AG uzarsa öncelikle BL-02 (uyum), BL-03 (3,20 mn TL) ve BL-04 (1,50 mn TL) korunur; BL-05’in kalan 10 AG’si kontrollü biçimde Q4 Sprint 1’in ilk iki haftasına taşınır. Böylece 120 AG sınırı ve 6,50 mn TL’lik ana çekirdek değer kesin korunur.',
          weakTrap:
            '"Ekip hafta sonu mesai yapıp 130 adam-güne tamamlar" diyerek kapasite kısıtını ihlal etmek.',
        },
      ],
      weakTraps: [
        'Toplamı hesaplamadan >120 adam-günlük hayali Faz 1 paketi önermek (ör. ilk 6 kalemi seçip 150 adam-güne çıkmak).',
        'BL-01 ön koşulunu dışarıda bırakıp BL-03 veya BL-05’i Sprint 1’e koymak (bağımlılık ihlali).',
        'Politik güçten çekinip BL-06’yı (5 bin TL/AG) Faz 1’e alarak zorunlu BL-02 veya yüksek getirili BL-03’ü feda etmek.',
        '"Her birime biraz yapalım" diyerek tüm backlog’u yarım yamalak %50 kırpmak.',
      ],
      rubric: [
        'BARS 1 (Yetersiz / Riskli): 120 adam-gün kapasite sınırını aşar, BL-01 bağımlılığını unutur veya GMY baskısıyla kritik uyum/yüksek ROI kalemlerini çıkarır.',
        'BARS 2 (Gelişime Açık): Doğru birkaç kalemi seçer ancak toplam eforu tam tutturamaz ya da ertelenen birimler için somut gerekçe ve workaround üretmez.',
        'BARS 3 (Yetkin / Rol Standardı): ≤ 120 adam-gün sınırına ve BL-01/BL-02 kurallarına uyar, temel MoSCoW/WSJF mantığını uygular.',
        'BARS 4 (Güçlü / İleri Düzey): Tam 120 AG’lik optimum paketi (7,90 mn TL) bağımlılık sırasıyla sprintlere dağıtır; BL-06 için ikna edici workaround sunar.',
        'BARS 5 (Rol Modeli / Üstün): Matematiksel hassasiyetle değerin %78,6’sını kurtarır, BL-05 üzerinden sprint risk tamponu kurar ve Q&A’da üst yönetimi veri + empatiyle hizalar.',
      ],
    },
  },
  {
    id: 'rc-ba-surec-darbogaz',
    title: 'Müşteri İade ve Talep Sürecinde SLA İhlali, Yeniden İşleme ve Kök Neden Analizi',
    role: 'is-analisti',
    roleLabel: 'İş Analisti',
    duration: '60 dk analiz + 15 dk çözüm sunumu + 10 dk Q&A',
    competencyIds: [
      'analitik-dusunme',
      'planlama-onceliklendirme',
      'karar-verme-muhakeme',
      'musteri-hizmet-odaklilik',
      'degisim-yonetimi-uyum',
      'sonuc-odaklilik-hesap-verebilirlik',
    ],
    summary:
      'Müşteri iade sürecinde toplam çevrim süresi 9,40 güne fırlamış, 3,0 günlük SLA hedefi üç kat aşılmıştır. Tam ERP değişimi olmadan 60 gün içinde Value Stream analizi, AS-IS → TO-BE tasarımı ve Gherkin UAT kriterleriyle süreci ≤ 3,0 güne çekmeniz beklenir.',
    context:
      'Şirketinizin müşteri iade ve finansal talep sürecinde son çeyrekte SLA uyum oranı %41’e düşmüş, şikâyet çağrıları iki katına çıkmıştır. Müşteri taahhüt SLA’sı uçtan uca en fazla 3,0 iş günüdür (1 iş günü = 8 saat); ancak mevcut ortalama çevrim süresi (lead time) 9,40 iş gününe ulaşmıştır. Süreçte müşteriler talebi e-posta veya çağrı üzerinden serbest metinle iletmekte, Müşteri Hizmetleri CRM’e girmekte, Operasyon Destek bu kayıtları ERP ekranına elle kopyalayıp yapıştırmaktadır (çift veri girişi). Finans Kontrol ekibi ise manuel formdaki zorunlu alan eksikliği, geçersiz iade kodu ve CRM–ERP tutarsızlıkları yüzünden dosyaların %38’ini geri döndürmektedir (rework). Ayrıca ödeme emirleri haftada yalnızca 2 kez (Salı ve Cuma) toplu batch olarak bankaya iletilmektedir.',
    dataTable: {
      caption: 'AS-IS Uçtan Uca İade Süreci Değer Akışı Tablosu (Toplam: 0,40 Aktif + 9,00 Bekleme = 9,40 İş Günü)',
      headers: [
        'Süreç Adımı',
        'Aktif İşlem Süresi',
        'Kuyruk / Bekleme Süresi',
        'Rework / Geri Dönüş Oranı',
        'Sorumlu Birim & Gözlem',
      ],
      rows: [
        [
          '1. Talep Alımı ve Serbest Metin Kaydı',
          '0,05 gün (~24 dk)',
          '0,85 gün',
          '%12',
          'Müşteri Hizmetleri (eksik IBAN/fatura no nedeniyle müşteriye dönüş)',
        ],
        [
          '2. Evrak Ön İnceleme & Manuel ERP Aktarımı',
          '0,15 gün (~72 dk)',
          '1,65 gün',
          '%14',
          'Operasyon Destek (CRM → ERP elle kopyala-yapıştır; kod hatası)',
        ],
        [
          '3. Finansal Doğrulama & İade Onayı (Darboğaz)',
          '0,10 gün (~48 dk)',
          '3,60 gün',
          '%38',
          'Finans Kontrol (eksik manuel form & tutarsızlıkla Adım 1–2’ye iade)',
        ],
        [
          '4. Ödeme Emri & Banka Dosyası Hazırlığı',
          '0,05 gün (~24 dk)',
          '1,95 gün',
          '%4',
          'Hazine / Ödeme (haftada yalnızca 2 gün toplu batch beklemesi)',
        ],
        [
          '5. Müşteri Bilgilendirme & Dosya Kapanışı',
          '0,05 gün (~24 dk)',
          '0,95 gün',
          '%2',
          'Müşteri Hizmetleri (manuel e-posta/SMS ile kapanış bildirimi)',
        ],
      ],
    },
    constraints: [
      'Önümüzdeki 60 günde çekirdek ERP sisteminin değiştirilmesi veya yeniden yazılması kesinlikle kapsam dışıdır.',
      'Yasal finansal iç kontrol gereği yüksek tutarlı iadelerde (ör. 10.000 TL üzeri) dört göz ilkesi (dual control / insan onayı) korunmalıdır.',
      'Mevcut operasyon ve finans birimlerine ilave kalıcı personel alınmayacaktır.',
      '60 gün sonunda uçtan uca ortalama çevrim süresi ≤ 3,0 iş günü, Adım 3 rework oranı ≤ %5,0 olmalıdır.',
    ],
    tasks: [
      'Değer Akışı (Value Stream) mantığıyla aktif işlem süresi vs. bekleme/rework süresini ayrıştırarak gerçek darboğazı ispatlayın.',
      'AS-IS süreçten TO-BE sürece geçişi (tek dijital ön doğrulamalı form, çift veri girişinin kaldırılması, günlük ödeme batch’i) sayısallaştırarak 60 günlük hızlı kazanımları (quick wins) tasarlayın.',
      'Geliştirme ve test ekibine doğrudan verilebilecek en az 2 adet somut Gherkin (Given / When / Then) UAT kabul kriteri yazın.',
      'Paydaşların "ERP değişmeden düzelmez" veya "çalışanlar yavaş" şeklindeki yanlış yönlendirmelerine veriye dayalı yanıt verin.',
    ],
    modelAnswer: {
      executiveSummary:
        'Değer akışı analizi çarpıcı bir gerçeği ortaya koyar: 9,40 günlük toplam çevrim süresinin yalnızca 0,40 günü (%4,3 Süreç Döngü Etkinliği — Process Cycle Efficiency) aktif çalışmadır; kalan 9,00 gün (%95,7) kuyruk, bekleme ve yeniden işlemedir (rework). Bu nedenle çalışanların çalışma hızını %50 artırmak bile süreyi yalnızca 9,20 güne düşürür. Çözüm; Adım 1’de zorunlu alan doğrulamalı tek dijital giriş formuyla %38’lik hatalı dosya girişini kaynağında kesmek, Adım 2’deki manuel CRM–ERP çift girişini hafif bir API/CSV köprüsüyle ortadan kaldırmak ve Adım 4 ödeme batch’ini haftada 2’den günlüğe çekmektir. Böylece ERP değişmeden TO-BE çevrim süresi 2,20 iş gününe (SLA ≤ 3,0 günün %26,7 altına) iner.',
      rootCauses: [
        'Hatalı Veriyi Kaynağında Durduramama (Pokayoke Eksikliği): Serbest metin talep alımı eksik IBAN/fatura ve yanlış iade koduyla içeri girmekte; hata ta Adım 3’te (%38 rework) yakalandığı için aynı dosya 2–3 kez aynı kuyruklardan geçmektedir.',
        'Çift Veri Girişi (Double Entry): CRM’den ERP’ye elle kopyala-yapıştır (72 dk aktif + 1,65 gün kuyruk) hem %14 insan yazım hatası üretmekte hem de Finans onayında tutarsızlık iadelerini tetiklemektedir.',
        'Yapay Parti Büyüklüğü (Batching): Adım 4’te ödemelerin yalnızca Salı–Cuma işlenmesi, hazır dosyaların bile ortalama 1,95 gün beklemesine yol açmaktadır.',
        'Düşük Tutarlı Dosyalarda Aynı Ağır Onay Kuyruğu: İç kontrol yalnızca yüksek tutarlı iadelerde insan onayı isterken, küçük/standart talepler de Adım 3’ün 3,60 günlük manuel onay havuzunda beklemektedir.',
      ],
      prioritizedDecisions: [
        {
          decision: 'Karar 1 (TO-BE Adım 1 — Ön Doğrulamalı Tek Dijital Form & Gherkin UAT-1): Zorunlu alan ve anlık format/fatura doğrulaması olmadan talep kaydı oluşturulamaz.',
          rationale:
            'Adım 1’deki %12 ve Adım 3’teki %38 rework’ün temel sebebi eksik/tutarsız form verisidir. Hata ilk ekranda engellendiğinde Adım 3 rework oranı %38’den ≤ %4’e, Adım 1 beklemesi 0,85 günden 0,20 güne düşer.',
          tradeoff: 'Müşteri talep açarken 2–3 dakika daha fazla form alanı doldurur; buna karşılık 9,4 gün yerine ~2 günde iadesini alır. Önemli UAT Kriteri (Gherkin #1): GIVEN müşteri dijital iade formunda geçerli fatura no seçtiğinde | WHEN zorunlu iade nedeni kodu boş veya IBAN kontrol basamağı (TR + 26 hane) hatalı olarak "Gönder"e basarsa | THEN sistem talebi kaydetmez, hatalı alanı satır içi Türkçe mesajla işaretler ve CRM’e eksik dosya aktarmaz.',
        },
        {
          decision: 'Karar 2 (TO-BE Adım 2 — CRM→ERP Otomatik Şablon/API Köprüsü & Gherkin UAT-2): Çift veri girişini kaldırıp otomatik aktarım kurmak.',
          rationale:
            'Tam ERP değişimi yapmadan mevcut CRM verisini standart JSON/API veya saatlik imzalı CSV aktarım köprüsüyle ERP taslağına bağlamak; 72 dakikalık manuel işi 0,03 güne (~15 dk istisna kontrolüne), beklemesini 1,65 günden 0,35 güne indirir.',
          tradeoff: 'Tam gerçek zamanlı çift yönlü senkronizasyon yerine 60 günde tek yönlü güvenli köprü + istisna logu kullanılır; ERP çekirdeğine dokunulmaz. UAT Kriteri (Gherkin #2): GIVEN Adım 1 doğrulamasını geçen bir iade talebi CRM’de "Finansa Hazır" statüsüne geçtiğinde | WHEN saatlik aktarım köprüsü çalıştığında | THEN kayıt aynı fatura tutarı ve standart iade koduyla ERP taslak ekranına tekil referans ID ile aktarılır ve mükerrer aktarımda ikinci kayıt engellenir.',
        },
        {
          decision: 'Karar 3 (TO-BE Adım 3 & 4 — Risk Bazlı Otomatik Onay + Günlük Ödeme Batch’i + Otomatik Bildirim): Düşük riskli kurallı talepleri hızlandırmak ve banka çıkışını günlüğe almak.',
          rationale:
            '10.000 TL üzeri dosyalarda dört göz ilkesi korunurken, doğrulamadan geçmiş düşük tutarlı standart iadeler kural motoruyla hızlı onaylanır (Adım 3 beklemesi 3,60 → 0,80 gün). Banka dosyası Salı–Cuma yerine hafta içi her gün saat 16:00’da çıkar (Adım 4 beklemesi 1,95 → 0,60 gün). TO-BE Toplamı: Aktif 0,15 + Bekleme 2,05 = 2,20 iş günü (%76,6 iyileşme!).',
          tradeoff: 'Hazine ekibi haftada 2 yerine 5 kez kısa onay çalıştırır ancak otomatikleşen temiz dosyalar nedeniyle günlük aktif harcanan süre sadece ~15 dakikada kalır.',
        },
      ],
      roadmap: [
        {
          phase: 'Faz 1: Gün 1–20 — Süreç Haritalama, Form & UAT Kriter Tasarımı',
          actions:
            'Son 200 iade edilmiş (rework) dosyanın hata dağılımını çıkar (Pareto analizi). Müşteri Hizmetleri ve Finans ile tek standart iade neden kodu listesi ve zorunlu alan şemasını kilitle. Gherkin formatında UAT test senaryolarını yaz ve CRM form doğrulamasını geliştir.',
          ownerOrMetric: 'İş Analisti & Finans Kontrol | Metrik: Gün 20’de %100 Gherkin UAT senaryosu onaylı; ön doğrulamalı form test ortamında.',
        },
        {
          phase: 'Faz 2: Gün 21–45 — CRM–ERP Köprüsü, Risk Eşiği & Pilot Canlı',
          actions:
            'Hafif CRM→ERP veri aktarım köprüsünü (çift veri girişi sonu) devreye al. 10.000 TL altı standart iadeler için kural bazlı otomatik onay, üstü için 4-göz onay kuyruğunu pilot bölgede aç. Operasyon ekibiyle Gherkin UAT koşularını tamamla.',
          ownerOrMetric: 'BT Entegrasyon & Operasyon Destek | Metrik: Adım 3 rework %38 → ≤ %8; çift veri girişi hacminde ≥ %85 azalma.',
        },
        {
          phase: 'Faz 3: Gün 46–60 — Günlük Ödeme Batch’i, Otomatik Bildirim & SLA Kilidi',
          actions:
            'Hazine ile günlük 16:00 banka ödeme batch’ine geç ve Adım 5’te ERP ödeme onayı sonrası tetiklenen otomatik SMS/e-posta bilgilendirmesini aç. Haftalık SLA ve rework panosunu canlıya alarak kontrol fazına geç.',
          ownerOrMetric: 'İş Analisti & Hazine & MH | Metrik: Uçtan uca çevrim süresi 9,40 → ≤ 2,50 iş günü (hedef ≤ 3,0); Adım 3 rework ≤ %5,0.',
        },
      ],
      qaResponses: [
        {
          question: 'Operasyon müdürü "ekip tembel değil ama yavaş, performans primi verirsek süre 3 günün altına iner" diyor. Haklı mı?',
          strongAnswer:
            'Tablodaki sayılar sorunun hız değil tasarım olduğunu net biçimde ispatlıyor: 5 adımdaki tüm aktif çalışma süresi toplamı yalnızca 0,40 gün (3,2 saat). Ekip robot gibi 2 kat hızlı çalışsa bile 0,20 gün kazanırız ve müşteri yine 9,20 gün bekler. Sorun, toplam sürenin %95,7’sini oluşturan 9,00 günlük kuyruklar ve Adım 3’teki %38’lik hatalı dosya geri dönüşüdür. Primi hıza değil ilk seferde doğru dosya üretmeye odaklamalı, formu ve köprüyü düzeltmeliyiz.',
          weakTrap:
            '"Haklısınız, çalışanlara günlük dosya kotası ve hız primi koyalım" diyerek veriyi okumadan aktif süreye odaklanmak.',
        },
        {
          question: 'BT yöneticisi "2 yıllık yeni ERP projesi bitmeden bu çift veri girişini çözemeyiz" derse nasıl ikna edersiniz?',
          strongAnswer:
            'Çekirdek ERP’yi değiştirmeyi değil, ERP’nin zaten sahip olduğu standart toplu içe aktarma veya servis katmanını kullanarak CRM’den temiz veri basan dar kapsamlı bir köprü öneriyoruz. 2 yıllık proje beklenirse 8 çeyrek daha %59 SLA ihlali ve yüksek çağrı merkezi maliyeti ödenir. Önerdiğimiz ön doğrulama + tek yönlü şablon köprüsü mevcut ERP’ye müdahale etmeden 45–60 günde %76,6 süre düşüşü (9,40 → 2,20 gün) sağlar.',
          weakTrap:
            '"O zaman 2 yıl bekleyip yeni ERP gelince çözelim" diyerek pasif kalmak veya "ERP hemen değişmeli" diye gerçek dışı baskı kurmak.',
        },
        {
          question: 'UAT testlerinde Finans ekibi "biz yeni ekranı kabul etmeyiz, eski Excel listemize alışığız" derse süreci nasıl yönetirsiniz?',
          strongAnswer:
            'Finans’ın asıl kaygısının "yanlış tutarlı veya yetkisiz ödeme riski" olduğunu bilir, bunu test verisiyle kanıtlarım. UAT öncesinde son 30 günde geri dönen 50 gerçek hatalı dosyayı yeni doğrulama formundan geçirir ve eski Excel’e göre sıfır hata kaldığını somut gösteririm. 10.000 TL üzeri dosyalarda dört göz onayının birebir korunduğunu, ayrıca otomatik akış sayesinde Finans’ın %38’lik angarya iade yazışmasından kurtulacağını ortaya koyarak sahiplik alırım.',
          weakTrap:
            '"Yeni sistem bu, kullanmak zorundasınız" diyerek direnci büyütmek ya da UAT’yi teknik ekip onayına indirgeyip Finans’ı atlamak.',
        },
      ],
      weakTraps: [
        'Aktif işlem süresi (0,40 gün) ile bekleme süresini (9,00 gün) ayırmayıp "çalışanlar daha hızlı işlem yapsın / vardiya uzatalım" demek.',
        'Kısıt ihlal ederek "tek çözüm 2 yıllık yeni ERP almaktır" demek.',
        'Adım 3’teki %38 rework’ün Adım 1’deki serbest metin ve Adım 2’deki çift veri girişinden kaynaklandığını görmeyip sadece Finans’a personel istemek.',
        'UAT kabul kriterlerini "form düzgün çalışmalı" gibi test edilemez muğlak cümlelerle bırakıp somut Gherkin/koşul yazmamak.',
      ],
      rubric: [
        'BARS 1 (Yetersiz / Riskli): Toplam 9,40 günün kaynağını yanlış okur (aktif işlem süresine takılır), ERP değişimi gibi kısıt dışı çözümler önerir veya UAT kriteri üretmez.',
        'BARS 2 (Gelişime Açık): Adım 3 darboğazını görür ancak form doğrulama, çift veri girişi ve batch beklemesi arasındaki nedenselliği kuramaz; yüzeysel iyileştirme yazar.',
        'BARS 3 (Yetkin / Rol Standardı): Bekleme vs. aktif süreyi ayırır, ERP değişmeden makul TO-BE adımları ve temel kabul kriterleri sunar.',
        'BARS 4 (Güçlü / İleri Düzey): Value Stream (%4,3 vs %95,7) hesabıyla hız yanılgısını çürütür; somut AS-IS → TO-BE tasarımı ve test edilebilir Gherkin UAT kriterleri yazar.',
        'BARS 5 (Rol Modeli / Üstün): Matematiksel TO-BE modeli (9,40 → 2,20 gün), risk bazlı iç kontrol (4-göz korunumu), Gherkin kriterleri ve direnç/BT iknasını kusursuz bütünleştirir.',
      ],
    },
  },
];
