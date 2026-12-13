import type {
  ConsistencyDimension,
  ConsistencyItem,
  SjtScenario,
} from './types';

export const PSYCHOMETRIC_ETHICS_NOTE =
  'Kişilik ve çalışma eğilimi envanterlerinde "tek doğru profil" veya mutlak anlamda "iyi/kötü kişilik" yoktur. Değerlendirme süreçlerinde esas alınan; adayın doğal eğilimlerinin hedeflenen rolün gereklilikleriyle uyumu, benzer maddeler arasındaki iç tutarlılık ve aşırı sosyal beğenirlikten (kendini her alanda kusursuz gösterme çabasından) kaçınan gerçekçi bir öz farkındalıktır. Bu modüldeki tüm senaryolar ve ifadeler, formatı tanımak ve tepki tutarlılığınızı gözlemlemek için hazırlanmış özgün alıştırma içerikleridir; psikolojik tanı veya resmi değerlendirme yerine geçmez.';

export const sjtScenarios: SjtScenario[] = [
  {
    id: 'sjt-01',
    title: 'Öncelik Çatışması ve Kaynak Darboğazı',
    competencyLabel: 'Planlama ve Önceliklendirme',
    linkedCompetencyId: 'planlama-onceliklendirme',
    context:
      'Çarşamba sabahı saat 09:30. Saat 13:00’te bölgesel operasyon yöneticisine sunulacak çeyreklik performans değerlendirmesinin son veri doğrulamasını yapıyorsunuz. Aynı anda iki kritik ekip üyeniz beklenmedik bir sistem kesintisi nedeniyle müşteri sipariş akışının yavaşladığını bildiriyor; üstelik saat 15:00’te teslim edilmesi gereken bir yıllık bütçe taslağı da masanızda bekliyor. Tüm işleri tek başınıza aynı anda yetiştirmeniz mümkün değil.',
    options: [
      {
        id: 'A',
        text: 'Her üç konuya da sırayla yarımşar saat ayırarak paralel ilerlemeye çalışır, eksikleri akşam mesaiye kalarak tamamlamayı planlarım.',
        effectiveness: 2,
        rationale:
          'Paralel bağlam değiştirme hem kritik kesintide müdahale hızını düşürür hem de 13:00 sunumunda veri hatası riskini artırır. Sürdürülebilir bir önceliklendirme yerine geçici kişisel eforla krizi ötelemektedir.',
      },
      {
        id: 'B',
        text: 'Kesintinin etki ve aciliyetini hızla teyit edip teknik çözüm akışını kıdemli bir ekip üyesine net saatli kontrol noktasıyla delege ederim; 13:00 sunumunun kritik verilerini güvenceye alır ve 15:00 bütçe taslağı için ilgili paydaşla gerekçeli bir süre revizyonu konuşurum.',
        effectiveness: 4,
        rationale:
          'Etki-aciliyet analizi, net kontrol noktalı delegasyon ve proaktif paydaş iletişimini birleştirerek hem operasyonel kesintiyi hem de üst yönetim teslimini korur. Gerçekçi kapasite yönetimiyle belirsizliği kontrol altına alır.',
      },
      {
        id: 'C',
        text: 'Yalnızca kendi sorumluluğumda görünen 13:00 sunumuna ve bütçe taslağına kapanırım; sistem kesintisi teknik bir konu olduğu için ekip üyelerinin kendi aralarında çözmesini beklerim.',
        effectiveness: 1,
        rationale:
          'Müşteriye doğrudan yansıyan operasyonel aksaklığı sahipsiz bırakmak, yönetsel sorumluluktan kaçınmak anlamına gelir. Kısa vadede bireysel raporlar yetişse bile kurumsal etki açısından en ağır kayba yol açar.',
      },
      {
        id: 'D',
        text: 'Bütçe taslağını tamamen yarına ertelediğimi e-postayla bildirir, ardından kesinti çözülene kadar bizzat ekiple birlikte çalışıp 13:00 sunumunu eldeki ham verilerle yaparım.',
        effectiveness: 3,
        rationale:
          'Operasyonel krizi öncelemesi ve bütçe için bildirim yapması olumludur; ancak paydaş onayı almadan tek taraflı erteleme ve doğrulanmamış veriyle sunuma çıkma karar alma kalitesini zayıflatır.',
      },
    ],
  },
  {
    id: 'sjt-02',
    title: 'Etik, Prosedür ve Hedef Baskısı',
    competencyLabel: 'Emniyet Kültürü ve Etik Bütünlük',
    linkedCompetencyId: 'emniyet-kulturu-adil-kultur',
    context:
      'Ay sonu performans kapanışına iki saat kala, yoğun teslimat baskısı altında çalışan saha sorumlusu yanınıza geliyor. Bir sevkiyat partisinin son güvenlik ve kalite kontrol listesinin henüz tamamlanmadığını, ancak sevkiyatı şimdi onaylarsanız ay sonu hedefinin tutacağını ve kontrolü araç yola çıktıktan sonra evrak üzerinde tamamlayabileceklerini söylüyor.',
    options: [
      {
        id: 'A',
        text: 'Ekibin ay boyu verdiği emeği korumak için sevkiyatı şimdilik onaylar, ancak kontrolün eksiksiz tamamlanıp fotoğraflı kanıtının bir saat içinde gönderilmesini şart koşarım.',
        effectiveness: 1,
        rationale:
          'Kontrol tamamlanmadan onay vermek hem güvenlik ve kalite standartlarını doğrudan ihlal eder hem de sahte/sonradan tamamlanmış kayıt kültürünü meşrulaştırır. Kısa vadeli hedef baskısına boyun eğmek ciddi operasyonel ve etik risk yaratır.',
      },
      {
        id: 'B',
        text: 'Sevkiyatı durdurur, saha sorumlusuna prosedür dışı teklif getirdiği için sert bir uyarı verip kontrol bitene kadar süreci bekletirim.',
        effectiveness: 3,
        rationale:
          'Prosedüre bağlı kalarak riskli sevkiyatı engellemesi doğrudur; fakat sert ve suçlayıcı tepki, gelecekte benzer sıkışıklıkların gizlenmesine ve adil raporlama kültürünün zedelenmesine neden olabilir.',
      },
      {
        id: 'C',
        text: 'Kontrol tamamlanmadan sevkiyatın çıkamayacağını net ve sakin biçimde belirtirim; onay akışını hızlandırmak için ek destek yönlendirir, gecikme olasılığını şeffaf gerekçesiyle ilgili paydaşlara bildirir ve ay sonu sıkışıklığının kök nedenini ertesi gün ekiple gözden geçiririm.',
        effectiveness: 4,
        rationale:
          'Güvenlik ve etik ilkesinden taviz vermezken çözüm odaklı kaynak desteği, şeffaf paydaş bilgilendirmesi ve adil kültür yaklaşımını bir arada uygular. Hem mevcut riski önler hem de tekrarını engelleyecek sistemik öğrenme sağlar.',
      },
      {
        id: 'D',
        text: 'Kararı üst yöneticiye telefonla devreder, onay verirse sevkiyatın çıkabileceğini saha sorumlusuna iletirim.',
        effectiveness: 2,
        rationale:
          'Açık bir prosedür ihlalinde yönetsel duruş sergilemek yerine sorumluluğu yukarı aktarmak, karar yetkinliğini zayıflatır ve ekipte kuralların pazarlığa açık olduğu algısını oluşturur.',
      },
    ],
  },
  {
    id: 'sjt-03',
    title: 'Ekip İçi Çatışma ve Sorumluluk Aktarımı',
    competencyLabel: 'İşbirliği ve Çatışma Yönetimi',
    linkedCompetencyId: 'isbirligi-catisma-yonetimi',
    context:
      'İki kıdemli ekip üyeniz, ortak yürüttükleri haftalık tedarik raporundaki veri tutarsızlığı nedeniyle tüm ekibin bulunduğu ortak sohbet kanalında birbirini suçlayan sert mesajlar paylaşıyor. Tartışma diğer ekip üyelerinin de odağını dağıtmaya başlamış durumda ve rapor iki saat içinde yayınlanmalı.',
    options: [
      {
        id: 'A',
        text: 'Ortak kanaldaki yazışmayı nazik ama net bir mesajla kapatarak konuyu çevrimdışıya alırım; iki kişiyi kısa süreyle dinleyip mevcut raporu tamamlamak için net görev paylaşımı yapar, ardından veri devir sürecindeki belirsizliği birlikte gidermek üzere kısa bir değerlendirme toplantısı planlarım.',
        effectiveness: 4,
        rationale:
          'Kamusal gerilimi derhal durdurarak ekip iklimini korur, acil teslimat ile ilişki/süreç onarımını birbirinden ayırır. Suçlu aramak yerine tarafları dinleyip kalıcı süreç netliği oluşturur.',
      },
      {
        id: 'B',
        text: 'İki ekip üyesinin de profesyonel yetişkinler olduğunu düşünerek müdahale etmem; tartışmanın sonunda kendi aralarında uzlaşmalarını beklerim.',
        effectiveness: 1,
        rationale:
          'Açık kanala taşmış bir çatışmayı görmezden gelmek gerilimin büyümesine, ekip psikolojik güvenliğinin bozulmasına ve yaklaşan rapor tesliminin riske girmesine yol açar.',
      },
      {
        id: 'C',
        text: 'Hatanın hangi taraftan kaynaklandığını geçmiş e-postalardan hızla kontrol edip ortak kanalda kimin sorumlu olduğunu açıklar, konuyu kapatırım.',
        effectiveness: 2,
        rationale:
          'Ekip önünde bir tarafı haksız ilan etmek savunmacılığı ve kalıcı kırgınlığı tetikler. Kök süreç boşluğunu çözmeden yalnızca anlık bir otorite müdahalesi yapar.',
      },
      {
        id: 'D',
        text: 'Tartışmayı sonlandırmak için mevcut raporu bu haftalık kendim devralıp tamamlarım; iki ekip üyesini ilerleyen günlerde farklı görevlere dağıtarak temaslarını azaltırım.',
        effectiveness: 3,
        rationale:
          'Raporun zamanında çıkmasını sağlasa ve anlık sürtüşmeyi düşürse de çatışmanın kök nedenini çözmez. Sorunu üstlenerek ekip içi işbirliği kasını zayıflatır.',
      },
    ],
  },
  {
    id: 'sjt-04',
    title: 'Müşteri ve Paydaş Krizi Yönetimi',
    competencyLabel: 'Müşteri ve Hizmet Odaklılık',
    linkedCompetencyId: 'musteri-hizmet-odaklilik',
    context:
      'Önemli bir kurumsal hizmet ortağınız, ekibinizin hatalı planlaması nedeniyle üst üste ikinci kez geciken kritik bir teslimat yüzünden oldukça öfkeli biçimde sizi arıyor. Sözleşme yenileme dönemi bir ay sonra ve karşı taraf bu aksaklığın kendi müşterilerine ciddi maliyet çıkardığını vurgulayarak anında açıklama bekliyor.',
    options: [
      {
        id: 'A',
        text: 'Müşteriyi sakinleştirmek için hemen özür diler, yetki çerçevemi aşsa da iyi niyet göstergesi olarak bir sonraki faturada yüksek oranlı indirim yapılacağını söylerim.',
        effectiveness: 3,
        rationale:
          'Empati kurması ve hızla sahiplenmesi değerlidir; ancak yetki dışı ticari taahhüt vermek ve teslimatın kök çözüm planını sunmamak yeni bir güven krizine zemin hazırlar.',
      },
      {
        id: 'B',
        text: 'Gecikmenin büyük ölçüde alt yüklenici ve sistem geçişinden kaynaklandığını teknik ayrıntılarıyla anlatarak ekibimin haksız yere suçlanmasını önlemeye çalışırım.',
        effectiveness: 2,
        rationale:
          'İç operasyonel mazeretleri öne çıkarmak müşterinin yaşadığı zararı küçümser ve savunmacı bir izlenim yaratır. Sorunun çözümüne ve güven tazelemeye odaklanmaz.',
      },
      {
        id: 'C',
        text: 'Müşteri öfkeli olduğu için sağlıklı konuşamayacağımızı söyleyerek görüşmeyi sonlandırır, yazılı şikayet kaydı açmasını isteyip standart süreçten dönüş beklerim.',
        effectiveness: 1,
        rationale:
          'Kriz anında kritik bir paydaşı prosedür duvarının arkasına itmek öfkeyi tırmandırır ve sözleşme kaybı olasılığını keskin biçimde yükseltir. Hizmet sahiplenmesi tamamen eksiktir.',
      },
      {
        id: 'D',
        text: 'Sözünü kesmeden dinler, yaşanan aksaklık için açıkça sorumluluk alıp özür dilerim; mevcut teslimat için doğrulanmış saatlik kurtarma planını paylaşır, tekrarını önleyecek kontrol adımını ve telafi seçeneklerini ilgili birimlerle netleştirip aynı gün yazılı takip sözü veririm.',
        effectiveness: 4,
        rationale:
          'Aktif dinleme, koşulsuz sahiplenme, somut kurtarma takvimi ve yetki sınırlarına saygılı şeffaf takip kombinasyonu hizmet kurtarmanın en etkili modelidir. Hem acil operasyonu hem de uzun vadeli güven ilişkisini korur.',
      },
    ],
  },
  {
    id: 'sjt-05',
    title: 'Delegasyon, Yetkilendirme ve Kontrol Dengesi',
    competencyLabel: 'Ekip Yönetimi ve Geliştirme',
    linkedCompetencyId: 'ekip-yonetimi-gelistirme',
    context:
      'Önümüzdeki iki hafta boyunca yürütülecek çapraz birim veri uyumu çalışmasının koordinasyonunu, gelişim potansiyeli yüksek ancak daha önce çapraz ekip yönetmemiş bir uzmanınıza devretmeyi planlıyorsunuz. Kendi gündeminiz oldukça yoğun ve bu çalışma yönetim kurulu raporuna girdi sağlayacak.',
    options: [
      {
        id: 'A',
        text: 'Kendi kendine öğrenmesinin en hızlı yol olduğunu düşünerek yalnızca hedef tarihini paylaşır, tüm süreci nasıl kurgulayacağını tamamen ona bırakıp iki hafta sonunda teslim alırım.',
        effectiveness: 1,
        rationale:
          'Yeterli çerçeve ve ara destek olmadan kritik bir işi tamamen bırakmak, uzman için gereksiz başarısızlık ve yüksek stres riski oluşturur. Bu yaklaşım delegasyon değil terk etmedir.',
      },
      {
        id: 'B',
        text: 'Çalışmanın amacını, başarı ölçütlerini, yetki sınırlarını ve olası darboğazları birlikte netleştiririm; karar alanını ona bırakarak kısa haftalık ara kontrol noktaları ve gerektiğinde destek mekanizması tanımlarım.',
        effectiveness: 4,
        rationale:
          'Açık beklenti, tanımlı özerklik ve yapılandırılmış ara kontrol noktaları hem iş kalitesini güvenceye alır hem de çalışanın yönetsel kaslarını güvenli biçimde geliştirir.',
      },
      {
        id: 'C',
        text: 'Görevi ona veririm ancak riski sıfırlamak için diğer birimlere gidecek her e-postayı önceden benim onayımdan geçirmesini ve her gün sonunda ayrıntılı durum raporu göndermesini isterim.',
        effectiveness: 3,
        rationale:
          'Hata riskini azaltma niyeti anlaşılır olsa da aşırı mikro yönetim çalışanın özgüvenini ve sahiplenmesini zedeler; ayrıca yöneticinin kendi zamanını geri kazanmasını da engeller.',
      },
      {
        id: 'D',
        text: 'Çalışma üst yönetime gideceği için kritik koordinasyon adımlarını kendim yürütür, uzmana yalnızca tablo biçimlendirme ve toplantı notu tutma gibi destek işlerini veririm.',
        effectiveness: 2,
        rationale:
          'Kısa vadede konforlu görünse de geliştirme fırsatını ortadan kaldırır ve yöneticiyi sürekli darboğaz haline getirir. Yetkinlik gelişimi ve kapasite ölçekleme hedeflerini karşılamaz.',
      },
    ],
  },
  {
    id: 'sjt-06',
    title: 'Kritik Hata Sahiplenme ve Hesap Verebilirlik',
    competencyLabel: 'Sonuç Odaklılık ve Hesap Verebilirlik',
    linkedCompetencyId: 'sonuc-odaklilik-hesap-verebilirlik',
    context:
      'Üç gün önce üst yönetime gönderdiğiniz maliyet projeksiyonunda, kendi hazırladığınız formülden kaynaklanan belirgin bir hesaplama hatası fark ediyorsunuz. Yönetim bu raporu yarınki kaynak dağılımı kararında kullanacak; ancak hatayı şu an sizden başka kimse bilmiyor.',
    options: [
      {
        id: 'A',
        text: 'Raporu sessizce düzeltip yeni sürümünü "güncellenmiş veri setiyle yenilenen versiyon" başlığıyla gönderirim; böylece önceki hatayı vurgulamadan doğru rakamların kullanılmasını sağlarım.',
        effectiveness: 2,
        rationale:
          'Doğru rakamı iletmeye çalışsa da hatayı gizleyen örtük dil karar vericilerin eski varsayımlarla farkı görmesini zorlaştırır. Şeffaflık eksikliği fark edildiğinde güven kaybı çok daha büyük olur.',
      },
      {
        id: 'B',
        text: 'Rapor zaten onay sürecine girdiği için toplantı öncesinde karışıklık yaratmamak adına müdahale etmem; yarın fark edilirse o an düzeltme öneririm.',
        effectiveness: 1,
        rationale:
          'Bilinen bir hatanın yanlış stratejik karara temel oluşturmasına göz yummak hesap verebilirlik ilkesine tamamen aykırıdır. Kurumsal zarar ve kişisel itibar kaybı açısından en olumsuz seçenektir.',
      },
      {
        id: 'C',
        text: 'Yöneticimi ve ilgili karar vericileri derhal bilgilendirip hatanın benden kaynaklandığını açıkça paylaşırım; düzeltilmiş tabloyu, farkın karar üzerindeki etkisini ve tekrarını önleyecek çift kontrol adımını aynı mesajda sunarım.',
        effectiveness: 4,
        rationale:
          'Gecikmeden sorumluluk alma, karar etkisini somutlaştırma ve önleyici kontrol önerme olgun bir hesap verebilirlik göstergesidir. Hata yönetiminin şeffaf yapılması profesyonel güveni pekiştirir.',
      },
      {
        id: 'D',
        text: 'Hatayı yöneticime bildiririm ancak formülün karmaşık veri akışından ve kısa teslim süresinden kaynaklandığını öne çıkararak düzeltme için ek süre talep ederim.',
        effectiveness: 3,
        rationale:
          'Hatayı zamanında paylaşması doğrudur; fakat dışsal gerekçelere ağırlık vermek ve hazır bir düzeltme sunmadan ek süre istemek çözüm odaklılık ve sahiplenme etkisini azaltır.',
      },
    ],
  },
  {
    id: 'sjt-07',
    title: 'Değişim Direnci ve Yeni Sürece Uyum',
    competencyLabel: 'Değişim Yönetimi ve Uyum',
    linkedCompetencyId: 'degisim-yonetimi-uyum',
    context:
      'Kurum genelinde iş takibi ve raporlama için yeni bir dijital platforma geçiliyor. Ekibinizdeki deneyimli çalışanların bir kısmı yeni aracın işlerini yavaşlattığını savunarak direnç gösteriyor ve kendi yerel tablolarında çalışmaya devam ediyor; geçiş için dört hafta süreniz var.',
    options: [
      {
        id: 'A',
        text: 'Yeni sistemin zorunlu olduğunu hatırlatan yazılı bir duyuru gönderir, ikinci haftanın sonunda eski tabloların erişimini kapatacağımı bildiririm.',
        effectiveness: 3,
        rationale:
          'Geçiş kararlılığını ve takvimini netleştirmesi yerindedir; ancak çalışanların gerçek iş akışı engellerini dinlemeden yalnızca zorlama uygulamak gizli direnci ve hatalı kullanımı artırır.',
      },
      {
        id: 'B',
        text: 'Deneyimli çalışanların verimliliğini korumak için onların eski tabloları kullanmasına göz yumar, yeni platforma veri aktarımını stajyer veya yeni uzmanlara devrederim.',
        effectiveness: 1,
        rationale:
          'İkili sistem yaratmak değişim hedefini baltalar, veri tutarsızlığı doğurur ve ekipte çifte standart algısı oluşturur. Değişime liderlik etmek yerine direnci kalıcılaştırır.',
      },
      {
        id: 'C',
        text: 'Konuyu projeyi yürüten bilgi teknolojileri birimine iletir, ekipten gelen direnci onların eğitim oturumlarıyla çözmesini beklerim.',
        effectiveness: 2,
        rationale:
          'Kendi ekibinin uyum sorumluluğunu başka bir birime devretmek yönetsel sahipliği zayıflatır. Ekip içi günlük çalışma alışkanlıkları yalnızca dış eğitimle değişmez.',
      },
      {
        id: 'D',
        text: 'Geçişin nedenini ve uzun vadeli faydasını ekiple açıkça paylaşır, direnç gösterenlerin somut zorluklarını dinlerim; günlük akışa uygun kısa bir pilot uygulama, pratik kullanım rehberi ve akran desteği planlayarak haftalık geri bildirimle engelleri iyileştiririm.',
        effectiveness: 4,
        rationale:
          'Anlam inşası, aktif dinleme, aşamalı pilotlama ve uygulamalı destek değişim yönetiminde sürdürülebilir benimsemeyi sağlar. Hem çalışan katılımını hem de dört haftalık takvimi dengeler.',
      },
    ],
  },
  {
    id: 'sjt-08',
    title: 'Veri Belirsizliğinde ve Süre Baskısında Karar',
    competencyLabel: 'Karar Verme ve Muhakeme',
    linkedCompetencyId: 'karar-verme-muhakeme',
    context:
      'Bir tedarik kesintisi nedeniyle iki saat içinde alternatif lojistik rotasına geçip geçmeyeceğinize karar vermeniz gerekiyor. Maliyet verileri net, ancak alternatif rotanın gümrük geçiş süresiyle ilgili veriler eksik ve farklı iki kaynak birbiriyle çelişen tahminler paylaşıyor.',
    options: [
      {
        id: 'A',
        text: 'Kararı etkileyen en kritik iki belirsizliği hızla saha/gümrük uzmanıyla teyit eder, netleşmeyen noktaları açık varsayım olarak kaydederim; riski sınırlayan aşamalı bir geçiş kararı alır ve belirli bir saatte gözden geçirme/geri dönüş tetikleyicisi tanımlarım.',
        effectiveness: 4,
        rationale:
          'Zaman baskısı altında hedefli doğrulama, açık varsayım yönetimi ve geri dönüş planı (B planı) içeren yapılandırılmış karar alma sergiler. Belirsizliği donmadan ve kör risk almadan yönetir.',
      },
      {
        id: 'B',
        text: 'Geçmiş tecrübeme güvenerek kimseye ek soru sormadan en ucuz görünen rotayı hemen seçer, olası gecikme çıkarsa o zaman çözüm üretirim.',
        effectiveness: 2,
        rationale:
          'Hız sağlasa da çelişkili kritik veriyi hiç sorgulamamak ve risk azaltma önlemi koymamak yüksek maliyetli aksaklığa kapı aralar. Muhakeme sürecini görünmez kılar.',
      },
      {
        id: 'C',
        text: 'Ekip üyelerinin tamamını kısa bir oylamaya çağırır, çoğunluğun tercih ettiği rota seçeneğini uygulayarak ortak karar almış olurum.',
        effectiveness: 3,
        rationale:
          'Katılımcı görünse de uzmanlık ve veri ağırlığını ayrıştırmadan yalnızca çoğunluk oyuna dayanmak karar kalitesini riske atar ve sorumluluğu dağıtır.',
      },
      {
        id: 'D',
        text: 'Veriler %100 kesinleşmeden karar vermenin hatalı olacağını belirterek iki saatlik sürenin dolmasına rağmen onay vermeyi ertelerim.',
        effectiveness: 1,
        rationale:
          'Kesinlik arayışıyla karar penceresini kaçırmak, fiilen en kötü senaryonun kontrolsüz biçimde gerçekleşmesine yol açar. Operasyonel liderlikte karar felci ciddi kayıp üretir.',
      },
    ],
  },
  {
    id: 'sjt-09',
    title: 'Yüksek İş Yükü ve Tükenmişlik Riski',
    competencyLabel: 'İş Yükü ve Kriz Yönetimi',
    linkedCompetencyId: 'is-yuku-kriz-yonetimi',
    context:
      'Son altı haftadır peş peşe gelen yoğun projeler nedeniyle ekibiniz sık sık fazla mesai yapıyor. Normalde çok düzenli ve sakin olan iki ekip üyenizde son günlerde hata artışı, gerginlik ve toplantılarda geri çekilme gözlemliyorsunuz; önümüzdeki ay da benzer bir yoğunluk bekleniyor.',
    options: [
      {
        id: 'A',
        text: 'Ekibin motivasyonunu yükseltmek için teşekkür mesajı paylaşır ve proje bittiğinde kutlama yapılacağını söyleyerek tempoyu aynı şekilde sürdürmelerini isterim.',
        effectiveness: 2,
        rationale:
          'Takdir önemli olsa da yapısal kapasite sorununu çözmeden aynı tempoyu istemek tükenmişlik ve hata döngüsünü derinleştirir. Belirtileri ciddiye almadığı izlenimi verir.',
      },
      {
        id: 'B',
        text: 'Hata yapan iki çalışanla birebir görüşüp son dönemdeki performans düşüşlerini hatırlatır, daha dikkatli olmaları için ek kontrol listeleri uygularım.',
        effectiveness: 3,
        rationale:
          'Birebir temas ve kalite kontrol adımı yararlı görünse de yorgunluk kaynaklı kapasite sorununu bireysel performans eksikliği gibi ele almak baskıyı daha da artırır.',
      },
      {
        id: 'C',
        text: 'İki çalışanla yargılayıcı olmayan birebir görüşmeler yaparak yük ve zorlanma alanlarını dinlerim; ekibin mevcut iş listesini gözden geçirip düşük etkili işleri erteler/sadeleştirir, dengeli vardiya-dinlenme planı kurar ve gelecek ayın kapasite açığını somut veriyle üst yönetimle paylaşırım.',
        effectiveness: 4,
        rationale:
          'İnsan odaklı erken müdahaleyi somut iş yükü yeniden önceliklendirmesi ve yukarı yönlü kapasite müzakeresiyle birleştirir. Hem hata riskini hem de sürdürülebilir ekip sağlığını korur.',
      },
      {
        id: 'D',
        text: 'Yoğun dönemlerde yorgunluğun doğal olduğunu düşünerek müdahale etmem; iş yükü kendiliğinden azaldığında performansın normale dönmesini beklerim.',
        effectiveness: 1,
        rationale:
          'Tükenmişlik ve hata sinyallerini görmezden gelmek kritik operasyonel kazalara, yetenek kaybına ve ekip güveninin çökmesine yol açar.',
      },
    ],
  },
  {
    id: 'sjt-10',
    title: 'Kültürlerarası ve Çok Paydaşlı İletişim',
    competencyLabel: 'Etkili ve Kültürlerarası İletişim',
    linkedCompetencyId: 'etkili-iletisim',
    context:
      'Farklı ülkelerden üç operasyon ekibiyle yürüttüğünüz ortak proje toplantısında, bir bölge ekibi doğrudan ve sert ifadelerle gecikmeleri eleştirirken diğer bölge ekibi dolaylı ve çekingen yanıtlar vererek gerçek engelleri açıkça dile getirmiyor. Toplantı sonunda kimin neyi ne zaman yapacağı belirsiz kalma riski taşıyor.',
    options: [
      {
        id: 'A',
        text: 'Zaman kazanmak için doğrudan konuşan ekibin önerilerini toplantı kararı olarak benimser, diğer ekibin sessizliğini onay olarak kabul edip toplantıyı kapatırım.',
        effectiveness: 3,
        rationale:
          'Hızlı kapanış sağlasa da dolaylı iletişim kültüründeki sessizliği onay sanmak gizli uygulama risklerini gözden kaçırır. Ortak sahiplenme oluşmadığı için teslimatta aksama çıkar.',
      },
      {
        id: 'B',
        text: 'İletişim tonunu kapsayıcı biçimde çerçevelerim; tüm ekiplerin gerçek engellerini paylaşabilmesi için yapılandırılmış tur ve yazılı/net teyit soruları kullanır, toplantı sonunda kararları, sorumluları ve tarihleri tek bir ortak özetle herkesin onayına sunarım.',
        effectiveness: 4,
        rationale:
          'Kültürel iletişim tarzı farklarını fark ederek hem baskın hem çekingen paydaşlar için güvenli ve eşit söz alanı açar. Yazılı özet ve açık teyit mekanizmasıyla yanlış anlama riskini sıfırlar.',
      },
      {
        id: 'C',
        text: 'Sert konuşan ekibi toplantı ortasında diğerlerine karşı saygısız davranmakla eleştirir, ortam yumuşayana kadar gündem maddelerini ertelerim.',
        effectiveness: 1,
        rationale:
          'Doğrudan iletişim stilini kişisel saygısızlık olarak etiketlemek kültürel gerilimi tırmandırır ve savunmacılık yaratır. Ayrıca projenin kritik kararlarının alınmasını gereksiz yere bloke eder.',
      },
      {
        id: 'D',
        text: 'Ortak toplantıda uzlaşma zor göründüğü için ortak oturumu iptal edip bundan sonra her bölge ekibiyle yalnızca ayrı ayrı ikili e-postalar üzerinden iletişim kurarım.',
        effectiveness: 2,
        rationale:
          'Anlık gerilimden kaçınsa da çapraz görünürlüğü ortadan kaldırır, bilgi siloları oluşturur ve ekipler arasındaki koordinasyon maliyetini kalıcı biçimde yükseltir.',
      },
    ],
  },
];

