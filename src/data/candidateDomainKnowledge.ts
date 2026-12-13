import type {
  AviationQuizQuestion,
  AviationQuizTopic,
  DelayCodeItem,
  StationProcessCard,
} from './types';

export const DOMAIN_TRANSPARENCY_NOTE =
  'Bu modüldeki içerik uluslararası kabul görmüş genel havacılık operasyon kavramlarına dayanır. Gecikme kodlarının alt kırılımları, yolcu bakım/tazminat eşikleri, check-in ve kapı kapanış dakikaları ile yetki limitleri ilgili havayolunun operasyon el kitabı (OM/GOM) ve ev sahibi ülkenin yürürlükteki mevzuatına göre değişiklik gösterebilir; sahada her zaman güncel şirket prosedürü ve yerel düzenlemeler esas alınır.';

export const AVIATION_QUIZ_TOPICS: { id: AviationQuizTopic; label: string }[] = [
  { id: 'aoc-ag', label: 'AOC ve Ağ Koordinasyonu' },
  { id: 'rampa-emniyet', label: 'Rampa Emniyeti ve SMS' },
  { id: 'yolcu-irrops', label: 'Yolcu Hizmetleri ve IRROPS' },
  { id: 'gha-paydas', label: 'Yer Hizmetleri (SGHA/SLA)' },
  { id: 'liderlik-kriz', label: 'İstasyon Liderliği ve Kriz' },
];

