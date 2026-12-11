// 15 yetkinlik (12 genel kurumsal + 3 HRO/havacılık) — Bölüm 2. Egzersiz ağırlıkları Bölüm 2.4 matrisinden (●● birincil, ● ikincil).
import type { Competency } from './types';

export const competencies: Competency[] = [
  {
    id: "analitik-dusunme",
    no: 1,
    name: "Analitik Düşünme ve Problem Çözme",
    nameEn: "Analytical Thinking & Problem Solving",
    group: "genel",
    taxonomy: "Arthur (Problem Solving) · Bartram (Analyzing & Interpreting)",
    definition: "Karmaşık, eksik veya çelişkili sayısal/sözel verileri sistematik biçimde ayrıştırma, örüntü ve kök nedenleri (root cause) tespit etme ve kanıta dayalı çözümler geliştirme becerisi.",
    positive: [
      "Belirtilerle kök nedenleri açıkça ayırır; varsayımlarını verilerle test eder.",
      "Farklı tablo, rapor ve kaynaklardan gelen parçalı bilgileri çapraz doğrulayarak ortak örüntü kurar.",
      "Tek çözüme saplanmadan en az iki uygulanabilir alternatif üretir ve bunları ölçütlerle (maliyet, süre, risk) karşılaştırır.",
      "Eksik bilgiyi fark eder, hedefe yönelik ve net sorularla veri boşluğunu kapatır.",
    ],
    negative: [
      "İlk göze çarpan belirtiye yüzeysel ve geçici çözüm önerir (kök nedeni araştırmaz).",
      "Sayısal tutarsızlıkları veya kritik dipnotları gözden kaçırır; veriyi yanlış hesaplar/yorumlar.",
      "Kanıt olmadan genelleme yapar veya kişisel varsayımını gerçek veriymiş gibi sunar.",
      "Veri yığını içinde kaybolur (analysis paralysis) ve somut bir sonuca ulaşamaz.",
    ],
    bars: [
      {
        level: 1,
        label: "Yetersiz / Riskli",
        text: "Verileri hatalı okur; sorun ile semptomu karıştırır; önerileri mevcut gerçeklerle çelişir.",
      },
      {
        level: 2,
        label: "Gelişime Açık",
        text: "Temel sorunları kısmen fark eder ancak yüzeysel kalır; birden fazla kaynak arasındaki bağlantıları kuramaz.",
      },
      {
        level: 3,
        label: "Yetkin / Rol Standardı",
        text: "Verileri doğru analiz eder, ana kök nedenleri belirler ve mantıklı, uygulanabilir bir çözüm önerir.",
      },
      {
        level: 4,
        label: "Güçlü / İleri Düzey",
        text: "Karmaşık/çelişkili verileri sentezler, ikincil etkileri ve riskleri öngörür, alternatifleri objektif kriterlerle tartarak en uygun çözümü gerekçelendirir.",
      },
      {
        level: 5,
        label: "Rol Modeli / Üstün",
        text: "Gizli sistemik örüntüleri ve uzun vadeli darboğazları ortaya çıkarır; hem kısa vadeli acil çözüm hem kalıcı yapısal önlem tasarlar.",
      },
    ],
    exercises: [
      {
        exerciseId: "etray",
        weight: "birincil",
      },
      {
        exerciseId: "grup",
        weight: "ikincil",
      },
      {
        exerciseId: "vaka",
        weight: "birincil",
      },
      {
        exerciseId: "sunum",
        weight: "ikincil",
      },
      {
        exerciseId: "bilgi",
        weight: "birincil",
      },
      {
        exerciseId: "mulakat",
        weight: "ikincil",
      },
    ],
    pitfalls: "Hızlı konuşan veya akıcı sunum yapan adayı otomatik olarak \"analitik\" puanlamak (halo etkisi); çok sayıda rakam saymayı derin analizle karıştırmak.",
  },
  {
    id: "planlama-onceliklendirme",
    no: 2,
    name: "Planlama, Organizasyon ve Önceliklendirme",
    nameEn: "Planning, Organizing & Prioritization",
    group: "genel",
    taxonomy: "Arthur (Organizing & Planning) · Bartram (Organizing & Executing)",
    definition: "Kısıtlı zaman, bütçe ve insan kaynağını hedeflere göre sıralama; iş paketlerini, bağımlılıkları, sorumluları ve kontrol noktalarını yapılandırarak yürütme becerisi.",
    positive: [
      "Acil ve önemli işleri net bir kritere göre ayırır; düşük etkili işleri erteler veya delege eder.",
      "Aksiyon planında \"kim, neyi, ne zamana kadar, hangi kaynakla\" unsurlarını açıkça tanımlar.",
      "İşler arasındaki bağımlılıkları, takvim çakışmalarını ve kritik yolu önceden görerek tampon/yedek plan koyar.",
      "İlerlemeyi izlemek için somut ara kontrol noktaları (milestones) ve takip mekanizması kurar.",
    ],
    negative: [
      "Egzersizde maddeleri geldiği sırayla (kronolojik/rastgele) işler; yüksek öncelikli krizi sona bırakır.",
      "\"Halledilir / bakılır\" gibi belirsiz ifadeler kullanır; sorumlu veya termin belirlemez.",
      "Kendi zamanını yönetemez, egzersizin son dakikasında panikler veya kritik çıktıyı yetiştiremez.",
      "Kaynak/bütçe kısıtlarını yok sayarak gerçekçi olmayan takvimler çizer.",
    ],
    bars: [
      {
        level: 1,
        label: "Yetersiz / Riskli",
        text: "Plansız hareket eder; önceliklendirme yapmaz; kritik işleri ve süre sınırını kaçırır.",
      },
      {
        level: 2,
        label: "Gelişime Açık",
        text: "Temel bir iş listesi çıkarır ancak bağımlılıkları, çakışmaları veya kaynak kısıtlarını göz ardı eder.",
      },
      {
        level: 3,
        label: "Yetkin / Rol Standardı",
        text: "İşleri önem/aciliyete göre doğru sıralar; makul süre, sorumlu ve adımlardan oluşan uygulanabilir bir plan kurar.",
      },
      {
        level: 4,
        label: "Güçlü / İleri Düzey",
        text: "Birden fazla paralel iş akışını çakışmasız koordine eder; doğru delegasyon yapar, takip noktaları ve B planı ekler.",
      },
      {
        level: 5,
        label: "Rol Modeli / Üstün",
        text: "Kaynakları optimize ederek hem kısa vadeli operasyonel akışı hem orta vadeli sürdürülebilirliği güvence altına alan, risklere dayanıklı sistemli bir yürütme mimarisi kurar.",
      },
    ],
    exercises: [
      {
        exerciseId: "etray",
        weight: "birincil",
      },
      {
        exerciseId: "grup",
        weight: "ikincil",
      },
      {
        exerciseId: "vaka",
        weight: "birincil",
      },
      {
        exerciseId: "sunum",
        weight: "ikincil",
      },
      {
        exerciseId: "bilgi",
        weight: "ikincil",
      },
      {
        exerciseId: "mulakat",
        weight: "ikincil",
      },
    ],
    pitfalls: "Estetik ve düzenli not tutmayı gerçek önceliklendirme başarısıyla karıştırmak; her şeyi kendi üstüne alan \"aşırı çalışkan\" adayı iyi planlayıcı sanmak (oysa yöneticide delegasyon eksikliğidir).",
  },
  {
    id: "etkili-iletisim",
    no: 3,
    name: "Etkili İletişim",
    nameEn: "Effective Communication",
    group: "genel",
    taxonomy: "Arthur (Communication) · Bartram (Interacting & Presenting)",
    definition: "Sözlü ve yazılı mesajları hedef kitleye uygun netlik, yapı ve üslupla aktarma; aktif dinleme ve teyit yoluyla ortak anlayış oluşturma becerisi.",
    positive: [
      "Konuşmasını ve yazılı metnini mantıksal bir akışla (ana mesaj → gerekçe → aksiyon) yapılandırır.",
      "Teknik veya karmaşık bilgiyi muhatabın seviyesine göre sadeleştirir; gereksiz jargondan kaçınır.",
      "Karşı tarafın sözünü kesmeden dinler, duyduklarını özetleyerek (paraphrasing) doğru anladığını teyit eder.",
      "Ses tonu, beden dili (sanal ortamda kamera göz teması ve tempo) ile sözlü mesajı tutarlıdır.",
    ],
    negative: [
      "Uzun, dağınık ve ana fikri kaybolan konuşmalar yapar; süre yönetimini bozar.",
      "Muhatabın tepkilerini veya sorularını göz ardı ederek tek yönlü monolog yürütür.",
      "Yazılı not/e-postalarda muğlak, savunmacı veya kaba bir üslup kullanır.",
      "Kritik bilgiyi eksik aktarır veya anlaşıldığını varsayarak teyit almaz.",
    ],
    bars: [
      {
        level: 1,
        label: "Yetersiz / Riskli",
        text: "Mesajları dağınık ve anlaşılmazdır; dinleme belirtisi göstermez; üslubu iletişimi tıkar.",
      },
      {
        level: 2,
        label: "Gelişime Açık",
        text: "Temel fikri aktarır ancak yapı zayıftır; soruları kısmen yanıtlar, aktif dinleme düzensizdir.",
      },
      {
        level: 3,
        label: "Yetkin / Rol Standardı",
        text: "Açık, düzenli ve profesyonel bir dille iletişim kurar; muhatabı dinler ve temel soruları net yanıtlar.",
      },
      {
        level: 4,
        label: "Güçlü / İleri Düzey",
        text: "Mesajını dinleyicinin önceliklerine göre uyarlar; gerilimli anlarda dahi yapıcı ve sade bir dil kullanır, anlayışı teyit eder.",
      },
      {
        level: 5,
        label: "Rol Modeli / Üstün",
        text: "Karmaşık ve hassas konularda üstün açıklık, empati ve etki yaratır; sözlü/yazılı iletişimiyle grubun veya muhatabın belirsizliğini hızla giderir.",
      },
    ],
    exercises: [
      {
        exerciseId: "etray",
        weight: "ikincil",
        note: "yazılı iletişim",
      },
      {
        exerciseId: "grup",
        weight: "birincil",
      },
      {
        exerciseId: "rol",
        weight: "birincil",
      },
      {
        exerciseId: "vaka",
        weight: "ikincil",
        note: "yazılı",
      },
      {
        exerciseId: "sunum",
        weight: "birincil",
      },
      {
        exerciseId: "bilgi",
        weight: "ikincil",
      },
      {
        exerciseId: "mulakat",
        weight: "ikincil",
      },
    ],
    pitfalls: "Dışadönüklüğü veya yüksek sesle çok konuşmayı \"etkili iletişim\" sanmak; aksan/bölgesel konuşma biçimi üzerinden bilinçsiz önyargı geliştirmek (benzerlik/kültürel yanlılık).",
  },
  {
    id: "ikna-paydas-etkileme",
    no: 4,
    name: "İkna ve Paydaş Etkileme",
    nameEn: "Influencing & Stakeholder Management",
    group: "genel",
    taxonomy: "Arthur (Influencing Others) · Bartram (Interacting & Presenting / Leading & Deciding)",
    definition: "Doğrudan hiyerarşik yetki kullanmadan veya yetkiyi zorlamadan; veri, ortak fayda, güven ve doğru zamanlamayla farklı paydaşların desteğini ve taahhüdünü kazanma becerisi.",
    positive: [
      "Kendi önerisini sunmadan önce karşı tarafın önceliklerini, kaygılarını ve kısıtlarını keşfeder.",
      "Argümanlarını soyut görüşlerle değil, paydaşın önemsediği somut fayda ve verilerle destekler.",
      "İtirazları savunmaya geçmeden karşılar; itirazın altındaki ihtiyacı tanıyarak kazan-kazan uyarlamaları önerir.",
      "Farklı paydaşların (üst yönetim, eş düzey müdür, ekip üyesi) beklentilerini dengeler ve koalisyon kurar.",
    ],
    negative: [
      "Yalnızca kendi pozisyonunu tekrarlar (\"kırık plak\" tutumu) veya otorite/statü baskısı kurmaya çalışır.",
      "Karşı tarafın itirazlarını küçümser, görmezden gelir ya da tartışmayı kişiselleştirir.",
      "İlk dirençte hemen geri adım atar ve kritik hedefinden taviz verir.",
      "Manipülatif veya gerçekçi olmayan sözler vererek kısa vadeli onay almaya çalışır.",
    ],
    bars: [
      {
        level: 1,
        label: "Yetersiz / Riskli",
        text: "İkna girişimi yoktur veya agresif/baskıcı tutumuyla direnci büyütür.",
      },
      {
        level: 2,
        label: "Gelişime Açık",
        text: "Tek yönlü argüman sunar; karşı tarafın perspektifini sormadan kendi çözümünü kabul ettirmeye çalışır.",
      },
      {
        level: 3,
        label: "Yetkin / Rol Standardı",
        text: "Mantıklı gerekçeler sunar, temel itirazları dinler ve makul ortak zemin arayarak ikna çabası yürütür.",
      },
      {
        level: 4,
        label: "Güçlü / İleri Düzey",
        text: "Paydaşın motivasyonlarına göre stratejisini uyarlar; veriyi ve ortak faydaları kullanarak direnci yumuşatır ve somut taahhüt alır.",
      },
      {
        level: 5,
        label: "Rol Modeli / Üstün",
        text: "Çatışan çıkarlara sahip birden fazla paydaşı stratejik çerçevede hizalar; ilişkiyi güçlendirerek kalıcı uzlaşma ve sahiplik sağlar.",
      },
    ],
    exercises: [
      {
        exerciseId: "etray",
        weight: "ikincil",
      },
      {
        exerciseId: "grup",
        weight: "birincil",
        note: "Rol Atamalı/Kaynak Paylaşımı",
      },
      {
        exerciseId: "rol",
        weight: "birincil",
        note: "Paydaş/Müzakere",
      },
      {
        exerciseId: "sunum",
        weight: "ikincil",
      },
      {
        exerciseId: "mulakat",
        weight: "ikincil",
      },
    ],
    pitfalls: "İkna başarısını yalnızca \"kendi fikrinin kabul edilip edilmemesi\" sonucuna bağlamak (bazen en doğru etkileme, veri ışığında esneyerek daha iyi ortak çözüme ulaşmaktır).",
  },
  {
    id: "ekip-yonetimi-gelistirme",
    no: 5,
    name: "Ekip Yönetimi ve Geliştirme",
    nameEn: "Team Leadership & People Development",
    group: "genel",
    taxonomy: "Arthur (Consideration / Influencing) · Bartram (Leading & Deciding / Supporting & Cooperating)",
    definition: "Ekibe net yön ve beklenti belirleme; güçlü yönlere göre yetkilendirme, yapıcı davranışsal geri bildirim verme ve çalışanların yetkinlik gelişimini koçluk yaklaşımıyla destekleme becerisi.",
    positive: [
      "Rol, hedef ve başarı ölçütlerini muğlak bırakmadan açıkça ortaya koyar.",
      "Performans sorununu kişiliğe değil, somut davranış ve iş etkisine dayandırarak yapıcı biçimde ele alır.",
      "Çalışanın kendi çözümünü üretmesi için açık uçlu koçluk soruları sorar; mikro-yönetimden kaçınır.",
      "Delegasyon yaparken yetki, destek kaynağı ve kontrol sıklığını kişinin olgunluk düzeyine göre ayarlar.",
    ],
    negative: [
      "Zor geri bildirimi erteler, üstü kapalı geçiştirir veya aşırı sert/suçlayıcı bir dil kullanır.",
      "Çözümü tek taraflı dikte eder ya da işi çalışanın elinden alıp kendisi yapmaya kalkar.",
      "Ekip üyesinin motivasyon, iş yükü veya gelişim ihtiyacını sormadan sadece görev dağıtır.",
      "Kişisel sempati veya geçmiş performans üzerinden ayrımcılık izlenimi verir.",
    ],
    bars: [
      {
        level: 1,
        label: "Yetersiz / Riskli",
        text: "Yön vermez ya da kırıcı/otoriter davranır; ekip üyesinin bağlılığını ve güvenini zedeler.",
      },
      {
        level: 2,
        label: "Gelişime Açık",
        text: "İyi niyetlidir ancak beklentileri netleştiremez; zor konulardan kaçınır veya doğrudan \"şunu yap\" talimatında kalır.",
      },
      {
        level: 3,
        label: "Yetkin / Rol Standardı",
        text: "Beklentileri açıkça koyar, dengeli geri bildirim verir ve çalışanın görüşünü alarak temel aksiyon planı oluşturur.",
      },
      {
        level: 4,
        label: "Güçlü / İleri Düzey",
        text: "Destekleyici ve hesap verebilir bir iklim kurar; koçluk sorularıyla çalışanın farkındalığını artırır, kişiye özel gelişim adımı ve takip planı belirler.",
      },
      {
        level: 5,
        label: "Rol Modeli / Üstün",
        text: "Zorlu performans veya motivasyon durumlarında psikolojik güvenliği koruyarak yüksek standart koyar; ekip üyesinin öz-yeterliğini ve uzun vadeli sahipliğini belirgin biçimde yükseltir.",
      },
    ],
    exercises: [
      {
        exerciseId: "etray",
        weight: "birincil",
        note: "delegasyon ve ekip kararları",
      },
      {
        exerciseId: "grup",
        weight: "ikincil",
      },
      {
        exerciseId: "rol",
        weight: "birincil",
        note: "Performans/Koçluk Görüşmesi",
      },
      {
        exerciseId: "vaka",
        weight: "ikincil",
      },
      {
        exerciseId: "mulakat",
        weight: "ikincil",
      },
    ],
    pitfalls: "Sadece \"nazik ve sempatik\" olmayı yüksek liderlik sanmak (standart koymayan ve zor geri bildirimi saklayan yönetici 3'ün altında kalmalıdır).",
  },
  {
    id: "karar-verme-muhakeme",
    no: 6,
    name: "Karar Verme ve Muhakeme",
    nameEn: "Decision Making & Judgment",
    group: "genel",
    taxonomy: "Arthur (Problem Solving) · Bartram (Leading & Deciding)",
    definition: "Belirsizlik, zaman baskısı ve eksik bilgi koşullarında mevcut verileri, riskleri ve kurumsal öncelikleri tartarak zamanında, savunulabilir ve etik kararlar alma ve sorumluluğunu üstlenme becerisi.",
    positive: [
      "Karar için \"yeterince iyi\" bilgi eşiğini tanır; mükemmel veri bekleyerek kritik zamanı kaçırmaz.",
      "Kararının finansal, operasyonel, insan ve etik/itibar sonuçlarını birlikte değerlendirir.",
      "Gerekli olduğunda popüler olmayan ancak doğru kararı net biçimde alır ve gerekçesini açıklar.",
      "Yeni ve kritik bir veri geldiğinde egoya kapılmadan kararını günceller.",
    ],
    negative: [
      "Karar vermekten kaçınır; sorumluluğu üst yönetime, komiteye veya zamana havale eder.",
      "Riskleri ve kuralları tartmadan fevri, dürtüsel kararlar alır.",
      "Kararının gerekçesini açıklayamaz veya çelişkili kararlar verir.",
      "Kısa vadeli rahatlık uğruna etik, güvenlik veya yasal standartlardan ödün verir.",
    ],
    bars: [
      {
        level: 1,
        label: "Yetersiz / Riskli",
        text: "Kararsız kalır veya ciddi risk/etik ihlali barındıran hatalı kararlar alır.",
      },
      {
        level: 2,
        label: "Gelişime Açık",
        text: "Basit durumlarda karar verir ancak çelişkili öncelikler karşısında tereddüt eder ya da tek bir boyuta (sadece maliyet vb.) odaklanır.",
      },
      {
        level: 3,
        label: "Yetkin / Rol Standardı",
        text: "Mevcut verileri ve temel riskleri değerlendirerek zamanında, makul ve tutarlı kararlar alır.",
      },
      {
        level: 4,
        label: "Güçlü / İleri Düzey",
        text: "Belirsizlik altında çoklu kriterleri dengeler; kararın ikinci dereceden etkilerini ve risk azaltma adımlarını netleştirerek tam sahiplik gösterir.",
      },
      {
        level: 5,
        label: "Rol Modeli / Üstün",
        text: "Yüksek riskli ve çelişkili ikilemlerde sağlam kurumsal muhakeme sergiler; hızlı ama disiplinli karar mimarisiyle hem acil krizi hem uzun vadeli değeri korur.",
      },
    ],
    exercises: [
      {
        exerciseId: "etray",
        weight: "birincil",
      },
      {
        exerciseId: "grup",
        weight: "ikincil",
      },
      {
        exerciseId: "rol",
        weight: "ikincil",
      },
      {
        exerciseId: "vaka",
        weight: "birincil",
      },
      {
        exerciseId: "sunum",
        weight: "ikincil",
      },
      {
        exerciseId: "bilgi",
        weight: "birincil",
      },
      {
        exerciseId: "mulakat",
        weight: "ikincil",
      },
    ],
    pitfalls: "Kararlı ve özgüvenli tonla konuşan adayın kararının kalitesini ve risk körlüğünü gözden kaçırmak.",
  },
  {
    id: "degisim-yonetimi-uyum",
    no: 7,
    name: "Değişim Yönetimi ve Uyum",
    nameEn: "Change Management & Adaptability",
    group: "genel",
    taxonomy: "Arthur (Stress Tolerance / Problem Solving) · Bartram (Adapting & Coping / Creating & Conceptualizing)",
    definition: "Değişen iş koşullarına, yeni stratejilere veya beklenmedik aksaklıklara hızla uyum sağlama; ekibin değişime karşı direncini anlayarak geçiş sürecini yapılandırma becerisi.",
    positive: [
      "Değişimin \"neden\" gerekli olduğunu somut bağlamla anlatır; belirsizliği azaltan net iletişim kurar.",
      "Değişime direnci düşmanlık olarak değil, bilgi eksikliği veya kayıp kaygısı olarak ele alır ve dinler.",
      "Egzersiz sırasında gelen yeni bilgi veya beklenmedik kural değişikliğine planını hızla uyarlar.",
      "Süreci aşamalara böler; hızlı kazanımlar (quick wins) ve destek mekanizmaları tanımlar.",
    ],
    negative: [
      "Yeni bilgi geldiğinde eski planına körü körüne bağlı kalır (katılık).",
      "Değişimi ekibe \"yukarıdan böyle istendi, yapacak bir şey yok\" diyerek sahiplenmeden aktarır.",
      "Direnç gösteren çalışanı susturur veya küçümser.",
      "Belirsizlik karşısında panikler, yön değiştirme sıklığıyla ekibi şaşırtır.",
    ],
    bars: [
      {
        level: 1,
        label: "Yetersiz / Riskli",
        text: "Değişime direnir veya yeni koşullara uyum sağlayamaz; ekibe belirsizlik ve kaygı yayar.",
      },
      {
        level: 2,
        label: "Gelişime Açık",
        text: "Değişimi kendi düzeyinde kabullenir ancak başkalarına aktarmada ve direnci yönetmede yetersiz kalır.",
      },
      {
        level: 3,
        label: "Yetkin / Rol Standardı",
        text: "Beklenmedik değişikliklere planını uyarlar; değişimin amacını anlaşılır biçimde aktarır ve temel endişeleri dinler.",
      },
      {
        level: 4,
        label: "Güçlü / İleri Düzey",
        text: "Direncin kaynağını proaktif biçimde keşfeder; ekibi çözüme dâhil eder, somut geçiş adımları ve destek planı kurar.",
      },
      {
        level: 5,
        label: "Rol Modeli / Üstün",
        text: "Yüksek belirsizlikte sakinleştirici ve dönüştürücü bir liderlik sergiler; değişimi ekibin yetkinliğini ve çevikliğini artıran bir fırsata çevirir.",
      },
    ],
    exercises: [
      {
        exerciseId: "etray",
        weight: "ikincil",
        note: "Ani Kriz/Güncelleme Ekli",
      },
      {
        exerciseId: "grup",
        weight: "ikincil",
      },
      {
        exerciseId: "rol",
        weight: "birincil",
        note: "Değişim/Direnç Yönetimi",
      },
      {
        exerciseId: "vaka",
        weight: "birincil",
        note: "Dönüşüm Senaryosu",
      },
      {
        exerciseId: "sunum",
        weight: "ikincil",
      },
      {
        exerciseId: "mulakat",
        weight: "ikincil",
      },
    ],
    pitfalls: "Her fikre sorgusuz \"evet\" demeyi esneklik/uyum sanmak (oysa ilkesiz boyun eğmedir).",
  },
  {
    id: "musteri-hizmet-odaklilik",
    no: 8,
    name: "Müşteri ve Hizmet Odaklılık",
    nameEn: "Customer & Service Orientation",
    group: "genel",
    taxonomy: "Arthur (Consideration / Drive) · Bartram (Supporting & Cooperating / Enterprising & Performing)",
    definition: "İç ve dış müşterilerin (havacılıkta yolcu, kargo müşterisi veya iç operasyon birimleri) açık ve örtük ihtiyaçlarını anlama, sürdürülebilir değer ve hizmet kalitesi sunma becerisi.",
    positive: [
      "Şikâyet veya talebin altında yatan gerçek ihtiyacı ve etkiyi anlamak için sorular sorar.",
      "Kısa vadeli memnuniyet ile kurumun kural, bütçe ve sürdürülebilirlik sınırlarını dengeler.",
      "Hizmet aksaklığında mazeret üretmek yerine sorumluluk alır, telafi ve önleyici aksiyon önerir.",
      "Kararlarında son kullanıcı / müşteri deneyimi etkisini açık bir ölçüt olarak masaya getirir.",
    ],
    negative: [
      "Müşteri/iç paydaş sorununu yalnızca prosedür duvarının arkasına saklanarak reddeder (\"bizim politikamız böyle\").",
      "Kurumun karşılayamayacağı, diğer müşteriler için adaletsiz veya kârlılığı/emniyeti bozan tavizler verir.",
      "Müşteri geri bildirimini savunmacı biçimde karşılar veya suçu başka departmana atar.",
      "Yalnızca iç süreç kolaylığına odaklanıp müşteri etkisini tamamen unutur.",
    ],
    bars: [
      {
        level: 1,
        label: "Yetersiz / Riskli",
        text: "Müşteri bakış açısını göz ardı eder; savunmacı, kaba veya tamamen prosedüre hapsolmuş yaklaşım sergiler.",
      },
      {
        level: 2,
        label: "Gelişime Açık",
        text: "Temel talepleri nazikçe dinler ancak standart yanıtların ötesine geçemez; kalıcı çözüm üretmez.",
      },
      {
        level: 3,
        label: "Yetkin / Rol Standardı",
        text: "Müşteri ihtiyacını doğru analiz eder; kurumsal sınırlar içinde pratik, zamanlı ve güven verici çözüm sunar.",
      },
      {
        level: 4,
        label: "Güçlü / İleri Düzey",
        text: "Zor veya öfkeli müşteri durumlarında gerilimi düşürür; anlık çözümü sağlarken sorunun tekrarlanmaması için süreç iyileştirmesi başlatır.",
      },
      {
        level: 5,
        label: "Rol Modeli / Üstün",
        text: "Müşteri deneyimini kurumsal strateji ve kârlılık/emniyet dengesiyle bütünleştirir; kriz anını uzun vadeli sadakat ve güvene dönüştürür.",
      },
    ],
    exercises: [
      {
        exerciseId: "etray",
        weight: "ikincil",
      },
      {
        exerciseId: "grup",
        weight: "ikincil",
      },
      {
        exerciseId: "rol",
        weight: "birincil",
        note: "Müşteri/İç Paydaş Krizi",
      },
      {
        exerciseId: "vaka",
        weight: "birincil",
      },
      {
        exerciseId: "bilgi",
        weight: "ikincil",
      },
      {
        exerciseId: "mulakat",
        weight: "ikincil",
      },
    ],
    pitfalls: "Kurumsal kısıtları hiçe sayarak \"müşteri ne isterse verelim\" diyen adaya yüksek puan vermek.",
  },
  {
    id: "stratejik-dusunme",
    no: 9,
    name: "Stratejik Düşünme ve İş Zekâsı",
    nameEn: "Strategic Thinking & Business Acumen",
    group: "genel",
    taxonomy: "Arthur (Organizing & Planning / Problem Solving) · Bartram (Creating & Conceptualizing / Enterprising & Performing)",
    definition: "Günlük operasyonun ötesine geçerek sektör dinamiklerini, finansal/ticari gerçekleri, rakipleri ve departmanlar arası etkileşimleri bütüncül görme ve uzun vadeli değer yaratacak öncelikler belirleme becerisi.",
    positive: [
      "Tek bir birimin sorununu şirketin genel hedefleri, kârlılık, maliyet ve pazar konumuyla ilişkilendirir.",
      "Kısa vadeli kazanç ile uzun vadeli sürdürülebilirlik/itibar arasındaki ödünleşimi (trade-off) açıkça analiz eder.",
      "Sektör trendlerini, regülasyon değişikliklerini ve rekabet risklerini kararlarına dâhil eder.",
      "Kaynak tahsisinde yatırım getirisi (ROI) ve stratejik etki mantığını kullanır.",
    ],
    negative: [
      "Yalnızca kendi departmanının dar çıkarına odaklanır (silo bakışı).",
      "Finansal göstergeleri (marj, nakit akışı, birim maliyet, kapasite kullanımı) yok sayar.",
      "Günlük yangın söndürme düzeyinde kalır; 1–3 yıllık sonuçları hiç tartışmaz.",
      "Gerçekçi kaynak/pazar kısıtlarından kopuk, soyut ve uygulanamaz \"büyük laflar\" eder.",
    ],
    bars: [
      {
        level: 1,
        label: "Yetersiz / Riskli",
        text: "Tamamen dar operasyonel bakışta kalır; temel ticari/kurumsal ilişkileri göremez.",
      },
      {
        level: 2,
        label: "Gelişime Açık",
        text: "Genel kurum hedeflerinden söz eder ancak bunu somut veri, maliyet veya öncelik kararlarına bağlayamaz.",
      },
      {
        level: 3,
        label: "Yetkin / Rol Standardı",
        text: "Operasyonel kararların finansal ve diğer birimler üzerindeki etkisini doğru görür; orta vadeli mantıklı öneriler geliştirir.",
      },
      {
        level: 4,
        label: "Güçlü / İleri Düzey",
        text: "Pazar, maliyet, kapasite ve kurumsal strateji arasında güçlü bağ kurar; kısa ve uzun vadeli hedefleri dengeli bir yol haritasında birleştirir.",
      },
      {
        level: 5,
        label: "Rol Modeli / Üstün",
        text: "Kurumun rekabet konumunu güçlendiren yüksek etkili fırsat ve sistemik riskleri öngörür; karmaşık ödünleşimleri net stratejik tercihlere dönüştürür.",
      },
    ],
    exercises: [
      {
        exerciseId: "etray",
        weight: "ikincil",
      },
      {
        exerciseId: "grup",
        weight: "birincil",
        note: "Stratejik Kaynak Dağıtımı",
      },
      {
        exerciseId: "vaka",
        weight: "birincil",
      },
      {
        exerciseId: "sunum",
        weight: "birincil",
      },
      {
        exerciseId: "mulakat",
        weight: "ikincil",
      },
    ],
    pitfalls: "Moda iş terimleri (buzzwords) kullanmayı stratejik düşünme sanmak; finansal tablo okuma hızını stratejik vizyonla karıştırmak.",
  },
  {
    id: "dayaniklilik-baski-performans",
    no: 10,
    name: "Dayanıklılık ve Baskı Altında Performans",
    nameEn: "Resilience & Stress Tolerance",
    group: "genel",
    taxonomy: "Arthur (Tolerance for Stress) · Bartram (Adapting & Coping)",
    definition: "Yoğun zaman baskısı, zorlu muhataplar, belirsizlik, eleştiri veya beklenmedik aksaklıklar karşısında duygusal dengesini, yargı kalitesini ve yapıcı tutumunu koruma becerisi.",
    positive: [
      "Sert itiraz, provokatif soru veya zaman darlığında ses tonunu, nezaketini ve odaklanmasını korur.",
      "Hata veya aksaklık yaşandığında paniklemek ya da suçlu aramak yerine hızla toparlanıp çözüme döner.",
      "Baskı arttığında karar kalitesini ve sistematik yaklaşımını sürdürür.",
      "Kendi stresini gruba/ekibe bulaştırmaz; gergin atmosferi sakinleştirici davranışlar sergiler.",
    ],
    negative: [
      "Eleştiri veya zor soru karşısında savunmacı, alıngan, öfkeli ya da alaycı tepki verir.",
      "Zaman daraldığında donakalır, dağılır veya rastgele aceleci kararlar alır.",
      "Bir egzersizde zorlandığında motivasyonunu kaybedip sonraki egzersizlere olumsuz enerji taşır.",
      "Baskı altında suskunlaşarak geri çekilir veya sorumluluğu başkalarına atar.",
    ],
    bars: [
      {
        level: 1,
        label: "Yetersiz / Riskli",
        text: "Baskı altında belirgin kontrol kaybı (öfke, donma, dağılma) yaşar; performansı ciddi biçimde düşer.",
      },
      {
        level: 2,
        label: "Gelişime Açık",
        text: "Zorlanma belirtileri (savunmacılık, acelecilik, odak kaybı) gösterir; toparlanması zaman alır.",
      },
      {
        level: 3,
        label: "Yetkin / Rol Standardı",
        text: "Baskı ve zorlu sorular karşısında genel sakinliğini ve işlevsel performansını korur.",
      },
      {
        level: 4,
        label: "Güçlü / İleri Düzey",
        text: "Yoğun stres ve beklenmedik engellerde soğukkanlı, çözüm odaklı ve yapıcı kalır; kalite standardından ödün vermez.",
      },
      {
        level: 5,
        label: "Rol Modeli / Üstün",
        text: "Yüksek kriz ve baskı altında dahi berrak muhakeme sergiler; kendi dinginliğiyle etrafındakileri de stabilize eder ve hızla toparlanma sağlar.",
      },
    ],
    exercises: [
      {
        exerciseId: "etray",
        weight: "birincil",
        note: "Zaman Baskılı",
      },
      {
        exerciseId: "grup",
        weight: "ikincil",
      },
      {
        exerciseId: "rol",
        weight: "birincil",
        note: "Zorlu/Gergin Muhatap",
      },
      {
        exerciseId: "sunum",
        weight: "birincil",
        note: "Zorlu Soru-Cevap",
      },
      {
        exerciseId: "bilgi",
        weight: "ikincil",
      },
      {
        exerciseId: "mulakat",
        weight: "ikincil",
      },
    ],
    pitfalls: "Doğal heyecan belirtilerini (hafif terleme, ilk 1 dakika ses titremesi) düşük dayanıklılık olarak etiketlemek; oysa bakılması gereken nokta performans ve muhakeme kalitesinin korunup korunmadığıdır.",
  },
  {
    id: "isbirligi-catisma-yonetimi",
    no: 11,
    name: "İşbirliği ve Çatışma Yönetimi",
    nameEn: "Collaboration & Conflict Management",
    group: "genel",
    taxonomy: "Arthur (Consideration / Awareness of Others) · Bartram (Supporting & Cooperating)",
    definition: "Farklı uzmanlık, bakış açısı ve çıkarlara sahip kişilerle ortak hedef etrafında yapıcı çalışma; görüş ayrılıklarını bastırmadan veya kişiselleştirmeden verimli çözüme ulaştırma becerisi.",
    positive: [
      "Sessiz kalan veya sözü kesilen grup üyelerini bilinçli biçimde tartışmaya dâhil eder.",
      "Başkalarının fikirlerinin üzerine inşa eder; kendi fikri kadar diğerlerinin katkısını da takdir eder.",
      "Çatışma çıktığında konuyu kişilikten ayırıp ortak hedef ve nesnel ölçütler zeminine çeker.",
      "Farklı departmanların kısıtlarını gözeterek ortak sahiplenilen uzlaşmalar üretir.",
    ],
    negative: [
      "Grup tartışmasını domine eder, başkalarının sözünü sıkça keser veya fikirlerini küçümser.",
      "Çatışmadan tamamen kaçar; önemli riskleri sırf \"ortam gerilmesin\" diye dile getirmez (sahte uyum / groupthink).",
      "Kazan–kaybet rekabetine girer; kendi önerisi seçilmediğinde küser veya gruptan kopar.",
      "Bilgiyi saklar veya grup içinde gizli kutuplaşma yaratır.",
    ],
    bars: [
      {
        level: 1,
        label: "Yetersiz / Riskli",
        text: "Rekabetçi, dışlayıcı veya tamamen pasif tutumuyla grup sürecini bozar; çatışmayı tırmandırır.",
      },
      {
        level: 2,
        label: "Gelişime Açık",
        text: "Uyumlu görünür ancak katkı düzeyi dengesizdir; görüş ayrılıklarında ya geri çekilir ya kendi pozisyonunda inatlaşır.",
      },
      {
        level: 3,
        label: "Yetkin / Rol Standardı",
        text: "Saygılı ve katılımcı biçimde işbirliği yapar; farklı görüşleri dinler ve ortak karara yapıcı katkı verir.",
      },
      {
        level: 4,
        label: "Güçlü / İleri Düzey",
        text: "Çeşitli bakış açılarını sentezler, gerginliği yapıcı biçimde yönetir ve tüm grubun sahiplendiği yüksek kaliteli uzlaşmalar üretir.",
      },
      {
        level: 5,
        label: "Rol Modeli / Üstün",
        text: "Yüksek çatışmalı ve rekabetçi grup dinamiklerini ustalıkla ortak amaç etrafında birleştirir; zor konuları açıkça masaya koyarken psikolojik güvenliği korur.",
      },
    ],
    exercises: [
      {
        exerciseId: "grup",
        weight: "birincil",
        note: "Lidersiz/Kaynak Paylaşımlı",
      },
      {
        exerciseId: "rol",
        weight: "birincil",
        note: "Departmanlar Arası Çatışma",
      },
      {
        exerciseId: "mulakat",
        weight: "ikincil",
      },
    ],
    pitfalls: "Grup tartışmasında en çok konuşan kişiyi \"lider/işbirlikçi\", az ama öz konuşup grubu toparlayan kişiyi \"pasif\" puanlamak.",
  },
  {
    id: "sonuc-odaklilik-hesap-verebilirlik",
    no: 12,
    name: "Sonuç Odaklılık ve Hesap Verebilirlik",
    nameEn: "Results Orientation & Accountability",
    group: "genel",
    taxonomy: "Arthur (Drive) · Bartram (Enterprising & Performing / Organizing & Executing)",
    definition: "Net performans standartları belirleme, engeller karşısında inisiyatif alarak hedefleri tamamlama, ölçülebilir çıktı üretme ve kendi/ekip kararlarının sorumluluğunu üstlenme becerisi.",
    positive: [
      "Belirsiz hedefleri ölçülebilir başarı göstergelerine (KPI) ve somut teslimatlara çevirir.",
      "Engeller karşısında mazeret üretmek yerine kendi kontrol alanındaki aksiyonlara odaklanır.",
      "Hata veya gecikme olduğunda dış koşulları suçlamadan sorumluluk alır ve telafi planı sunar.",
      "Egzersiz boyunca çıktıyı zamanında ve eksiksiz teslim etmeye dönük yüksek enerji ve takip gösterir.",
    ],
    negative: [
      "Süreç ve sohbet odaklı kalır; somut karar, teslimat veya ölçüm kriteri üretmeden zamanı tüketir.",
      "Başarısızlığı sürekli başka birimlere, kaynak eksikliğine veya şartlara bağlar.",
      "Kalite veya kural standartlarını düşürerek yalnızca \"bitmiş görünmesi\" için yüzeysel çıktı üretir.",
      "İnisiyatif almak yerine sürekli yönlendirme veya onay bekler.",
    ],
    bars: [
      {
        level: 1,
        label: "Yetersiz / Riskli",
        text: "Hedefe ulaşmak için çaba ve sahiplik göstermez; sorumluluktan kaçar, çıktıyı tamamlayamaz.",
      },
      {
        level: 2,
        label: "Gelişime Açık",
        text: "Temel görevleri yerine getirir ancak engel çıktığında takılır; başarı ölçütleri ve takip net değildir.",
      },
      {
        level: 3,
        label: "Yetkin / Rol Standardı",
        text: "Net hedefler koyar, sorumluluk üstlenir ve beklenen kalite/süre içinde somut sonuç üretir.",
      },
      {
        level: 4,
        label: "Güçlü / İleri Düzey",
        text: "Yüksek standart belirler, engelleri proaktif aşar; ölçülebilir KPI'lar ve net hesap verebilirlik mekanizmaları kurar.",
      },
      {
        level: 5,
        label: "Rol Modeli / Üstün",
        text: "Zorlu kısıtlar altında dahi sürdürülebilir, yüksek değerli sonuçlar üretir; kendisi ve ekibi için etik/kalite ödünü vermeden güçlü sahiplik kültürü oluşturur.",
      },
    ],
    exercises: [
      {
        exerciseId: "etray",
        weight: "birincil",
      },
      {
        exerciseId: "grup",
        weight: "ikincil",
      },
      {
        exerciseId: "rol",
        weight: "ikincil",
      },
      {
        exerciseId: "vaka",
        weight: "birincil",
      },
      {
        exerciseId: "sunum",
        weight: "ikincil",
      },
      {
        exerciseId: "mulakat",
        weight: "birincil",
      },
    ],
    pitfalls: "Acelecilik veya aşırı agresiflik ile gerçek sonuç odaklılığı karıştırmak; kalite/emniyet ihlali pahasına hızlı bitirmeyi ödüllendirmek.",
  },
  {
    id: "durumsal-farkindalik-tem",
    no: 13,
    name: "Durumsal Farkındalık ve Tehdit–Hata Yönetimi",
    nameEn: "Situational Awareness & Threat/Error Management – TEM",
    group: "hro",
    taxonomy: "ICAO CBTA (Situation Awareness, Problem Solving & Decision Making) · HRO",
    definition: "Dinamik operasyon ortamındaki ipuçlarını, zayıf sinyalleri ve yaklaşan tehditleri önceden algılama; bunların zincirleme etkisini öngörerek hata oluşmadan veya büyümeden önleyici bariyerler kurma becerisi.",
    positive: [
      "Çoklu bilgi akışındaki (vardiya raporu, hava/slot kısıtı, bakım notu, ekip yorgunluğu) gizli risk sinyallerini erkenden yakalar.",
      "Tek bir detaya kilitlenip (tunnel vision) büyük operasyonel resmi kaybetmez; çevreyi periyodik olarak yeniden tarar.",
      "\"Ne ters gidebilir?\" sorusunu aktif sorar; tehditleri önceden sınıflandırır ve doğrulama (cross-check) mekanizması koyar.",
      "Yapılan bir hatayı gizlemeden hızla tespit eder, etkisini sınırlar ve zinciri kırar.",
    ],
    negative: [
      "Görünürdeki tek soruna odaklanırken paralel büyüyen kritik tehdidi (ör. uçuş görev süresi limiti, yorgunluk, tek nokta arızası) kaçırır.",
      "Varsayımları doğrulamadan (\"herhâlde tamamlanmıştır\") kritik karar alır.",
      "Küçük sapmaları normalleştirir (normalization of deviance — \"daha önce de böyle geçti, sorun olmaz\").",
      "Güncellenen operasyonel veriye göre zihinsel modelini yenilemez.",
    ],
    bars: [
      {
        level: 1,
        label: "Yetersiz / Riskli",
        text: "Açık tehdit ve uyarı sinyallerini fark edemez; tünel görüşüne girer, hata zincirini büyütecek kararlar alır.",
      },
      {
        level: 2,
        label: "Gelişime Açık",
        text: "Açıkça belirtilen riskleri görür ancak gizli bağlantıları veya yaklaşan ikinci aşama tehditleri öngöremez.",
      },
      {
        level: 3,
        label: "Yetkin / Rol Standardı",
        text: "Operasyonel durumu doğru okur, ana tehditleri zamanında tespit eder ve temel kontrol/doğrulama önlemleri alır.",
      },
      {
        level: 4,
        label: "Güçlü / İleri Düzey",
        text: "Birden fazla kaynaktaki zayıf sinyalleri birleştirerek tehditleri erken aşamada yakalar; proaktif bariyerler ve çapraz kontrol adımları tanımlar.",
      },
      {
        level: 5,
        label: "Rol Modeli / Üstün",
        text: "Yüksek karmaşıklık ve hız altında keskin durumsal farkındalığını korur; olası hata zincirlerini önceden keser ve ekibin ortak durumsal farkındalığını (shared mental model) aktif yönetir.",
      },
    ],
    exercises: [
      {
        exerciseId: "etray",
        weight: "birincil",
        note: "Operasyonel Senaryo",
      },
      {
        exerciseId: "grup",
        weight: "ikincil",
      },
      {
        exerciseId: "rol",
        weight: "ikincil",
      },
      {
        exerciseId: "vaka",
        weight: "birincil",
        note: "Kriz/Operasyon",
      },
      {
        exerciseId: "bilgi",
        weight: "birincil",
      },
      {
        exerciseId: "mulakat",
        weight: "ikincil",
      },
    ],
    pitfalls: "Sadece \"tehlike var\" deyip somut önlem üretmeyen aşırı kaygılı adayı yüksek durumsal farkındalıkla puanlamak.",
  },
  {
    id: "emniyet-kulturu-adil-kultur",
    no: 14,
    name: "Emniyet Kültürü, Prosedürel Disiplin ve Adil Kültür",
    nameEn: "Safety Culture, Procedural Discipline & Just Culture",
    group: "hro",
    taxonomy: "ICAO CBTA (Application of Procedures) · EASA SMS / Just Culture",
    definition: "Ticari baskı, zaman darlığı veya hiyerarşik beklentiler karşısında emniyet ve mevzuat standartlarından taviz vermeme; dürüst insan hatası ile kasıtlı/ağır ihmal arasında ayrım yaparak açık raporlamayı teşvik eden Adil Kültür (Just Culture) iklimi kurma becerisi.",
    positive: [
      "Zamanında kalkış (OTP) veya maliyet baskısı ile emniyet/mevzuat çakıştığında emniyeti tereddütsüz ve veriye dayalı biçimde önceliklendirir.",
      "Standart İşletme Prosedürlerine (SOP) ve dokümantasyon/onay zincirine uyar; kestirme yol (shortcut) tekliflerini net reddeder.",
      "Bir çalışanın raporladığı dürüst hatada cezalandırıcı değil, sistemik kök nedeni arayan bir tutum sergiler; kasıtlı kural ihlalinde ise net hesap verebilirlik uygular.",
      "Hiyerarşik statü farkına rağmen astların emniyet kaygısı bildirmesini (speak-up culture) aktif teşvik eder.",
    ],
    negative: [
      "\"Bu seferlik idare edelim, uçağı/işi geciktirmeyelim\" diyerek prosedür esnetir.",
      "Olay incelemesinde yalnızca \"kim hata yaptı, nasıl cezalandıralım?\" yaklaşımına saplanır (raporlama korkusu yaratır).",
      "Üst yöneticiden gelen ticari baskı karşısında emniyet çekincesini dile getirmekten kaçınır.",
      "Kurala uyumu kâğıt üstü formaliteye indirger, sahadaki gerçek riski sorgulamaz.",
    ],
    bars: [
      {
        level: 1,
        label: "Yetersiz / Riskli",
        text: "Ticari/zaman baskısıyla emniyet veya kritik prosedürden taviz verir ya da hatayı gizlemeye/cezalandırmaya yönelir.",
      },
      {
        level: 2,
        label: "Gelişime Açık",
        text: "Temel kuralları bilir ancak yoğun baskı altında tereddüt eder; dürüst hata ile ihmal arasındaki çizgiyi kurmakta zorlanır.",
      },
      {
        level: 3,
        label: "Yetkin / Rol Standardı",
        text: "Prosedür ve emniyet standartlarını tutarlı biçimde korur; olaylara adil ve nesnel yaklaşır.",
      },
      {
        level: 4,
        label: "Güçlü / İleri Düzey",
        text: "Yüksek ticari/hiyerarşik baskı altında dahi emniyet duruşunu gerekçeli ve yapıcı biçimde savunur; açık raporlama ve öğrenme kültürünü destekler.",
      },
      {
        level: 5,
        label: "Rol Modeli / Üstün",
        text: "Emniyet disiplinini operasyonel verimlilikle çatışmayan bir sistem olarak kurar; zorlu ikilemlerde rol modeli olur, Adil Kültür dengesiyle kurumsal öğrenmeyi güçlendirir.",
      },
    ],
    exercises: [
      {
        exerciseId: "etray",
        weight: "birincil",
        note: "İkilemli E-postalar",
      },
      {
        exerciseId: "grup",
        weight: "ikincil",
      },
      {
        exerciseId: "rol",
        weight: "birincil",
        note: "Emniyet vs. Ticari Baskı / Olay Sonrası Görüşme",
      },
      {
        exerciseId: "vaka",
        weight: "ikincil",
      },
      {
        exerciseId: "bilgi",
        weight: "ikincil",
      },
      {
        exerciseId: "mulakat",
        weight: "ikincil",
      },
    ],
    pitfalls: "Kurala katı ve iletişimsiz biçimde direnmeyi yüksek emniyet kültürü sanmak (etkili havacılık yöneticisi emniyetten ödün vermez ama paydaşla yapıcı alternatif de üretir).",
  },
  {
    id: "is-yuku-kriz-yonetimi",
    no: 15,
    name: "Operasyonel İş Yükü ve Kriz Yönetimi",
    nameEn: "Operational Workload & Crisis Management",
    group: "hro",
    taxonomy: "ICAO CBTA (Workload Management, Leadership & Teamwork) · CRM",
    definition: "Ani operasyonel kesintiler (hava muhalefeti, teknik arıza/AOG, ekip/slot krizi, toplu aksaklık) sırasında mevcut kaynak ve dikkat kapasitesini etkin dağıtma, kritik görevleri önceliklendirme ve eşzamanlı kriz koordinasyonu yürütme becerisi.",
    positive: [
      "Aşırı yüklenme belirtilerini (kendinde veya ekipte) erkenden fark eder; görevleri yeniden dağıtır ve ikincil işleri geçici olarak durdurur.",
      "Kriz anında net komuta-iletişim kanalı kurar; bilgi akışını (OCC, bakım, yer hizmetleri, yolcu/müşteri iletişimi) eşgüdümler.",
      "Hızlı stabilizasyon (acil emniyet/operasyon) ile normalleşmeye dönüş (recovery) fazlarını ayırır.",
      "Kriz sonrası kısa değerlendirme (debrief) ve ders çıkarma adımını planlar.",
    ],
    negative: [
      "Kriz anında tüm detayları tek başına yürütmeye çalışıp darboğaza girer.",
      "Düşük öncelikli detaylarla uğraşırken ana operasyonel aksaklığı geciktirir.",
      "Birimler arası çelişkili veya eksik bilgi yayar; teyit mekanizması kurmaz.",
      "Yorgunluk, yasal görev limiti veya ekip kapasitesi sınırlarını dikkate almadan yükleme yapar.",
    ],
    bars: [
      {
        level: 1,
        label: "Yetersiz / Riskli",
        text: "Yoğun iş yükü/kriz altında dağılır; görev dağıtımı ve eşgüdüm çöker, kritik aksiyonlar atlanır.",
      },
      {
        level: 2,
        label: "Gelişime Açık",
        text: "Acil birkaç maddeye tepki verir ancak genel koordinasyonu, zamanı ve ekip kapasitesini yönetmekte zorlanır.",
      },
      {
        level: 3,
        label: "Yetkin / Rol Standardı",
        text: "Kriz önceliklerini doğru belirler, temel görev dağılımını yapar ve paydaşlarla düzenli bilgi akışı sağlar.",
      },
      {
        level: 4,
        label: "Güçlü / İleri Düzey",
        text: "Yüksek tempo altında kendi ve ekibinin iş yükünü proaktif dengeler; eşzamanlı birden fazla operasyonel aksaklığı sakin ve sistematik biçimde stabilize eder.",
      },
      {
        level: 5,
        label: "Rol Modeli / Üstün",
        text: "Karmaşık, çoklu kesintili krizlerde üstün komuta netliği, kaynak optimizasyonu ve hızlı normalleşme (recovery) liderliği sergiler; süreç sonunda kurumsal öğrenme döngüsü kurar.",
      },
    ],
    exercises: [
      {
        exerciseId: "etray",
        weight: "birincil",
        note: "Kriz Akışlı",
      },
      {
        exerciseId: "grup",
        weight: "birincil",
        note: "Kriz/Kaynak Simülasyonu",
      },
      {
        exerciseId: "rol",
        weight: "birincil",
        note: "Kriz Müdahalesi",
      },
      {
        exerciseId: "vaka",
        weight: "ikincil",
      },
      {
        exerciseId: "bilgi",
        weight: "ikincil",
      },
      {
        exerciseId: "mulakat",
        weight: "ikincil",
      },
    ],
    pitfalls: "Kriz egzersizinde \"en yüksek sesle emir veren\" kişiyi iyi kriz yöneticisi sanmak (gerçek CRM liderliği netlik + aktif geri bildirim/doğrulama dengesidir).",
  },
];