export const consistencyDimensions: ConsistencyDimension[] = [
  {
    id: 'sorumluluk',
    name: 'Sorumluluk ve İş Disiplini',
    description:
      'Planlı çalışma, ayrıntı ve kalite takibi, teslim tarihlerine sadakat ve başladığı işi sonuçlandırma eğilimini ölçer.',
  },
  {
    id: 'stres-dayaniklilik',
    name: 'Duygusal Dayanıklılık ve Baskı Yönetimi',
    description:
      'Yüksek tempo, belirsizlik, eleştiri ve beklenmedik aksaklıklar karşısında soğukkanlılığını koruma ve toparlanma düzeyini ölçer.',
  },
  {
    id: 'isbirligi',
    name: 'İşbirliği ve Paydaş Duyarlılığı',
    description:
      'Ortak hedefler için uyum içinde çalışma, farklı görüşleri dinleme ve yapıcı ilişkiler kurma eğilimini ölçer.',
  },
  {
    id: 'etki-liderlik',
    name: 'İnisiyatif ve Yönetsel Etki',
    description:
      'Belirsiz durumlarda sorumluluk alma, ekibi harekete geçirme, yön belirleme ve yapıcı etki oluşturma eğilimini ölçer.',
  },
  {
    id: 'ogrenme-ceviklik',
    name: 'Öğrenme Çevikliği ve Değişim Açıklığı',
    description:
      'Yeni yöntemleri deneme, geri bildirimi gelişim fırsatına dönüştürme ve değişen koşullara uyum sağlama eğilimini ölçer.',
  },
  {
    id: 'etik-tutarlilik',
    name: 'Kural Uyumu ve Şeffaf İletişim',
    description:
      'Baskı altında dahi ilke ve prosedürlere bağlı kalma, hataları açıkça paylaşma ve tutarlı davranma eğilimini ölçer.',
  },
];