export const aviationQuizQuestions: AviationQuizQuestion[] = [
  // =========================================================================
  // 1. AOC ve Ağ Koordinasyonu (6 soru)
  // =========================================================================
  {
    id: 'q-aoc-01',
    topic: 'aoc-ag',
    topicLabel: 'AOC ve Ağ Koordinasyonu',
    question:
      'Günlük istasyon operasyonlarında geçen "AOC ile koordinasyon" ifadesindeki AOC birincil olarak hangi yapıyı ifade eder ve ikinci anlamından nasıl ayrılır?',
    options: [
      'Birincil olarak 7/24 uçuş ağını yöneten Operasyon Kontrol Merkezi (Airline Operations Control / OCC); ikinci anlamı ise sivil havacılık otoritesinin verdiği Hava Aracı İşletme Ruhsatı (Air Operator Certificate) belgesidir.',
      'Yalnızca uçak bakım tesislerinin kalite denetiminden sorumlu yerel mühendislik kuruludur; başka bir anlamı yoktur.',
      'Sadece havalimanı gümrük ve pasaport polislerinin ortak koordinasyon ofisini tanımlar.',
      'Yalnızca kabin ekibinin yolcu ikram siparişlerini onayladığı ticari planlama birimidir.',
    ],
    correctIndex: 0,
    explanation:
      'Havacılıkta AOC bağlama göre iki temel anlam taşır: günlük operasyonda uçuş takibi, slot, ekip ve aksaklık yönetimini yürüten Airline Operations Control (OCC/AOC); ruhsatlandırma ve denetim bağlamında ise Air Operator Certificate (İşletme Ruhsatı).',
  },
  {
    id: 'q-aoc-02',
    topic: 'aoc-ag',
    topicLabel: 'AOC ve Ağ Koordinasyonu',
    question:
      'Uluslararası havacılık performans ölçümlerinde yaygın kullanılan OTP "D-15" metriği neyi ifade eder?',
    options: [
      'Uçağın iniş pistine teker koyduktan sonraki ilk 15 dakika içinde bagajın terminale ulaşmasını',
      'Uçağın planlanan kalkış saatinden (STD) itibaren 15 dakika içinde park pozisyonundan takoz çekerek ayrılmasını (off-blocks); iptal edilen seferlerin zamanında sayılmamasını',
      'Check-in kontuarlarının kalkıştan en az 15 dakika önce açılmasını',
      'Uçuşun yalnızca hava sahası kısıtı olmadığında zamanında kabul edilmesini',
    ],
    correctIndex: 1,
    explanation:
      'OTP (On-Time Performance) için küresel sektör standardı olan D-15, seferin tarifeli kalkış saatinden (STD) en fazla 15 dakika sapma ile takoz çekmesini (off-blocks) ölçer; iptal edilen uçuşlar zamanında gerçekleşmiş sayılmaz.',
  },
  {
    id: 'q-aoc-03',
    topic: 'aoc-ag',
    topicLabel: 'AOC ve Ağ Koordinasyonu',
    question:
      'Hava trafik akış yönetiminde (ATFM) bir uçuşa CTOT (Calculated Take-Off Time) atandığında standart kalkış tolerans penceresi ve erken hazır olma durumu nasıl yönetilir?',
    options: [
      'CTOT yalnızca tavsiye niteliğindedir; uçak hazır olduğunda bildirim yapmadan kalkabilir.',
      'Uçak yalnızca CTOT saatinden sonraki 30 dakika içinde kalkış yapabilir; erken kalkış mümkün değildir.',
      'Standart tolerans penceresi genellikle -5 / +10 dakikadır; uçak erken hazırsa ilgili prosedürle (erken hazır mesajı / REA veya A-CDM güncellemeleri) slot iyileştirme talebi iletilir.',
      'CTOT kısıtı varsa yolcu binişi ve yükleme durdurulup yeni uçuş planı iptal edilir.',
    ],
    correctIndex: 2,
    explanation:
      'ATFM tarafından verilen CTOT kalkış penceresi (-5 / +10 dk) kritik bir disiplindir. Pencere kaçırılırsa uçuş daha ileri bir slota düşebilir; operasyon erken tamamlanabiliyorsa AOC/ATC koordinasyonuyla slot iyileştirme mekanizmaları değerlendirilir.',
  },
  {
    id: 'q-aoc-04',
    topic: 'aoc-ag',
    topicLabel: 'AOC ve Ağ Koordinasyonu',
    question:
      'Yurt dışı bir uç istasyonda (outstation) öngörülen 25 dakikalık bir kalkış gecikmesinin AOC/OCC ile gecikme kesinleşmeden önce erken paylaşılmasının temel nedeni nedir?',
    options: [
      'Yalnızca istasyonun aylık raporlama puanını otomatik olarak yükseltmek için',
      'Gecikme nedenini hava durumu koduna çevirerek yer hizmetlerini sorumluluktan kurtarmak için',
      'Kaptan pilotun uçuş rotasını istasyon ofisine devretmesini sağlamak için',
      'Ana merkezdeki (hub) bağlantılı yolcular, sonraki uçak rotasyonu (reaksiyoner etki), kapı/slot planı ve ekip görev süresi limitleri (FTL) için ağ genelinde zamanında önlem alınabilmesi için',
    ],
    correctIndex: 3,
    explanation:
      'Merkez-çevre (hub-and-spoke) ağ yapısında tek bir uç istasyondaki sapma, merkezdeki onlarca bağlantıyı ve aynı uçağın gün içi sonraki bacaklarını zincirleme etkiler. Erken ve gerçekçi tahmini kalkış süresi (ETD) bildirimi AOC’nin kurtarma seçeneklerini korur.',
  },
  {
    id: 'q-aoc-05',
    topic: 'aoc-ag',
    topicLabel: 'AOC ve Ağ Koordinasyonu',
    question:
      'Yoğun ve koordineli (Seviye 3) havalimanlarında stratejik sezonluk havalimanı slotlarının bir sonraki eşdeğer sezonda korunması hangi uluslararası temel kurala dayanır?',
    options: [
      'İlk gelen ilk alır (First-come, first-served) günlük kuralına',
      'Kullan ya da kaybet ("use it or lose it" — yaygın %80/%20) kuralına göre tahsis edilen slot serisinin belirlenen oranda fiilen kullanılmasına',
      'Yalnızca geniş gövdeli uçakların slot hakkı taşıması ilkesine',
      'İstasyon yöneticisinin her hafta havalimanı otoritesine sözlü bildirim yapmasına',
    ],
    correctIndex: 1,
    explanation:
      'Uluslararası havalimanı slot kılavuzları (IATA WASG) çerçevesinde Seviye 3 koordineli havalimanlarında tarihsel slot haklarının korunması için serinin belirlenen kullanım eşiğinde (genel kural olarak %80) icra edilmesi gerekir.',
  },
  {
    id: 'q-aoc-06',
    topic: 'aoc-ag',
    topicLabel: 'AOC ve Ağ Koordinasyonu',
    question:
      'Uzayan bir yer operasyonunda uçuş ekibinin yasal görev süresi sınırına (FTL) yaklaştığı fark edildiğinde istasyon sorumlusu nasıl hareket etmelidir?',
    options: [
      'Uçuşun iptal olmaması için kaptandan görev süresi sınırını aşarak kalkış yapmasını talep etmelidir.',
      'FTL konusu yalnızca ekip planlamayı ilgilendirdiği için turnaround bitene kadar bekleme pozisyonunda kalmalıdır.',
      'Durumu vakit kaybetmeden AOC/ekip planlama ile paylaşmalı, kritik yoldaki gecikme kalemlerini hızlandırıp ekip değişimi, slot revizyonu veya geceleme alternatiflerinin erken değerlendirilmesini sağlamalıdır.',
      'Yolcuları bilgilendirmeden kapı kapanış saatini manuel olarak 45 dakika ileri almalıdır.',
    ],
    correctIndex: 2,
    explanation:
      'Uçuş ekibi görev ve dinlenme süreleri (FTL) yasal emniyet sınırlarıdır ve ticari baskıyla esnetilemez. İstasyon şefi FTL riskini erken görerek AOC ile eşgüdüm içinde gerçekçi operasyon ve yolcu planı kurar.',
  },

  // =========================================================================
  // 2. Rampa Emniyeti ve SMS (6 soru)
  // =========================================================================
  {
    id: 'q-rampa-01',
    topic: 'rampa-emniyet',
    topicLabel: 'Rampa Emniyeti ve SMS',
    question:
      'Park pozisyonuna yanaşan bir uçağa yer destek ekipmanlarının (GSE) yaklaşabilmesi için aşağıdaki emniyet koşullarından hangisi eksiksiz sağlanmalıdır?',
    options: [
      'Uçağın ön tekeri durur durmaz motorlar çalışırken konveyör ve merdiven yaklaştırılabilir.',
      'Uçak tamamen durmalı, motorlar kapatılmalı, anti-collision (beacon) ışığı sönmeli ve takozlar (chocks) yerleştirilmelidir.',
      'Yalnızca kabin amirinin el işareti vermesi ekipman yaklaşımı için yeterlidir.',
      'Sadece yakıt aracı dışındaki ekipmanlar beacon ışığı yanarken uçağa yanaşabilir.',
    ],
    correctIndex: 1,
    explanation:
      'IATA IGOM ve temel rampa emniyeti kurallarına göre motorlar durmadan, anti-collision/beacon ışığı sönmeden ve takozlar konulmadan uçağa personel veya ekipman yaklaşması ciddi emniyet ihlalidir.',
  },
  {
    id: 'q-rampa-02',
    topic: 'rampa-emniyet',
    topicLabel: 'Rampa Emniyeti ve SMS',
    question:
      'Rampa operasyonlarında "FOD (Foreign Object Debris) yürüyüşü" neden ve ne zaman yapılır?',
    options: [
      'Yalnızca kış aylarında kar kalınlığını ölçmek için haftada bir yapılır.',
      'Sadece bagaj kaybı yaşandığında terminal içinde yapılan bir envanter sayımıdır.',
      'Uçağın varışından ve kalkışından önce park pozisyonundaki gevşek vida, plastik, metal veya yabancı cisimleri tespit edip temizleyerek motor emişi ve gövde/lastik hasarını önlemek için yapılır.',
      'Yalnızca havalimanı denetçileri istasyona geldiğinde yapılan sembolik bir kontroldür.',
    ],
    correctIndex: 2,
    explanation:
      'Park sahasındaki en küçük yabancı cisim (FOD) dahi jet motorlarına emildiğinde ağır emniyet riski ve yüksek maliyetli hasar doğurabilir; bu nedenle her uçak karşılaması ve uğurlaması öncesi FOD kontrolü standarttır.',
  },
  {
    id: 'q-rampa-03',
    topic: 'rampa-emniyet',
    topicLabel: 'Rampa Emniyeti ve SMS',
    question:
      'Emniyet Yönetim Sistemi (SMS) içindeki "Adil Kültür (Just Culture)" yaklaşımını en doğru tanımlayan ifade hangisidir?',
    options: [
      'Emniyet olaylarında hiçbir koşulda sorumluluk aranmaması ve kuralların esnek yorumlanmasıdır.',
      'Her türlü hata veya gecikmede çalışana doğrudan disiplin cezası uygulanmasıdır.',
      'Ramak kala olayların kurum itibarını korumak için yalnızca sözlü konuşulup kayıt altına alınmamasıdır.',
      'Kasıtsız insan hatalarının ve ramak kala (near-miss) bildirimlerinin cezalandırılmadan öğrenme amacıyla raporlanmasını teşvik ederken; kasıtlı kural ihlali, gizleme ve ağır ihmal için net sorumluluk sınırı çizilmesidir.',
    ],
    correctIndex: 3,
    explanation:
      'Adil Kültür, çalışanların korkmadan tehlike ve ramak kala bildirmesiyle sistem açıklarını görünür kılar; ancak "sıfır hesap verebilirlik" değildir—bilinçli ihlal ve pervasız davranış ile insan hatası arasında net ayrım yapar.',
  },
  {
    id: 'q-rampa-04',
    topic: 'rampa-emniyet',
    topicLabel: 'Rampa Emniyeti ve SMS',
    question:
      'Ağırlık ve denge (Weight & Balance) sürecinde LIR, Loadsheet ve LMC arasındaki operasyonel ilişki hangisinde doğru verilmiştir?',
    options: [
      'LIR yükleme planını ramp ekibine iletir; nihai ağırlık-denge Loadsheet ile kaptana sunulur ve son dakika değişiklikleri (LMC) belirlenen limitleri aşarsa yeni Loadsheet düzenlenmeden kalkış yapılamaz.',
      'LMC yalnızca ikram eksiklerini takip eder; uçağın ağırlık merkezi (CG) hesabını etkilemez.',
      'Loadsheet uçuş kalktıktan sonra merkeze gönderilen istatistiksel bir finans formudur.',
      'LIR yalnızca kargo uçaklarında kullanılır; yolcu uçaklarında ramp ekibi bagajları serbestçe dağıtır.',
    ],
    correctIndex: 0,
    explanation:
      'Doğru ağırlık ve ağırlık merkezi (%MAC) uçuş emniyetinin temel şartıdır. LIR’e uygun yükleme yapılır, fiili yük Loadsheet ile doğrulanır ve şirket limitini aşan her son dakika değişikliği (LMC) Loadsheet yenilenmesini zorunlu kılar.',
  },
  {
    id: 'q-rampa-05',
    topic: 'rampa-emniyet',
    topicLabel: 'Rampa Emniyeti ve SMS',
    question:
      'Tehlikeli maddeler (Dangerous Goods) ve özel yüklerin taşınmasında NOTOC (Notification to Captain) belgesinin temel amacı nedir?',
    options: [
      'Yolcuların kabin içi yemek tercihlerini kabin ekibine bildirmek',
      'Havalimanı yakıt tedarikçisine ödeme onayı vermek',
      'Sadece gecikme kodlarını havalimanı otoritesine raporlamak',
      'Uçağa yüklenen tehlikeli maddelerin ve belirli özel yüklerin niteliğini, miktarını ve tam ambar konumunu kaptan pilota uçuş öncesi yazılı olarak bildirmek',
    ],
    correctIndex: 3,
    explanation:
      'Uçuş sırasında olası bir acil durumda kaptanın ve acil müdahale ekiplerinin uçakta hangi tehlikeli maddenin nerede bulunduğunu bilmesi hayati önem taşır; bu bilgi NOTOC ile doğrulanır.',
  },
  {
    id: 'q-rampa-06',
    topic: 'rampa-emniyet',
    topicLabel: 'Rampa Emniyeti ve SMS',
    question:
      'Kalkışa 4 dakika kala kargo ambarında bir ULD kilidinin hasarlı olduğu veya uçak gövdesine ekipman temas şüphesi bulunduğu bildirildiğinde istasyon şefi ne yapmalıdır?',
    options: [
      'OTP baskısına rağmen "Stop Work" ilkesiyle operasyonu derhal durdurmalı, yetkili teknik ekibin incelemesini sağlamalı, AOC’yi bilgilendirmeli ve olayı SMS üzerinden raporlamalıdır.',
      'D-15 hedefini korumak için gözle bakıp sorun görünmüyorsa uçağı kaldırmalıdır.',
      'Kaptanı endişelendirmemek için bilgiyi varış istasyonuna e-posta ile iletip kalkışa onay vermelidir.',
      'Yalnızca yer hizmeti personelini sözlü uyarıp herhangi bir kayıt açmadan süreci kapatmalıdır.',
    ],
    correctIndex: 0,
    explanation:
      'Emniyet her türlü ticari hedef ve OTP baskısının üzerindedir. Potansiyel gövde teması veya yükleme kilidi arızası mutlaka yetkili teknik değerlendirme gerektirir ve SMS kayıt disipliniyle raporlanır.',
  },

  // =========================================================================
  // 3. Yolcu Hizmetleri ve IRROPS (6 soru)
  // =========================================================================
  {
    id: 'q-yolcu-01',
    topic: 'yolcu-irrops',
    topicLabel: 'Yolcu Hizmetleri ve IRROPS',
    question:
      'Şiddetli hava durumu veya hava trafik kısıtı gibi havayolu kontrolü dışındaki olağanüstü bir nedenle uzun süreli IRROPS gecikmesi yaşandığında istasyonun yolculara yönelik yaklaşımı nasıl olmalıdır?',
    options: [
      'Olağanüstü hal olduğu için hiçbir bilgilendirme veya ikram desteği sunmadan yolcuları bekletmelidir.',
      'Yalnızca yüksek kabin sınıfındaki yolculara otel ve ikram sağlayıp diğer yolcuları terminale yönlendirmelidir.',
      'Nakdi tazminat doğmasa dahi ilgili mevzuat ve şirket el kitabı çerçevesinde şeffaf bilgilendirme, iletişim ve temel bakım (ikram/gerektiğinde konaklama ve ulaşım) süreçlerini proaktif yürütmelidir.',
      'Tüm yolculara doğrudan nakit tazminat ödeyip uçuşu tek taraflı iptal etmelidir.',
    ],
    correctIndex: 2,
    explanation:
      'Uluslararası yolcu hakları çerçevelerinin genel ilkesi gereği olağanüstü haller maddi tazminat yükümlülüğünü kaldırabilse de yolcuyu bilgilendirme ve temel bakım (care) sorumluluğu devam eder; kesin eşikler yerel mevzuat ve şirket prosedüründen teyit edilir.',
  },
  {
    id: 'q-yolcu-02',
    topic: 'yolcu-irrops',
    topicLabel: 'Yolcu Hizmetleri ve IRROPS',
    question:
      'Varış istasyonunda bagajı gelmeyen veya hasarlı teslim edilen bir yolcu için açılan PIR (Property Irregularity Report) ve WorldTracer sisteminin temel işlevi nedir?',
    options: [
      'Yalnızca uçak içi kabin arızalarını teknik ekibe bildirmek',
      'Yolcunun pasaport ve vize geçerliliğini sınır polisine onaylatmak',
      'Gecikme kodlarını havalimanı slot koordinatörüne aktarmak',
      'Aksayan bagajı standart dosya referansıyla kayıt altına alarak küresel havayolu/havalimanı ağında eşleştirme, izleme ve yolcuya teslim sürecini yönetmek',
    ],
    correctIndex: 3,
    explanation:
      'WorldTracer, kayıp/geciken (AHL), bulunan/sahipsiz (OHD) ve hasarlı (DPR) bagajların küresel düzeyde taranmasını ve PIR referansı üzerinden yolcuyla şeffaf biçimde takip edilmesini sağlar.',
  },
  {
    id: 'q-yolcu-03',
    topic: 'yolcu-irrops',
    topicLabel: 'Yolcu Hizmetleri ve IRROPS',
    question:
      'Check-in sırasında bagajını teslim eden bir yolcu biniş kapısına gelmezse (no-show), havacılık güvenliği açısından hangi işlem zorunludur?',
    options: [
      'Bagaj eşleştirme sistemi (BRS) üzerinden bagajın konumu tespit edilmeli ve yolcunun uçağa binmediği kesinleştiğinde bagajı uçaktan indirilmeden kalkış yapılmamalıdır.',
      'Uçağın zamanında kalkması için bagaj uçakta bırakılıp varış istasyonuna bilgi verilmelidir.',
      'Bagaj yalnızca yolcu talep ederse bir sonraki gün indirilir.',
      'Kabin ekibi koltuğu boş görünce bagajın uçakta kalmasına onay verebilir.',
    ],
    correctIndex: 0,
    explanation:
      'Yolcu-bagaj mutabakatı (baggage reconciliation) temel havacılık güvenliği kuralıdır; istisnai ve yetkili güvenlik taramasına tabi kargo/rush prosedürleri dışında uçağa binmeyen yolcunun bagajı uçakta taşınamaz.',
  },
  {
    id: 'q-yolcu-04',
    topic: 'yolcu-irrops',
    topicLabel: 'Yolcu Hizmetleri ve IRROPS',
    question:
      'Yurt dışı istasyonlarda "INAD (Inadmissible Passenger)" vakalarını ve buna bağlı geri taşıma/idari yaptırım riskini önlemenin en etkili yolu hangisidir?',
    options: [
      'Belge kontrolünü tamamen varış ülkesindeki sınır polisine bırakmak',
      'Check-in ve biniş kapısında pasaport, vize ve transit kurallarını güncel belge doğrulama sistemi (TIMATIC) üzerinden teyit etmek ve APIS verilerini eksiksiz aktarmak',
      'Yalnızca yolcunun beyanına güvenip pasaport sayfalarını incelememek',
      'Şüpheli belge görüldüğünde yolcuyu uçağa alıp kabin amirine not bırakmak',
    ],
    correctIndex: 1,
    explanation:
      'Geçersiz veya eksik seyahat belgesiyle taşınan yolcu varışta kabul edilmediğinde (INAD) geri taşıma koordinasyonu ve yerel otorite yaptırımları doğabilir; önleyici kontrolün yeri check-in ve kapıdır.',
  },
  {
    id: 'q-yolcu-05',
    topic: 'yolcu-irrops',
    topicLabel: 'Yolcu Hizmetleri ve IRROPS',
    question:
      'Hareket kısıtlılığı bulunan yolcuların (PRM) uçuş operasyonunda yüksek hizmet kalitesi ve zamanında kalkış dengesi nasıl korunur?',
    options: [
      'Uçuş öncesi PRM yardım kodlarını (WCHR/WCHS/WCHC vb.) kontrol edip havalimanı/GHA yardım ekibiyle önceden saat teyidi yaparak, öncelikli biniş ve varış aktarma bildirimlerini zamanında koordine ederek',
      'PRM yolcuları genel biniş tamamen bittikten son saniyede uçağa çağırarak',
      'PRM yolcunun özel ekipmanını kontrol etmeden standart yolcu akışına bırakarak',
      'Yardım talebi gecikirse yolcuyu bir sonraki sefere otomatik aktararak',
    ],
    correctIndex: 0,
    explanation:
      'PRM yolculara kesintisiz ve saygılı destek hem etik hem yasal yükümlülüktür. Ön planlama ve havalimanı PRM sağlayıcısıyla zamanında koordinasyon hem yolcu memnuniyetini hem de turnaround akışını korur.',
  },
  {
    id: 'q-yolcu-06',
    topic: 'yolcu-irrops',
    topicLabel: 'Yolcu Hizmetleri ve IRROPS',
    question:
      'İstasyonda DCS (Departure Control System) yazılımı uzun süreli kesintiye uğradığında operasyonun emniyetli devamlılığı nasıl sağlanır?',
    options: [
      'Sistem geri gelene kadar tüm yolcuları bekleme salonundan çıkarıp seferi kendiliğinden iptal ederek',
      'Yolcuları koltuk numarası ve yolcu sayımı yapmadan uçağa kabul ederek',
      'Bagajları etiketsiz şekilde doğrudan kargo ambarına yükleyerek',
      'Önceden hazır tutulan manuel check-in/biniş yedek (fallback) prosedürünü devreye alıp, el ile yolcu-bagaj sayımı ve Load Control teyitli ağırlık-denge mutabakatı yürüterek',
    ],
    correctIndex: 3,
    explanation:
      'Dijital sistem kesintilerinde istasyonun dayanıklılığı manuel yedek prosedürlerin hazırlığına bağlıdır. Manuel biniş kartı, bagaj etiketi, kabin baş sayımı ve Load Control mutabakatı emniyetten ödün vermeden operasyonu sürdürür.',
  },

  // =========================================================================
  // 4. Yer Hizmetleri (SGHA/SLA) (6 soru)
  // =========================================================================
  {
    id: 'q-gha-01',
    topic: 'gha-paydas',
    topicLabel: 'Yer Hizmetleri (SGHA/SLA)',
    question:
      'Yurt dışı istasyonlarda havayolu ile yer hizmeti sağlayıcısı (GHA) arasındaki sözleşme ilişkisinde IATA SGHA neyi düzenler?',
    options: [
      'Yalnızca uçak içi kabin eğlence sistemlerinin lisans koşullarını',
      'Sadece havalimanı terminalindeki mağaza kiralarını',
      'Yalnızca pilotların lisans yenileme sınavlarını',
      'Verilecek yer hizmetlerinin kapsamını, tarafların sorumluluk sınırlarını, operasyonel standartları ve eklerdeki SLA/performans koşullarını',
    ],
    correctIndex: 3,
    explanation:
      'IATA SGHA (Standard Ground Handling Agreement), havayolları ile GHA’lar arasındaki hizmet tanımı, sorumluluk paylaşımı ve hizmet seviyesi anlaşması (SLA) çerçevesini oluşturan küresel standart sözleşme yapısıdır.',
  },
  {
    id: 'q-gha-02',
    topic: 'gha-paydas',
    topicLabel: 'Yer Hizmetleri (SGHA/SLA)',
    question:
      'Bir yurt dışı istasyonda tüm rampa ve yolcu hizmetleri sözleşmeli bir GHA tarafından yürütüldüğünde emniyet gözetimi ve standart uyumu sorumluluğu nasıl paylaşılır?',
    options: [
      'Taşeron hizmetin günlük icrasından sorumlu olsa da operasyonel gözetim, denetim ve nihai emniyet sorumluluğu havayolunda (ve sahada istasyon yönetiminde) kalır.',
      'Sözleşme imzalandıktan sonra havayolunun rampa emniyetini denetleme yetkisi ve sorumluluğu sona erer.',
      'Emniyet ihlalleri yalnızca havalimanı işletmecisinin sorumluluğundadır.',
      'GHA kendi yerel alışkanlıklarını havayolunun emniyet standartlarına tercih edebilir.',
    ],
    correctIndex: 0,
    explanation:
      'Havacılık emniyeti yönetiminde operasyon dış kaynakla yürütülse bile havayolu (IOSA/SMS çerçevesinde) taşeronun gözetiminden sorumludur. İstasyon şefi düzenli saha kontrolü ve SLA/emniyet denetimiyle bu gözetimi aktif tutar.',
  },
  {
    id: 'q-gha-03',
    topic: 'gha-paydas',
    topicLabel: 'Yer Hizmetleri (SGHA/SLA)',
    question:
      'IATA IGOM (IATA Ground Operations Manual) dokümanının yer operasyonlarındaki temel işlevi nedir?',
    options: [
      'Yalnızca bilet fiyatlandırma ve gelir yönetimi kurallarını belirlemek',
      'Yolcu kabulü, bagaj, yükleme, uçak karşılama ve rampa emniyeti gibi ön cephe yer operasyonları için küresel düzeyde standartlaştırılmış prosedürler sunmak',
      'Sadece uçak üreticilerinin motor bakım kataloglarını derlemek',
      'Havalimanı gümrük vergilerini hesaplamak',
    ],
    correctIndex: 1,
    explanation:
      'IGOM, farklı ülkelerdeki havayolları ve GHA personelinin aynı temel emniyet ve operasyon diliyle çalışmasını sağlayarak prosedür uyumsuzluğundan doğan rampa risklerini azaltır.',
  },
  {
    id: 'q-gha-04',
    topic: 'gha-paydas',
    topicLabel: 'Yer Hizmetleri (SGHA/SLA)',
    question:
      'Yer hizmeti sağlayıcısında son iki haftada tekrarlayan yükleme ve ekipman gecikmeleri (ör. 32 ve 33 kodları) gözlemlendiğinde istasyon şefinin en etkili yönetim yaklaşımı hangisidir?',
    options: [
      'Saha çalışanlarına yüksek sesle tepki gösterip sorunu toplantı yapmadan kapatmak',
      'Gecikmeleri istatistiklerde göstermemek için farklı kodlara kaydetmek',
      'Doğrulanmış gecikme verileri ve turnaround zaman damgalarıyla GHA yönetimiyle kök neden incelemesi yapmak, ekipman/personel planlaması için tarihli düzeltici aksiyon planı (CAPA) kurup SLA toplantılarında izlemek',
      'Sözleşme süresini beklemeden tek taraflı olarak uçuşları durdurmak',
    ],
    correctIndex: 2,
    explanation:
      'Veriye dayalı paydaş yönetimi duygusal çatışmayı önler. Somut zaman damgaları, kök neden analizi ve takip edilen düzeltici aksiyon planı (CAPA) taşeron performansında kalıcı iyileşme sağlar.',
  },
  {
    id: 'q-gha-05',
    topic: 'gha-paydas',
    topicLabel: 'Yer Hizmetleri (SGHA/SLA)',
    question:
      'Gecikme kodlarının (IATA delay coding) her uçuş sonrası objektif ve gerçek kök nedene göre atanması neden kritik bir yönetim disiplinidir?',
    options: [
      'Sadece uçuş ekibinin primlerini hesaplamak için kullanıldığından',
      'Havalimanı anons metinlerini otomatik oluşturduğu için',
      'Hatalı veya manipüle edilmiş kodlar gerçek darboğazları gizler, GHA SLA değerlendirmesini bozar ve merkezin doğru kaynak/süreç iyileştirme kararı almasını engeller.',
      'Gecikme kodları yalnızca 3 saatten uzun gecikmelerde kaydedildiğinden',
    ],
    correctIndex: 2,
    explanation:
      'Doğru gecikme kodlaması istasyonun röntgenidir. İstasyon kaynaklı bir aksaklığı dış nedene yazmak kısa vadede rakamı iyi gösterse de tekrarlayan sorunun çözümünü imkansız hale getirir.',
  },
  {
    id: 'q-gha-06',
    topic: 'gha-paydas',
    topicLabel: 'Yer Hizmetleri (SGHA/SLA)',
    question:
      'Yurt dışı bir istasyonda yerel havalimanı otoritesi, sınır polisi ve yerel sivil havacılık birimleriyle kurulan ilişkide temel ilke ne olmalıdır?',
    options: [
      'Yalnızca kriz çıktığında iletişime geçip rutin dönemlerde temas kurmamak',
      'Ev sahibi ülkenin bağlayıcı yerel mevzuat ve güvenlik kurallarına tam uyum göstererek düzenli, saygılı, şeffaf ve kurumsal temsiliyeti güçlendiren bir iletişim hattı sürdürmek',
      'Merkez ülkedeki uygulamaların yerel kurallardan üstün olduğunu savunmak',
      'Resmi makamlarla yürütülen mutabakatları yazılı kayıt altına almadan sözlü bırakmak',
    ],
    correctIndex: 1,
    explanation:
      'Yurt dışı istasyonda yerel otoritelerle önceden kurulmuş güven ve mevzuat uyumu, özellikle IRROPS, INAD, kapı/park değişikliği veya acil durumlarda hızlı ve yapıcı destek almanın anahtarıdır.',
  },

  // =========================================================================
  // 5. İstasyon Liderliği ve Kriz (6 soru)
  // =========================================================================
  {
    id: 'q-lider-01',
    topic: 'liderlik-kriz',
    topicLabel: 'İstasyon Liderliği ve Kriz',
    question:
      'Ciddi bir olay veya acil durum nedeniyle ERP (Emergency Response Plan) aktive edildiğinde istasyon şefinin yolcu listesi (manifest) ve medya iletişimi konusundaki kesin sorumluluğu nedir?',
    options: [
      'Yolcu manifestosunun gizliliğini korumak (resmi bildirim yapılmadan isim açıklamamak), doğrulanmış bilgileri yalnızca yetkili merkez/ERP kanalına aktarmak ve medya taleplerini kurumsal iletişim birimine yönlendirmek',
      'Bilgi kirliliğini önlemek için yolcu isimlerini havalimanı panosunda hemen paylaşmak',
      'Olayın olası teknik nedenini sahadaki gazetecilere kişisel tahminleriyle açıklamak',
      'Uçuşa ait yükleme ve operasyon kayıtlarını kalabalık oluşmasın diye imha etmek',
    ],
    correctIndex: 0,
    explanation:
      'ERP disiplininde manifesto gizliliği, doğrulanmamış bilgi veya nedensellik yorumu yapmamak, tek yetkili kurumsal sözcü kanalını korumak ve kaza/olay inceleme belgelerini eksiksiz muhafaza etmek temel kurallardır.',
  },
  {
    id: 'q-lider-02',
    topic: 'liderlik-kriz',
    topicLabel: 'İstasyon Liderliği ve Kriz',
    question:
      'Kısıtlı bir turnaround penceresinde aynı anda yakıt ikmalinin geciktiği, kapıda iki yolcunun eksik olduğu ve kabin temizliğinin uzadığı bildirildiğinde istasyon şefi ilk olarak ne yapmalıdır?',
    options: [
      'Üç işi de bizzat tek başına çözmek için sahada koşuşturmalı ve kimseye görev vermemelidir.',
      'Kritik yolu hızla analiz edip her başlık için net sorumlu ve kontrol dakikası atamalı (delege etmeli), no-show bagaj eşleştirme hazırlığını başlatmalı ve AOC’ye gerçekçi ETD bildirimi yapmalıdır.',
      'Tüm ekipler işini bitirene kadar AOC’ye bilgi vermeden beklemelidir.',
      'Temizliği tamamen iptal edip eksik yolcuların bagajını aramadan kapıyı kapatmalıdır.',
    ],
    correctIndex: 1,
    explanation:
      'Çoklu darboğaz anlarında istasyon şefinin rolü tek bir detayda kaybolmak değil; kritik yolu görmek, net delegasyon ve zaman kontrol noktalarıyla paralel işleri senkronize etmek ve merkezi şeffaf bilgilendirmektir.',
  },
  {
    id: 'q-lider-03',
    topic: 'liderlik-kriz',
    topicLabel: 'İstasyon Liderliği ve Kriz',
    question:
      'İstasyon yönetiminde vardiya devir tesliminin (shift handover) en önemli operasyonel amacı nedir?',
    options: [
      'Sadece vardiya personelinin giriş-çıkış saatlerini imzalamak',
      'Önceki vardiyada yaşanan sorunları yeni ekibe aktarmadan taze başlangıç yapmak',
      'Devam eden gecikmeler, bekleyen IRROPS/bagaj vakaları, özel yolcular (PRM/UM/INAD), ekipman kısıtları ve açık eskalasyonları yazılı ve sözlü teyitle devrederek operasyonel kör noktaları önlemek',
      'Yalnızca ertesi haftanın izin taleplerini konuşmak',
    ],
    correctIndex: 2,
    explanation:
      'Havacılıkta birçok hata vardiya geçişlerindeki bilgi kaybından doğar. Standart kontrol listeli, kısa ve teyitli bir handover; takip eden vardiyanın riskleri ilk dakikadan görmesini sağlar.',
  },
  {
    id: 'q-lider-04',
    topic: 'liderlik-kriz',
    topicLabel: 'İstasyon Liderliği ve Kriz',
    question:
      'Yoğun kriz ve yüksek iş yükü altında ekip içi iletişimde hata payını en aza indiren liderlik uygulaması hangisidir?',
    options: [
      'Aynı anda birden fazla kanaldan uzun ve ayrıntılı mesajlar göndermek',
      'Görevleri genel olarak ortaya söyleyip kimin üstlendiğini takip etmemek',
      'Hız kazanmak için ekipten teyit almadan talimatları art arda sıralamak',
      'Kısa, net ve önceliklendirilmiş görev ataması yapmak, kritik talimatlarda geri okuma (read-back) ile anlaşıldığını teyit etmek ve sabit aralıklarla durum güncellemesi vermek',
    ],
    correctIndex: 3,
    explanation:
      'Stres altında bilişsel yük artar. Kimin neyi hangi dakikaya kadar yapacağının açıkça belirtilmesi ve kritik aksiyonlarda geri okuma (read-back) alınması yanlış anlama ve çifte iş riskini ortadan kaldırır.',
  },
  {
    id: 'q-lider-05',
    topic: 'liderlik-kriz',
    topicLabel: 'İstasyon Liderliği ve Kriz',
    question:
      'Çok kültürlü bir yurt dışı istasyonda yerel vardiya süpervizörlerini güçlendirirken (delegasyon) hem kontrolü hem de ekip gelişimini koruyan doğru yaklaşım hangisidir?',
    options: [
      'Karar yetki sınırlarını, emniyet kırmızı çizgilerini ve hangi durumlarda eskalasyon yapılacağını açıkça tanımlayıp belirlenen alanda karar alma ve uygulama sorumluluğu vermek',
      'Hata riskini sıfırlamak için en küçük operasyonel onayı bile yalnızca kendi imzasına bağlamak',
      'Süpervizörlere hiçbir rehberlik veya sınır vermeden tüm riski tek başlarına bırakmak',
      'İlk hatada yetkiyi kalıcı olarak geri alıp görevleri ofisten doğrudan yönetmek',
    ],
    correctIndex: 0,
    explanation:
      'Güçlendirici liderlik ne mikro yönetim ne de başıboşluktur. Net yetki matrisi, açık başarı ölçütleri, kontrol noktaları ve yapıcı geri bildirim hem hızlı operasyon hem de sürdürülebilir ekip kapasitesi üretir.',
  },
  {
    id: 'q-lider-06',
    topic: 'liderlik-kriz',
    topicLabel: 'İstasyon Liderliği ve Kriz',
    question:
      'Zorlu bir IRROPS gününün ardından operasyon normale döndüğünde istasyon şefinin yapması gereken en değerli kapanış adımı nedir?',
    options: [
      'Yaşananları unutarak bir sonraki güne hiçbir değerlendirme yapmadan geçmek',
      'Yalnızca en çok hata yapan personeli tespit edip herkese ilan etmek',
      'Ekibin yorgunluğunu dikkate almadan tüm prosedürleri tek taraflı değiştirmek',
      'Ekip ve ilgili paydaşlarla kısa, suçlayıcı olmayan bir operasyon sonrası değerlendirme (debrief) yapıp iyi çalışan uygulamaları takdir etmek ve tekrarlanmaması gereken darboğazlar için somut iyileştirme aksiyonları kaydetmek',
    ],
    correctIndex: 3,
    explanation:
      'Yapıcı bir debrief oturumu hem ekibin kriz sonrası psikolojik dayanıklılığını destekler hem de gerçek saha deneyimlerini kalıcı süreç iyileştirmelerine dönüştürür.',
  },
];

export const standardDelayCodes: DelayCodeItem[] = [
  {
    code: '11',
    group: 'Yolcu ve Bagaj',
    meaning: 'Geç Check-in (Kapanış süresi sonrası yolcu kabulü)',
    stationExample:
      'Check-in kapanışından sonra gelen kalabalık bir grubun istisnai kabulü nedeniyle bagaj yüklemesi ve Loadsheet kapanışının gecikmesi.',
  },
  {
    code: '14',
    group: 'Yolcu ve Bagaj',
    meaning: 'Fazla Satış / Biniş Hatası (Oversales / Rezervasyon uyumsuzluğu)',
    stationExample:
      'Fazla rezervasyonlu (overbooked) uçuşta gönüllü bulma ve yeniden biletleme sürecinin uzaması yüzünden kapının geç kapanması.',
  },
  {
    code: '15',
    group: 'Yolcu ve Bagaj',
    meaning: 'Biniş / Kapı Uyumsuzluğu (Boarding, baş sayımı veya no-show bagaj indirme)',
    stationExample:
      'Kapıya gelmeyen yolcunun kayıtlı bagajının güvenlik gereği uçak ambarından bulunup indirilmesi (offload) sırasında yaşanan gecikme.',
  },
  {
    code: '18',
    group: 'Yolcu ve Bagaj',
    meaning: 'Bagaj İşleme (Ayrıştırma, tarama veya transfer bagaj gecikmesi)',
    stationExample:
      'Terminal bagaj ayrıştırma hattındaki yoğunluk veya transfer bagajların uçağa geç intikali nedeniyle yüklemenin sarkması.',
  },
  {
    code: '31',
    group: 'Rampa ve Yer Hizmetleri',
    meaning: 'Uçak Dokümantasyonu / Loadsheet (Ağırlık-denge ve LIR gecikmesi)',
    stationExample:
      'Son dakika yolcu/kargo değişikliğinin (LMC) limiti aşması üzerine yeni Loadsheet düzenlenmesi ve kaptana iletilmesinin gecikmesi.',
  },
  {
    code: '32',
    group: 'Rampa ve Yer Hizmetleri',
    meaning: 'Yükleme / Boşaltma (Bagaj ve kargo operasyon gecikmesi)',
    stationExample:
      'Yetersiz rampa personeli veya hacimli özel kargo yüklemesi nedeniyle ambar kapılarının hedeflenen sürede kapatılamaması.',
  },
  {
    code: '33',
    group: 'Rampa ve Yer Hizmetleri',
    meaning: 'Yükleme Ekipmanı (Konveyör, high-loader veya çekici arızası/eksikliği)',
    stationExample:
      'ULD yüklemesi sırasında high-loader arızalanması ve GHA tarafından yedek ekipman temin edilene kadar operasyonun durması.',
  },
  {
    code: '34',
    group: 'Rampa ve Yer Hizmetleri',
    meaning: 'Servis Ekipmanı / Kabin Temizliği (Merdiven, GPU, su-tuvalet veya temizlik gecikmesi)',
    stationExample:
      'Açık park pozisyonunda merdiven/otobüs tahsisinin veya yoğun sefer sonrası kabin temizliğinin gecikerek binişi başlatamaması.',
  },
  {
    code: '36',
    group: 'Rampa ve Yer Hizmetleri',
    meaning: 'Yakıt İkmali (Yakıt aracının geç gelişi veya ikmal hızının düşmesi)',
    stationExample:
      'Havalimanındaki eş zamanlı pik trafik nedeniyle yakıt tankerinin park pozisyonuna geç ulaşması ve yakıt alımının kritik yolu uzatması.',
  },
  {
    code: '37',
    group: 'Rampa ve Yer Hizmetleri',
    meaning: 'İkram / Catering (İkram yükleme gecikmesi veya eksik ikram ikmali)',
    stationExample:
      'İkram aracının güvenlik kontrol noktasında beklemesi veya eksik özel yemek setinin sonradan tamamlanması nedeniyle kabinin geç hazır olması.',
  },
  {
    code: '41',
    group: 'Teknik ve Uçak Ekipmanı',
    meaning: 'Uçak Arızası (Plan dışı teknik bakım / MEL değerlendirmesi)',
    stationExample:
      'Uçuş öncesi kontrolde tespit edilen bir göstergenin yetkili teknisyen tarafından incelenip MEL kapsamının doğrulanması nedeniyle kalkışın ertelenmesi.',
  },
  {
    code: '61',
    group: 'Uçuş Operasyonu ve Ekip',
    meaning: 'Uçuş Planı / Operasyon Dokümantasyonu',
    stationExample:
      'Hava sahası kısıtı veya ağırlık revizyonu nedeniyle güncellenen uçuş planının ve performans hesaplarının kokpite geç ulaşması.',
  },
  {
    code: '63',
    group: 'Uçuş Operasyonu ve Ekip',
    meaning: 'Ekip Geç Biniş (Uçuş veya kabin ekibinin uçağa geç intikali)',
    stationExample:
      'Otelden havalimanına transferde yaşanan yoğun trafik veya terminal güvenlik sırası yüzünden ekibin uçağa geç ulaşması.',
  },
  {
    code: '64',
    group: 'Uçuş Operasyonu ve Ekip',
    meaning: 'Uçuş Ekibi Görev Süresi Sınırı (FTL kısıtı / ekip değişimi)',
    stationExample:
      'Önceki gecikmeler nedeniyle kokpit veya kabin ekibinin yasal görev süresi sınırına yaklaşması ve yedek ekip planlanması.',
  },
  {
    code: '71',
    group: 'Hava Durumu',
    meaning: 'Kalkış İstasyonu Hava Durumu (Kalkış meydanındaki elverişsiz hava koşulları)',
    stationExample:
      'Kalkış meydanında görüş mesafesinin operasyonel limitlerin altına düşmesi veya şiddetli fırtına nedeniyle rampa faaliyetlerinin durdurulması.',
  },
  {
    code: '75',
    group: 'Hava Durumu',
    meaning: 'Buz Çözme / De-icing (Kar ve buz temizliği / anti-icing uygulaması)',
    stationExample:
      'Dondurucu yağış altında uçağın de-icing alanına alınması ve buz çözme sırası nedeniyle kalkışın planlanandan geç gerçekleşmesi.',
  },
  {
    code: '81',
    group: 'Hava Trafik ve Havalimanı',
    meaning: 'ATFM Hava Sahası Kapasitesi (En-route akış kısıtı / CTOT)',
    stationExample:
      'Rota üzerindeki hava sahası yoğunluğu nedeniyle hava trafik akış merkezi tarafından ileri saatli CTOT atanması.',
  },
  {
    code: '85',
    group: 'Hava Trafik ve Havalimanı',
    meaning: 'Zorunlu Güvenlik (İlave güvenlik taraması, polis veya resmi otorite işlemi)',
    stationExample:
      'Kapıda veya terminal güvenlik noktasında resmi otorite tarafından başlatılan ek güvenlik taraması ya da polis müdahalesi nedeniyle binişin beklemesi.',
  },
  {
    code: '87',
    group: 'Hava Trafik ve Havalimanı',
    meaning: 'Havalimanı Tesisleri (Körük, park pozisyonu, bagaj sistemi veya terminal kısıtı)',
    stationExample:
      'Yolcu köprüsünün (körük) arızalanması veya park pozisyonu değişikliği nedeniyle uçağın açık parka alınıp otobüsle biniş yapılması.',
  },
  {
    code: '93',
    group: 'Reaksiyoner',
    meaning: 'Uçak Rotasyonu / Geç Geliş (Önceki bacağın geç varışına bağlı zincirleme gecikme)',
    stationExample:
      'Uçağın bir önceki istasyondan geç kalkıp geç inmesi nedeniyle minimum turnaround süresi korunmasına rağmen dönüş seferinin geç kalkması.',
  },
];