export const consistencyItems: ConsistencyItem[] = [
  // Blok 1 (1–6)
  {
    id: 'ci-01',
    dimensionId: 'sorumluluk',
    text: 'Bir işi teslim etmeden önce kritik ayrıntıları ve doğruluğunu sistematik olarak kontrol ederim.',
    reverse: false,
    pairId: 'P1',
  },
  {
    id: 'ci-02',
    dimensionId: 'stres-dayaniklilik',
    text: 'Yoğun zaman baskısı altında çalışırken bile soğukkanlılığımı koruyup adım adım ilerleyebilirim.',
    reverse: false,
  },
  {
    id: 'ci-03',
    dimensionId: 'isbirligi',
    text: 'Bir anlaşmazlık yaşandığında önce karşı tarafın bakış açısını anlamaya çalışıp ortak bir zemin ararım.',
    reverse: false,
    pairId: 'P3',
  },
  {
    id: 'ci-04',
    dimensionId: 'etki-liderlik',
    text: 'Grup içinde karar alınması gerektiğinde öne çıkmak yerine çoğunlukla başkalarının yönlendirmesini izlemeyi tercih ederim.',
    reverse: true,
  },
  {
    id: 'ci-05',
    dimensionId: 'ogrenme-ceviklik',
    text: 'İşimi daha verimli hale getirebilecek yeni yöntemleri ve araçları öğrenip denemekten keyif alırım.',
    reverse: false,
    pairId: 'P5',
  },
  {
    id: 'ci-06',
    dimensionId: 'etik-tutarlilik',
    text: 'Çalışma sürecinde bir hata yaptığımda, fark edilmese bile bunu ilgili kişilerle açıkça paylaşırım.',
    reverse: false,
  },

  // Blok 2 (7–12)
  {
    id: 'ci-07',
    dimensionId: 'stres-dayaniklilik',
    text: 'Gün içindeki planlarım aniden değiştiğinde paniğe kapılmadan yeni duruma hızla odaklanabilirim.',
    reverse: false,
    pairId: 'P2',
  },
  {
    id: 'ci-08',
    dimensionId: 'etki-liderlik',
    text: 'Görev paylaşımının belirsiz olduğu durumlarda inisiyatif alarak ekibi organize eder ve ilk adımı başlatırım.',
    reverse: false,
    pairId: 'P4',
  },
  {
    id: 'ci-09',
    dimensionId: 'sorumluluk',
    text: 'Birden fazla görev üst üste geldiğinde işleri son ana bırakma eğilimim artar.',
    reverse: true,
  },
  {
    id: 'ci-10',
    dimensionId: 'etik-tutarlilik',
    text: 'Hedef ve süre baskısı yüksek olsa da belirlenmiş prosedür ve güvenlik kurallarından ödün vermem.',
    reverse: false,
    pairId: 'P6',
  },
  {
    id: 'ci-11',
    dimensionId: 'isbirligi',
    text: 'Kendi işim tamamlansa bile yoğunluk yaşayan ekip arkadaşlarıma destek teklif ederim.',
    reverse: false,
  },
  {
    id: 'ci-12',
    dimensionId: 'ogrenme-ceviklik',
    text: 'İş yapış biçimimde eleştiri aldığımda yeni bir yol aramak yerine mevcut yöntemimi savunmaya yönelirim.',
    reverse: true,
  },

  // Blok 3 (13–18)
  {
    id: 'ci-13',
    dimensionId: 'etki-liderlik',
    text: 'Farklı beklentileri olan paydaşları ortak bir hedef etrafında ikna etmek için aktif rol üstlenirim.',
    reverse: false,
  },
  {
    id: 'ci-14',
    dimensionId: 'sorumluluk',
    text: 'Haftalık işlerimi öncelik sırasına göre yazılı olarak takip eder ve verdiğim teslim sözlerine sadık kalırım.',
    reverse: false,
  },
  {
    id: 'ci-15',
    dimensionId: 'ogrenme-ceviklik',
    text: 'Zorlu bir projenin ardından nelerin daha iyi yapılabileceğini değerlendirip sonraki çalışmama uygularım.',
    reverse: false,
  },
  {
    id: 'ci-16',
    dimensionId: 'stres-dayaniklilik',
    text: 'İş yerinde sert bir geri bildirim aldığımda bu durum uzun süre zihnimi meşgul eder ve odağımı düşürür.',
    reverse: true,
  },
  {
    id: 'ci-17',
    dimensionId: 'etik-tutarlilik',
    text: 'Gerginliği önlemek için olumsuz bir durumu paydaşlara olduğundan biraz daha iyi göstermek zaman zaman makul olabilir.',
    reverse: true,
  },
  {
    id: 'ci-18',
    dimensionId: 'isbirligi',
    text: 'Ekip içinde farklı görüşleri uzlaştırmakla uğraşmak yerine kendi çözümümü tek başıma uygulamayı daha pratik bulurum.',
    reverse: true,
  },

  // Blok 4 (19–24)
  {
    id: 'ci-19',
    dimensionId: 'ogrenme-ceviklik',
    text: 'Uzmanlık alanımın dışındaki bir konuda sorumluluk almam gerektiğinde hızla araştırma yapıp adapte olurum.',
    reverse: false,
  },
  {
    id: 'ci-20',
    dimensionId: 'isbirligi',
    text: 'Toplantılarda daha az söz alan ekip üyelerinin görüşlerini de duymaya özen gösteririm.',
    reverse: false,
  },
  {
    id: 'ci-21',
    dimensionId: 'etik-tutarlilik',
    text: 'Bir konuda karar alırken kişisel yakınlıktan bağımsız olarak tüm ekip üyelerine aynı ölçütleri uygularım.',
    reverse: false,
  },
  {
    id: 'ci-22',
    dimensionId: 'sorumluluk',
    text: 'Hızlı ilerlemek istediğim zamanlarda işin ince ayrıntılarını kontrol etmeden teslim ettiğim olur.',
    reverse: true,
    pairId: 'P1',
  },
  {
    id: 'ci-23',
    dimensionId: 'etki-liderlik',
    text: 'Süreçte aksayan bir nokta fark ettiğimde talimat beklemeden iyileştirme önerisi geliştirir ve gündeme taşırım.',
    reverse: false,
  },
  {
    id: 'ci-24',
    dimensionId: 'stres-dayaniklilik',
    text: 'Zorlayıcı ve yorucu bir kriz gününün ardından enerjimi toplayıp ertesi güne dengeli biçimde başlayabilirim.',
    reverse: false,
  },

  // Blok 5 (25–30)
  {
    id: 'ci-25',
    dimensionId: 'isbirligi',
    text: 'Bir iş tartışmasında kendi haklılığımı kanıtlamak benim için karşı tarafla uzlaşmaktan daha önemlidir.',
    reverse: true,
    pairId: 'P3',
  },
  {
    id: 'ci-26',
    dimensionId: 'etik-tutarlilik',
    text: 'Denetim veya görünür takip olmadığında standart kayıt ve raporlama adımlarından bazılarını atlayabilirim.',
    reverse: true,
  },
  {
    id: 'ci-27',
    dimensionId: 'stres-dayaniklilik',
    text: 'Önceden kurduğum iş planı beklenmedik bir değişiklikle bozulduğunda kolayca huzursuz olur ve gerginleşirim.',
    reverse: true,
    pairId: 'P2',
  },
  {
    id: 'ci-28',
    dimensionId: 'ogrenme-ceviklik',
    text: 'Alışık olduğum çalışma düzenini değiştirip yeni bir sistem veya yöntem öğrenmek bana gereksiz yük gibi gelir.',
    reverse: true,
    pairId: 'P5',
  },
  {
    id: 'ci-29',
    dimensionId: 'sorumluluk',
    text: 'Zorluklarla karşılaşsam dahi üstlendiğim bir görevi yarım bırakmadan planlanan standarda ulaştırırım.',
    reverse: false,
  },
  {
    id: 'ci-30',
    dimensionId: 'etki-liderlik',
    text: 'Sorumluluk sınırları net değilse birinin çıkıp görev dağıtmasını bekler, kendim yönlendirme yapmaktan kaçınırım.',
    reverse: true,
    pairId: 'P4',
  },

  // Blok 6 (31–36)
  {
    id: 'ci-31',
    dimensionId: 'sorumluluk',
    text: 'Dosya, not ve görev listelerimi düzenli tutmakta zorlandığım için zaman zaman takibi kaybederim.',
    reverse: true,
  },
  {
    id: 'ci-32',
    dimensionId: 'stres-dayaniklilik',
    text: 'Birden fazla aksaklık aynı anda yaşandığında duygularımı iş ortamında kontrol etmekte zorlanırım.',
    reverse: true,
  },
  {
    id: 'ci-33',
    dimensionId: 'etik-tutarlilik',
    text: 'Kritik bir hedefi zamanında yakalamak için bazı prosedür veya kuralları geçici olarak esnetmek kabul edilebilir.',
    reverse: true,
    pairId: 'P6',
  },
  {
    id: 'ci-34',
    dimensionId: 'isbirligi',
    text: 'Başka birimlerin yaşadığı operasyonel sorunlara çözüm aramak kendi işimden gereksiz zaman çalar.',
    reverse: true,
  },
  {
    id: 'ci-35',
    dimensionId: 'ogrenme-ceviklik',
    text: 'Belirsizlik içeren yeni görevler yerine kuralları yıllardır değişmeyen rutin işleri belirgin biçimde tercih ederim.',
    reverse: true,
  },
  {
    id: 'ci-36',
    dimensionId: 'etki-liderlik',
    text: 'Toplantılarda çekişmeli bir konu açıldığında fikir savunmak yerine sessiz kalmayı daha güvenli bulurum.',
    reverse: true,
  },
];