export const stationProcessCards: StationProcessCard[] = [
  {
    id: 'turnaround-kritik-yolu',
    title: 'Turnaround Kritik Yolu',
    category: 'Rampa ve Zaman Yönetimi',
    summary:
      'Uçağın park pozisyonuna takoz koymasından (in-block) pushback anına (off-block) kadar paralel yürüyen iniş, temizlik, yakıt, yükleme, ikram ve biniş adımlarından toplam süreyi belirleyen en uzun zincirin dakika bazlı yönetilmesidir.',
    keyCheckpoints: [
      'Varış öncesi park pozisyonu, FOD ve ekipman hazır oluş teyidi',
      'İniş tamamlanır tamamlanmaz temizlik, yakıt ve ikramın eş zamanlı başlaması',
      'Biniş hızı ile bagaj yükleme/LIR ilerlemesinin paralel takibi',
      'Kapı kapanışı öncesi headcount, Loadsheet, LMC ve NOTOC mutabakatı',
    ],
    linkedCompetencyIds: [
      'planlama-onceliklendirme',
      'durumsal-farkindalik-tem',
      'sonuc-odaklilik-hesap-verebilirlik',
    ],
  },
  {
    id: 'aoc-gunluk-koordinasyon',
    title: 'AOC Günlük Koordinasyon Toplantısı',
    category: 'Ağ ve Merkez Koordinasyonu',
    summary:
      'İstasyon ile Operasyon Kontrol Merkezi (AOC/OCC) arasında günün uçuş programı, beklenen hava/slot kısıtları, kritik bağlantılar, özel yolcular ve olası IRROPS risklerinin önceden hizalandığı yapılandırılmış bilgi akışıdır.',
    keyCheckpoints: [
      'Günlük tarife, uçak rotasyonu ve sıkışık turnaround seferlerinin taranması',
      'Hava durumu, de-icing, grev veya havalimanı bakım kısıtlarının erken paylaşımı',
      'Yüksek bağlantı riski taşıyan uçuşlar için öncelik ve kurtarma senaryoları',
      'Gerçekçi ETD güncellemeleri ve ekip görev süresi (FTL) sınırlarının takibi',
    ],
    linkedCompetencyIds: ['stratejik-dusunme', 'etkili-iletisim', 'analitik-dusunme'],
  },
  {
    id: 'slot-ctot-yonetimi',
    title: 'Slot ve CTOT Yönetimi',
    category: 'Ağ ve Hava Trafik Akışı',
    summary:
      'Sezonluk havalimanı slot haklarının korunması ile günlük taktik hava trafik akış kısıtlarının (ATFM/CTOT) -5/+10 dakikalık tolerans penceresi içinde emniyetle karşılanması disiplinidir.',
    keyCheckpoints: [
      'CTOT atandığında kapı kapanışı ve pushback hedeflerinin geriye doğru hesaplanması',
      'Operasyon erken hazırsa AOC/ATC ile slot iyileştirme (REA / erken hazır) koordinasyonu',
      'Yolculara slot kaynaklı beklemenin dürüst ve net biçimde duyurulması',
      'Koordineli havalimanlarında tarihsel slot kullanım disiplininin izlenmesi',
    ],
    linkedCompetencyIds: [
      'planlama-onceliklendirme',
      'karar-verme-muhakeme',
      'durumsal-farkindalik-tem',
    ],
  },
  {
    id: 'fod-rampa-emniyet',
    title: 'FOD ve Rampa Emniyet Yürüyüşü',
    category: 'Emniyet ve SMS',
    summary:
      'Park pozisyonunda motor hasarı, gövde teması ve personel kazalarını önlemek amacıyla varış-kalkış öncesi yabancı cisim (FOD) taraması, ekipman hız/yaklaşım kontrolü ve KKD denetimlerinin sahada aktif yürütülmesidir.',
    keyCheckpoints: [
      'Uçak gelmeden önce park sahası FOD kontrolü ve ekipmanın emniyet çizgisi dışında bekletilmesi',
      'Motor duruşu, anti-collision/beacon sönüşü ve takoz yerleşimi olmadan yaklaşım yasağı',
      'Yakıt ikmali sürerken yolcu binişi gerekiyorsa özel emniyet prosedürlerinin teyidi',
      'Pushback öncesi ambar kapıları, bypass pin ve çevre açıklık son kontrolü',
    ],
    linkedCompetencyIds: [
      'emniyet-kulturu-adil-kultur',
      'durumsal-farkindalik-tem',
      'sonuc-odaklilik-hesap-verebilirlik',
    ],
  },
  {
    id: 'adil-kultur-ramak-kala',
    title: 'Adil Kültür ve Ramak Kala Bildirimi',
    category: 'Emniyet ve SMS',
    summary:
      'Kasıtsız hataların ve ramak kala (near-miss) olayların cezalandırma korkusu olmadan raporlanmasını teşvik ederken, bilinçli kural ihlali ve ağır ihmalde hesap verebilirliği koruyan SMS liderlik uygulamasıdır.',
    keyCheckpoints: [
      'Saha personelinin ve GHA çalışanlarının tehlike/ramak kala bildirimine açık erişimi',
      'Olay sonrası "kim suçlu" yerine "sistemdeki hangi bariyer zayıf kaldı" analizi',
      'Kasıtlı ihlal ve gizleme ile insan hatası arasında şeffaf ve tutarlı ayrım',
      'Bildirilen risklere verilen geri bildirim ve kapatılan aksiyonların ekiple paylaşılması',
    ],
    linkedCompetencyIds: [
      'emniyet-kulturu-adil-kultur',
      'ekip-yonetimi-gelistirme',
      'etkili-iletisim',
    ],
  },
  {
    id: 'sgha-taseron-sla',
    title: 'SGHA ve Taşeron SLA Denetimi',
    category: 'Paydaş ve Tedarikçi Yönetimi',
    summary:
      'Üçüncü taraf yer hizmeti sağlayıcısının (GHA) SGHA sözleşmesi, IGOM standartları ve belirlenen SLA/KPI hedeflerine uyumunun veriye dayalı izlenmesi ve sürekli iyileştirilmesidir.',
    keyCheckpoints: [
      'Düzenli saha gözetimi ile rampa, check-in ve kapı standartlarının yerinde kontrolü',
      'Gecikme kodları ve turnaround zaman damgalarıyla haftalık/aylık SLA performans incelemesi',
      'Tekrarlayan sapmalarda tarihli ve sorumlu atanmış düzeltici aksiyon planı (CAPA)',
      'GHA personel eğitim, yetkinlik ve ekipman bakım kayıtlarının periyodik teyidi',
    ],
    linkedCompetencyIds: [
      'ikna-paydas-etkileme',
      'analitik-dusunme',
      'sonuc-odaklilik-hesap-verebilirlik',
    ],
  },
  {
    id: 'irrops-yolcu-bakim',
    title: 'IRROPS Yolcu Bakım Akışı',
    category: 'Yolcu Hizmetleri ve Aksaklık',
    summary:
      'Uzun gecikme, uçuş iptali veya yedek meydana iniş gibi düzensiz operasyonlarda yolcuların haklarının korunması, öncelikli grupların yönetimi ve yeniden biletleme/konaklama sürecinin düzenli yürütülmesidir.',
    keyCheckpoints: [
      'Belirsizliği azaltan, sabit aralıklı ve dürüst yolcu bilgilendirme anonsları',
      'PRM, refakatsiz çocuk (UM), çocuklu aile ve bağlantılı yolcuların öncelikli ayrıştırılması',
      'İlgili mevzuat ve şirket el kitabına göre ikram, iletişim, otel ve transfer organizasyonu',
      'Alternatif uçuş (re-routing) ve bilet işlemlerinde kuyruk ve tansiyon yönetimi',
    ],
    linkedCompetencyIds: [
      'musteri-hizmet-odaklilik',
      'is-yuku-kriz-yonetimi',
      'dayaniklilik-baski-performans',
    ],
  },
  {
    id: 'worldtracer-pir-bagaj',
    title: 'WorldTracer ve PIR Bagaj Takibi',
    category: 'Yolcu Hizmetleri ve Bagaj',
    summary:
      'Kayıp, geciken veya hasarlı bagaj vakalarının varış salonunda standart PIR kaydıyla açılması ve küresel WorldTracer ağı üzerinden eşleştirilerek yolcuya şeffaf biçimde teslim edilmesidir.',
    keyCheckpoints: [
      'Bagaj etiketi, içerik/renk tanımı ve yolcu iletişim bilgilerinin eksiksiz PIR kaydı',
      'AHL (geciken/kayıp), OHD (bulunan/sahipsiz) ve DPR (hasar) dosya türlerinin doğru kullanımı',
      'Bağlantı kaçıran veya rush etiketiyle gelecek bagajların düzenli günlük takibi',
      'Kurye teslimatı ve yolcu bilgilendirme süreçlerinin yerel mevzuat/şirket limitlerine uyumu',
    ],
    linkedCompetencyIds: [
      'musteri-hizmet-odaklilik',
      'sonuc-odaklilik-hesap-verebilirlik',
      'analitik-dusunme',
    ],
  },
  {
    id: 'inad-sinir-polisi',
    title: 'INAD ve Sınır Polisi Süreci',
    category: 'Mevzuat ve Sınır Koordinasyonu',
    summary:
      'Seyahat belgesi eksikliği veya giriş reddi nedeniyle ülkeye kabul edilmeyen (INAD) yolcuların önlenmesi ve vaka gerçekleştiğinde sınır polisiyle uyumlu geri taşıma sürecinin yönetilmesidir.',
    keyCheckpoints: [
      'Check-in ve kapıda TIMATIC üzerinden pasaport, vize ve transit doğrulaması',
      'APIS yolcu verilerinin kalkış öncesi eksiksiz ve hatasız aktarılması',
      'INAD bildirimi alındığında yerel sınır polisi prosedürlerine uygun refakat ve geri uçuş planı',
      'Geri taşıma dokümantasyonu, kaptan bilgilendirmesi ve kök neden kaydının tamamlanması',
    ],
    linkedCompetencyIds: ['karar-verme-muhakeme', 'ikna-paydas-etkileme', 'etkili-iletisim'],
  },
  {
    id: 'dcs-manuel-operasyon',
    title: 'DCS Çökmesinde Manuel Operasyon',
    category: 'İş Sürekliliği ve Dijital Yedek',
    summary:
      'Kalkış Kontrol Sistemi (DCS) veya ağ erişimi kesildiğinde önceden hazırlanmış manuel formlar ve kontrollü mutabakat adımlarıyla uçuşun emniyetli biçimde sürdürülmesidir.',
    keyCheckpoints: [
      'Güncel yolcu isim listesi (PNL), manuel biniş kartı ve bagaj etiketi kitinin hazır bulundurulması',
      'Manuel check-in sırasında koltuk mükerrerliği ve tehlikeli madde (DGR) kontrol disiplini',
      'Kapıda el ile yolcu sayımı, kabin ekibiyle baş sayımı (headcount) mutabakatı',
      'Toplam yolcu ve bagaj ağırlıklarının Load Control’e teyitli aktarımıyla manuel Loadsheet onayı',
    ],
    linkedCompetencyIds: [
      'degisim-yonetimi-uyum',
      'is-yuku-kriz-yonetimi',
      'planlama-onceliklendirme',
    ],
  },
  {
    id: 'acil-durum-erp',
    title: 'Acil Durum Müdahale Planı (ERP)',
    category: 'Kriz ve Acil Durum',
    summary:
      'Ciddi olay, kaza veya güvenlik tehdidi durumunda istasyonun ilk müdahale, merkez ERP aktivasyonu, aile karşılama alanı hazırlığı ve delil/kayıt muhafazası adımlarını disiplinle yürütmesidir.',
    keyCheckpoints: [
      'Doğrulanmış ilk bilginin vakit kaybetmeden AOC/Merkez ERP birimine iletilmesi',
      'Yolcu manifestosu gizliliğinin korunması ve medya sorularının yetkili kanala yönlendirilmesi',
      'Havalimanı otoritesiyle izole aile karşılama alanı ve insani destek koordinasyonu',
      'Uçuşa ait Loadsheet, NOTOC, manifest ve kamera/operasyon kayıtlarının eksiksiz muhafazası',
    ],
    linkedCompetencyIds: [
      'is-yuku-kriz-yonetimi',
      'emniyet-kulturu-adil-kultur',
      'dayaniklilik-baski-performans',
    ],
  },
  {
    id: 'vardiya-devir-kriz-iletisim',
    title: 'Vardiya Devir ve Kriz İletişim Disiplini',
    category: 'Ekip Yönetimi ve İletişim',
    summary:
      'Vardiya geçişlerinde operasyonel kör noktaları önleyen standart devir teslim (handover) ile yüksek stresli anlarda net görev dağılımı ve geri okuma (read-back) temelli iletişim düzenidir.',
    keyCheckpoints: [
      'Açık gecikmeler, bekleyen bagaj/IRROPS vakaları ve özel yolcuların yazılı-sözlü devri',
      'Krizde her aksiyon için tek bir sorumlu ve net zaman kontrol noktası belirlenmesi',
      'Kritik talimatlarda geri okuma (read-back) ile karşılıklı anlama teyidi',
      'Kriz sonrası kısa ve suçlayıcı olmayan debrief ile öğrenilen derslerin kayda geçirilmesi',
    ],
    linkedCompetencyIds: [
      'etkili-iletisim',
      'ekip-yonetimi-gelistirme',
      'isbirligi-catisma-yonetimi',
    ],
  },
];
