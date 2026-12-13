import type { CrisisScenario } from './types';

export const crisisScenarios: CrisisScenario[] = [
  {
    id: 'kriz-ctot-irrops',
    title: 'Zincirleme CTOT/ATFM Rötarı ve Ekip Görev Süresi (FTL) Sınırı',
    category: 'Ağ ve IRROPS Yönetimi',
    concepts: ['CTOT / ATFM', 'FTL Sınırı', 'AOC Koordinasyonu', 'Yolcu Bakımı', 'Paralel Delegasyon'],
    context:
      'Kurgusal Orta Avrupa istasyonunda (XAV) akşam yoğun dalgasında üç seferiniz (FL-412, FL-414 ve FL-416) art arda operasyon görüyor. Bölgesel hava sahası yoğunluğu nedeniyle hava trafik akış yönetiminden (ATFM) ilk sefere 2 saat 35 dakikalık CTOT kısıtı geliyor. İkinci seferin gelişi 80 dakika sarkıyor; üçüncü seferin kokpit ekibi ise uçuş görev süresi (FTL) sınırına yaklaşıyor. Terminalde 430\'dan fazla yolcu ve 75 aktarmalı yolcu bekliyor.',
    stakeholders: [
      'Merkez Operasyon Kontrol (AOC / OCC)',
      'Yer Hizmetleri Sağlayıcısı (GHA — Kapı ve Rampa Amirleri)',
      'Uçuş ve Kabin Ekipleri (FTL Takibi)',
      'Havalimanı Operasyon Merkezi ve Slot / A-CDM Birimi',
      'Terminaldeki Yolcular ve Aktarmalı Yolcu Grupları',
    ],
    operationalPoints: [
      'ATFM/CTOT kısıtlarında kalkış tolerans penceresi ve erken hazır bildirimi (REA) süreçleri AOC ve havalimanı akış birimiyle eş zamanlı koordine edilir (uygulama detayları bölgesel hava sahası ve kurum prosedürüne göre değişebilir).',
      'Ekip görev süresi (FTL) sınırları emniyet gereği pazarlık konusu değildir; süre aşımı riskinde önceliklendirme veya ekip değişimi kararı AOC ile birlikte zamanında alınır.',
      'Uzun süreli gecikmelerde yolcuları uçak içinde uzun süre bekletmemek, düzenli ve şeffaf bilgilendirme yapmak ve bölgesel yolcu hakları ilkeleri doğrultusunda ikram/iletişim/konaklama bakım hazırlığını erken başlatmak esastır (bakım eşikleri ev sahibi ülke mevzuatı ve kurum prosedürüne göre değişebilir).',
      'Gecikme kodları (ör. hava trafik akışı ile istasyon kaynaklı reaksiyoner gecikmelerin ayrımı) manipüle edilmeden, gerçekleşen kök nedene uygun şekilde kayıt altına alınır.',
    ],
    steps: [
      {
        stepNo: 1,
        timeLabel: 'T+0 dk',
        event:
          'FL-412 için 2 saat 35 dakikalık CTOT mesajı sisteme düştü. Kapıda yolcular birikmeye başladı; GHA kapı amiri "Yolcuları hemen uçağa alıp kapıyı kapatalım, belki slot öne çekilir" önerisinde bulunuyor.',
        question: 'İlk 5 dakikada komuta ve yolcu yönetimi açısından nasıl bir karar alırsınız?',
        options: [
          {
            id: 'a',
            text: 'Kapı ekranına yalnızca "gecikmeli" yazdırıp 30 dakika boyunca yeni CTOT güncellemesi gelmesini beklerim.',
            consequence:
              'Bilgisizlik kapıdaki gerilimi tırmandırır; yolcular sosyal medyadan şikâyete başlar ve ikram tedariki son dakikaya sıkışır.',
            explanation:
              'Pasif bekleme belirsizliği büyütür. Krizin ilk dakikalarında kesin bilgi olmasa bile şeffaf ilk bilgilendirme ve ön hazırlık şarttır.',
            quality: 2,
          },
          {
            id: 'b',
            text: 'Binişi bekletirim; AOC ile anlık temas kurup REA ile slot iyileştirme ihtimalini ve FL-416 ekibinin kalan FTL marjını teyit eder, aynı anda kapıda ilk şeffaf anonsu ve bakım (ikram/kupon) hazırlığını başlatırım.',
            consequence:
              'Üç seferin öncelik haritası AOC ile netleşir, yolcular gereksiz yere kabinde mahsur kalmaz ve bakım hazırlığı erkenden devreye girer.',
            explanation:
              'Güçlü istasyon liderliği ilk anda hem ağ/FTL resmini görür hem de yolcu konforu ile bakım yükümlülüğünü proaktif yönetir.',
            quality: 4,
          },
          {
            id: 'c',
            text: 'GHA amirinin önerisini kabul edip yolcuları uçağa aldırır, kapıyı kapatıp slotun öne çekilmesini beklerim.',
            consequence:
              'Yolcular kabinde 2 saatten fazla beklemek zorunda kalır; kabin sıcaklığı, sağlık riski ve olası iptalde tahliye krizi doğar.',
            explanation:
              'Uzun CTOT belirsizliğinde yolcuyu uçağa kapatmak hem yolcu güvenliği hem de tarmac bekleme riskleri açısından kritik bir hatadır.',
            quality: 1,
          },
          {
            id: 'd',
            text: 'Binişi bekletip AOC\'ye yazılı mesaj atarım ve kapıda kısa bir anons yaptırırım; ancak FL-416\'nın FTL durumunu ikinci aşamaya bırakırım.',
            consequence:
              'FL-412 tarafında ilk sakinlik sağlanır fakat FL-416 için kritik olan FTL penceresi geç fark edildiği için müdahale alanı daralır.',
            explanation:
              'Binişi bekletmek ve anons yapmak doğrudur ancak çoklu uçuş krizinde diğer seferlerin FTL sınırını en başta taramak gerekir.',
            quality: 3,
          },
        ],
      },
      {
        stepNo: 2,
        timeLabel: 'T+20 dk',
        event:
          'AOC, FL-416\'nın kokpit ekibinin 55 dakika içinde FTL sınırına ulaşacağını bildirdi. Aynı anda FL-412 yolcuları aktarma kaçırma endişesiyle kapı kontuarına yüklendi ve 75 aktarmalı yolcu alternatif soruyor.',
        question: 'Aynı anda üç iş akışı patlak verdi; ekibi ve kaynakları nasıl organize edersiniz?',
        options: [
          {
            id: 'a',
            text: 'Önce FL-412 kapısında bizzat kalıp aktarmalı yolcuların sorularını tek tek yanıtlarım; FL-416\'yı ekip kendi çözsün diye GHA\'ya bırakırım.',
            consequence:
              'Mikro yönetim nedeniyle istasyon komuta merkezi boş kalır; FL-416 hızlandırılmadığı için FTL aşımıyla iptal riskine girer.',
            explanation:
              'İstasyon yöneticisi tek bir noktada operatörleşmemeli; paralel delegasyonla en yüksek ağ etkili riski komuta etmelidir.',
            quality: 1,
          },
          {
            id: 'b',
            text: 'GHA\'dan FL-416\'ya ekstra ramp ekibi isterim ve aktarmalı yolculara beklemelerini söyletip AOC\'den toplu yeniden biletleme listesi gelmesini beklerim.',
            consequence:
              'FL-416 için adım atılsa da aktarmalı yolcuların hazırlığı pasif kalır ve kapıdaki yoğunluk kontrolsüz biçimde büyür.',
            explanation:
              'Kaynak önceliklendirmesi olumludur ancak aktarmalı yolcular için eş zamanlı biletleme/sıralama akışı başlatılmadığı için tıkanıklık sürer.',
            quality: 3,
          },
          {
            id: 'c',
            text: 'Üç paralel kol kurarım: bir ekip FL-412\'de ikram/bilgilendirme dağıtır, biletleme ekibi 75 aktarmalı yolcuyu önceliklendirip alternatif çalışır; ben AOC ve GHA amirleriyle FL-416 için öncelikli hızlı turnaround ve kapı düzenini bizzat koordine ederim.',
            consequence:
              'Üç iş akışı çakışmadan ilerler; FL-416 FTL penceresi içinde kalkışa hazırlanır, kapıda kuyruk ve belirsizlik yönetilebilir seviyeye iner.',
            explanation:
              'Net görev paylaşımı, açık kontrol noktaları ve kritik ağ önceliğine (FTL) odaklanma IRROPS komutasının temelidir.',
            quality: 4,
          },
          {
            id: 'd',
            text: 'Her üç sefer için şimdiden toplu otel rezervasyonu ve otobüs siparişi verdirip yolcuları iptal ihtimaline hazırlamaya başlarım.',
            consequence:
              'AOC iptal kararı olmadan gereksiz taahhüt ve maliyet doğar; yolcularda panik ve erken uçuş iptali algısı oluşur.',
            explanation:
              'Ön kapasite sorgusu yapılabilir ancak AOC kararı olmadan iptal algısı yaratan toplu aksiyon almak erken ve maliyetli bir tepkidir.',
            quality: 2,
          },
        ],
      },
      {
        stepNo: 3,
        timeLabel: 'T+45 dk',
        event:
          'AOC\'den iyi haber geldi: FL-412\'nin CTOT\'u 40 dakika öne çekildi ve yeni kalkış penceresine 35 dakika var. Ancak ikram kuponu alan 14 yolcu terminalin uzak noktasında, 3 yolcu ise henüz kontuara dönmedi.',
        question: 'Yeni CTOT penceresini kaçırmadan, emniyet ve yolcu yönetimini nasıl dengelersiniz?',
        options: [
          {
            id: 'a',
            text: 'Terminal geneli sesli çağrı, mobil/SMS bilgilendirme ve saha görevlileriyle yolcuları hızla kapıya yönlendiririm; kesinleşmiş kapı kapanış saatini belirleyip gelmeyen olursa bagaj-yolcu mutabakatı (bagaj indirme) ve güncel Loadsheet hazırlığını paralel başlatırım.',
            consequence:
              '12 yolcu dakikalar içinde binişe yetişir; gelmeyen 2 yolcunun bagajı güvenlik prosedürüne uygun indirilip güncel Loadsheet ile slot penceresi yakalanır.',
            explanation:
              'Aktif yolcu toplama ile bagaj mutabakatı ve ağırlık-denge disiplinini birleştirmek hem slotu hem emniyeti korur.',
            quality: 4,
          },
          {
            id: 'b',
            text: '14 yolcunun tamamı dönene kadar kapıyı açık tutarım; CTOT kaçarsa AOC yeni slot alsın diye beklerim.',
            consequence:
              'CTOT tolerans penceresi kaçar, uçak yeni uzun kısıta düşer ve bu kez FL-412 ekibi de FTL sınırına dayanır.',
            explanation:
              'Belirsiz bekleme tekil yolcu uğruna uçağın tamamını ve sonraki rotasyonu riske atar.',
            quality: 2,
          },
          {
            id: 'c',
            text: 'Yalnızca kapı bölgesinde anons yaptırıp 15 dakika beklerim; dönmeyen yolcuların biletlerini kapattırıp kalan yolcularla binişi sürdürürüm.',
            consequence:
              'Uzak bölgedeki bazı yolcular anonsu duymadığı için gereksiz yere uçuşu kaçırır ve bagaj indirme işlemi son dakikada ek gecikme yaratır.',
            explanation:
              'Zaman sınırı koymak doğru olsa da terminal geneli aktif arama ve erken bagaj tespiti yapılmadığı için gereksiz mağduriyet ve zaman kaybı doğar.',
            quality: 3,
          },
          {
            id: 'd',
            text: 'Slot kaçmasın diye gelmeyen 3 yolcunun bagajlarını indirmeden kapıyı kapatıp uçağı hemen push-back\'e veririm.',
            consequence:
              'Uçağa binmeyen yolcunun bagajının uçakta kalması ciddi havacılık güvenliği ihlalidir; uçak geri çevrilir ve resmi soruşturma açılır.',
            explanation:
              'Zaman baskısı hiçbir koşulda yolcu-bagaj eşleştirmesi (baggage reconciliation) kuralının önüne geçemez.',
            quality: 1,
          },
        ],
      },
      {
        stepNo: 4,
        timeLabel: 'T+90 dk',
        event:
          'FL-416 FTL sınırını aşmadan kalktı, FL-412 yeni CTOT ile ayrıldı. FL-414 ise geç geliş nedeniyle rötarlı kapandı. GHA vardiya amiri "Tüm rötar kodlarını hava trafiği (ATFM) yazalım, istasyon KPI\'ı zarar görmesin" diye önerdi.',
        question: 'Kriz kapanışında kayıt, raporlama ve ekip takibini nasıl tamamlarsınız?',
        options: [
          {
            id: 'a',
            text: 'Rötar kodlarını doğru kaydettiririm ve AOC\'ye kısa bir bilgi mesajı atarım; ancak aktarma kaçıran yolcuların otel/yeniden biletleme takibini ertesi günün vardiyasına bırakırım.',
            consequence:
              'Veri bütünlüğü korunur fakat terminalde kalan aktarmalı yolcuların gece bakım süreci aksar ve şikâyetler artar.',
            explanation:
              'Doğru rötar kodu önemli olsa da kriz, terminaldeki son mağdur yolcu güvenle yönlendirilmeden kapanmış sayılmaz.',
            quality: 3,
          },
          {
            id: 'b',
            text: 'GHA amirinin önerisini kabul edip tüm gecikmeleri hava trafik koduna yazdırırım ki istasyon OTP hedefi etkilenmesin.',
            consequence:
              'Operasyonel veri manipüle edilir; merkez denetiminde gerçek darboğazlar gizlendiği ortaya çıkar ve güvenilirlik zedelenir.',
            explanation:
              'Rötar kodlarını makyajlamak hem etik/uyum ihlalidir hem de gerçek kök neden iyileştirmesini engeller.',
            quality: 1,
          },
          {
            id: 'c',
            text: 'Herhangi bir özet rapor yazmadan vardiyayı kapatır, konuyu haftalık olağan toplantıda sözlü aktarmaya bırakırım.',
            consequence:
              'AOC ve gece vardiyası kalan yolcu yükü, maliyet ve rötar nedenleri konusunda bilgisiz kalır.',
            explanation:
              'Kriz sonrası yazılı devir ve özet olmadan vardiya kapatmak operasyonel sürekliliği bozar.',
            quality: 2,
          },
          {
            id: 'd',
            text: 'GHA\'nın önerisini net biçimde reddedip her seferin rötar kodunu gerçek kök nedene (ATFM, geç geliş, reaksiyoner) göre kaydederim; kalan aktarmalı yolcuların bakım/yönlendirme kapanışını doğrulayıp AOC\'ye yazılı durum özeti ve vardiya devri iletirim.',
            consequence:
              'Veri dürüstlüğü korunur, yolcuların tamamı izlenebilir biçimde kapanır ve sonraki vardiya ile merkez net tablo üzerinden devam eder.',
            explanation:
              'Hesap verebilirlik, doğru kök neden kaydı, eksiksiz yolcu kapanışı ve yazılı devir kriz yönetiminin son halkasıdır.',
            quality: 4,
          },
        ],
      },
    ],
    modelResponse:
      'Zincirleme ATFM/CTOT ve FTL krizinde istasyon yöneticisi ilk dakikalarda AOC ile ağ önceliğini (özellikle FTL riskli seferi) netleştirir; yolcuları uzun süre kabine kapatmadan şeffaf iletişim ve bakım hazırlığını başlatır. Paralel delegasyonla bakım, aktarma/rebooking ve hızlı turnaround akışlarını aynı anda yönetir; slot öne çekildiğinde bagaj-yolcu eşleştirmesi ve güncel Loadsheet disiplininden taviz vermez. Kapanışta ise rötar kodlarını manipüle etmeden doğru kök nedene işler ve tüm yolcu kapanışını yazılı devirle doğrular.',
    communicationTemplate:
      'Sayın Yolcularımız, [Uçuş No] seferimiz bölgesel hava sahası trafik akış kısıtlamaları nedeniyle planlanan saatten gecikmeli gerçekleştirilecektir. Güncel tahmini kalkış saatimiz [Saat] olup, slot iyileştirmesi için operasyon merkezimizle anlık koordinasyon yürütülmektedir. Bekleme süresince ikram kuponlarınız ve bilgilendirme desteğimiz [Kapı] noktasında sağlanmakta olup bir sonraki güncelleme en geç [Dakika] dakika içinde paylaşılacaktır.',
    linkedCompetencyIds: [
      'is-yuku-kriz-yonetimi',
      'planlama-onceliklendirme',
      'karar-verme-muhakeme',
      'musteri-hizmet-odaklilik',
    ],
  },
  {
    id: 'kriz-aog-yolcu-bakimi',
    title: 'Uçak Teknik Arızası (AOG) ve Yolcu Bakım / Konaklama Yönetimi',
    category: 'Teknik Aksaklık ve Yolcu Hakları',
    concepts: ['AOG Yönetimi', 'Yolcu Bakım ve Konaklama', 'PRM / UM Önceliği', 'Soğuk Zincir Kargo', 'Bagaj Mutabakatı'],
    context:
      'Kurgusal Batı Avrupa istasyonunda (XBR) 174 yolculu FL-208 seferinin kalkışına 30 dakika kala kokpit ekibi hidrolik/sensör uyarısı bildiriyor ve yerel hat bakım ekibi uçağı AOG (Aircraft on Ground) durumuna alıyor. Yedek parçanın merkezden bir sonraki seferle gelmesi en az 5 saat sürecek. Yolcular arasında 4 hareket kısıtlı yolcu (PRM), 2 refakatsiz çocuk (UM) ve ambar tarafında 2 adet sıcaklık kontrollü tıbbi kargo bulunuyor.',
    stakeholders: [
      'Yerel Hat Bakım (Line Maintenance) ve Merkez Teknik Kontrol',
      'Merkez Operasyon Kontrol (AOC) ve Biletleme / Rebooking Birimi',
      'Yer Hizmetleri Sağlayıcısı (Yolcu, Rampa ve Kargo Birimleri)',
      'Havalimanı PRM Yardım Hizmeti ve Anlaşmalı Oteller',
      'Yolcular (Öncelikle PRM, UM ve Aktarmalı Yolcular)',
    ],
    operationalPoints: [
      'Uçağın uçuşa elverişlilik ve tahmini hazır olma kararı tamamen yetkili bakım birimi ve kaptana aittir; istasyon yönetimi teknik ekibe zaman baskısı kurmaz.',
      'Uzun süreli teknik gecikme veya iptal ihtimalinde yazılı yolcu hakları bilgilendirmesi, ikram/iletişim, gerektiğinde konaklama-transfer ve alternatif uçuş/iade seçenekleri ilgili ev sahibi ülke yolcu hakları ilkeleri ve kurum prosedürüne uygun yürütülür (kapsam ve eşikler yetki alanına göre değişebilir).',
      'PRM yolcuların kesintisiz desteği ve UM (refakatsiz çocuk) yolcuların kesintisiz refakat/imzalı devir zinciri kriz anında öncelikli emniyet ve hizmet başlığıdır.',
      'Seyahatten vazgeçen yolcuların bagajlarının eksiksiz indirilmesi (bagaj mutabakatı) ve sıcaklık hassas (soğuk zincir) kargoların uygun depoya alınması geciktirilmeden koordine edilir.',
    ],
    steps: [
      {
        stepNo: 1,
        timeLabel: 'T+0 dk',
        event:
          'Hat bakım mühendisi parçanın yerelde olmadığını ve en erken 5 saatlik bekleme gerektiğini bildirdi. Kapıdaki yolcular binişin neden başlamadığını soruyor; 2 UM yolcu kapı görevlisinin yanında bekliyor.',
        question: 'İlk 10 dakikada teknik, yolcu ve kırılgan grup yönetimini nasıl kurarsınız?',
        options: [
          {
            id: 'a',
            text: 'Yolculara 5 saatlik gecikmeyi anons ettirip ikram kuponu dağıtımını başlatırım; AOC ile parçanın gelişini sorarım ama PRM ve UM yolcuları genel akış içinde yönetirim.',
            consequence:
              'Genel bilgilendirme sağlanır ancak hareket kısıtlı yolcular ve refakatsiz çocuklar kalabalıkta yorulur, aile bilgilendirmesi gecikir.',
            explanation:
              'Şeffaf anons ve bakım hazırlığı doğru başlangıçtır fakat kırılgan grupların (PRM/UM) özel koruma ve refakat planı ilk dakikada ayrılmalıdır.',
            quality: 3,
          },
          {
            id: 'b',
            text: 'Hat bakım mühendisine "parça gelene kadar geçici onay veremez misiniz, uçak kalksın" diyerek baskı yapar, yolculara bilgi vermeyi ertelerim.',
            consequence:
              'Emniyet kültürü ağır biçimde zedelenir; teknik ekip uçuşu zaten bırakmaz ve yolcular belirsizlik içinde gerilir.',
            explanation:
              'Teknik uçuşa elverişlilik kararına ticari veya zaman baskısı uygulamak kesinlikle kabul edilemez.',
            quality: 1,
          },
          {
            id: 'c',
            text: 'Teknik karara tam saygı gösterip AOC/Teknik ile parça ve yedek uçak ihtimalini netleştiririm; yolculara dürüst ilk bilgilendirmeyi ve yazılı haklar/ikram sürecini başlatırken PRM ve UM yolcular için sakin bekleme alanı, kesintisiz refakat ve aile bilgilendirmesini anında organize ederim.',
            consequence:
              'Emniyet odağı korunur, kapıda güven oluşur, kırılgan yolcular güvence altına alınır ve bakım süreci gecikmeden başlar.',
            explanation:
              'Teknik bağımsızlık, şeffaf ilk iletişim, bakım hazırlığı ve PRM/UM önceliğinin eş zamanlı kurulması örnek bir AOG açılışıdır.',
            quality: 4,
          },
          {
            id: 'd',
            text: 'Yolcular paniklemesin diye ekranlara "45 dakika gecikme" yazdırıp her saat başı süreyi azar azar uzatmayı planlarım.',
            consequence:
              'Yolcular tekrarlanan küçük ertelemelerle güvenini kaybeder, alternatif plan yapamaz ve kapıdaki öfke büyür.',
            explanation:
              'Bilinen uzun gecikmeyi parça parça açıklamak ("rolling delay" tuzağı) yolcu güvenini hızla tüketir.',
            quality: 2,
          },
        ],
      },
      {
        stepNo: 2,
        timeLabel: 'T+20 dk',
        event:
          'Gecikmenin en az 5–6 saat süreceği kesinleşti. 22 yolcu seyahatten vazgeçip bilet iadesi istiyor, 30 acil/aktarmalı yolcu aynı gün başka bir taşıyıcıya yönlendirme talep ediyor. Aynı anda rampa amiri ambar tarafında 2 adet sıcaklık kontrollü tıbbi kargo olduğunu hatırlattı.',
        question: 'Yolcu talepleri, bagaj ve özel kargo operasyonunu nasıl eş zamanlı yönetirsiniz?',
        options: [
          {
            id: 'a',
            text: 'Üç ayrı iş akışı atarım: iade isteyen 22 yolcunun bagaj indirme (offload) ve teslimini başlatırım; AOC/biletleme yetkisi dahilinde acil/aktarmalı yolcular için alternatif uçuşları çalıştırırım; kargo ekibine tıbbi kargoyu derhal soğuk zincir deposuna aldırıp sıcaklık kaydını tuttururum.',
            consequence:
              'Yolcu hakları şeffaf biçimde karşılanır, bagaj mutabakatı temiz kalır ve yüksek hassasiyetli tıbbi kargonun soğuk zinciri kırılmaz.',
            explanation:
              'AOG yönetiminde sadece terminal değil, rampa ve kargo etkilerinin (soğuk zincir, bagaj indirme) eş zamanlı ele alınması bütüncül saha hakimiyetidir.',
            quality: 4,
          },
          {
            id: 'b',
            text: 'Başka havayoluna aktarma maliyetli olacağı için tüm 30 acil yolcuyu 6 saat beklemeye yönlendirir, kargo konusunu uçuş kalkışına yakın değerlendiririm.',
            consequence:
              'Acil ve aktarmalı yolcular mağdur olur, tıbbi kargo ambarda sıcaklık eşiği dışına çıkarak bozulma riskine girer.',
            explanation:
              'Sadece kısa vadeli bilet maliyetine odaklanmak hem yolcu memnuniyetini hem yüksek değerli özel kargoyu riske atar.',
            quality: 2,
          },
          {
            id: 'c',
            text: 'İade isteyen 22 yolcunun biletini iptal ederim ama bagajlarını "zaman kaybetmeyelim, uçak kalkınca varıştan geri göndeririz" diyerek uçakta bırakırım.',
            consequence:
              'Sahipsiz bagaj uçuş güvenliği ihlali doğurur ve yolcuların eşyalarına erişim hakkı ihlal edilir.',
            explanation:
              'Seyahatten vazgeçen yolcunun bagajı uçakta kalamaz; güvenlik ve mülkiyet kuralları gereği eksiksiz indirilip teslim edilmelidir.',
            quality: 1,
          },
          {
            id: 'd',
            text: '22 yolcunun bagaj indirme ve iade işlemlerini başlatır, tıbbi kargoyu soğuk depoya aldırırım; ancak alternatif uçuş isteyen 30 yolcuyu çağrı merkezine yönlendiririm.',
            consequence:
              'Güvenlik ve kargo korunur fakat acil yolcular çağrı merkezinde yoğunluk nedeniyle beklemede kalır ve kapıdaki şikâyet artar.',
            explanation:
              'Bagaj ve kargo yönetimi yerindedir ancak istasyon biletleme/AOC desteğiyle aktif yönlendirme sunmak müşteri deneyimini belirgin biçimde yükseltir.',
            quality: 3,
          },
        ],
      },
      {
        stepNo: 3,
        timeLabel: 'T+45 dk',
        event:
          'AOC, yedek parçayı getirecek seferin de rötar yaptığını ve havalimanının gece uçuş kısıtı (curfew) nedeniyle FL-208\'in ertesi sabaha kalabileceğini bildirdi. Şehirde büyük bir fuar olduğu için havalimanı çevresindeki oteller hızla doluyor.',
        question: 'Geceleme olasılığı ve otel kıtlığı karşısında nasıl bir adım atarsınız?',
        options: [
          {
            id: 'a',
            text: 'Kesin iptal yazısı gelmeden hiçbir otelle görüşmem; sabah kalma kesinleşince arama yaparım.',
            consequence:
              'Fuar nedeniyle tüm uygun odalar tükenir; 120\'den fazla yolcu gece terminalde kalmak zorunda kalır.',
            explanation:
              'Kapasite kıtlığı varken kesin kararı bekleyip ön blokaj yapmamak ciddi bir planlama eksikliğidir.',
            quality: 2,
          },
          {
            id: 'b',
            text: 'Anlaşmalı otellerden oda sorması için bir personele görev veririm ancak PRM erişilebilir oda, transfer araçları ve yerel ikametli yolcular ayrımını sonraya bırakırım.',
            consequence:
              'Kısmi oda bulunur ama erişilebilir oda ve otobüs planı yetişmediği için transfer sırasında ciddi yığılma ve PRM mağduriyeti oluşur.',
            explanation:
              'Erken oda araştırması doğrudur fakat konaklama lojistiği ulaşım, erişilebilirlik ve yolcu segmentasyonuyla bir bütündür.',
            quality: 3,
          },
          {
            id: 'c',
            text: 'Yolculara "oteller dolu, herkes kendi kalacak yerini ayarlasın, şirket sorumluluk kabul etmiyor" şeklinde sözlü duyuru yaptırırım.',
            consequence:
              'Yolcu bakım yükümlülüğü açıkça ihlal edilir, itibar krizi ve yüksek denetim/tazminat riski doğar.',
            explanation:
              'Bakım ve konaklama sorumluluğunu reddetmek hem yolcu hakları ilkelerine hem kurumsal temsiliyet standartlarına aykırıdır.',
            quality: 1,
          },
          {
            id: 'd',
            text: 'AOC ile gece uçuş kısıtı karar saatini netleştirip opsiyonlu ön oda blokajını ve transfer araçlarını hemen başlatırım; PRM erişilebilir odalar, UM refakat/kurum prosedürü ve yerel ikametli yolcuların ulaşım seçeneklerini şimdiden segmente ederim.',
            consequence:
              'Ertesi sabaha sarkma kesinleştiğinde yolcular hızla ve düzenli biçimde otellere yönlendirilir; maliyet kontrollü, yolcu deneyimi sakin kalır.',
            explanation:
              'Opsiyonlu ön hazırlık, karar kesim saati (cut-off) yönetimi ve kırılgan yolcu segmentasyonu proaktif kriz planlamasıdır.',
            quality: 4,
          },
        ],
      },
      {
        stepNo: 4,
        timeLabel: 'T+90 dk',
        event:
          'AOC gece kısıtı nedeniyle seferin ertesi sabah 08:30\'a alındığını kesinleştirdi. Otele gidecek yolcular için bagaj teslimi, ertesi sabahki biniş zamanı, UM yolcuların durumu ve sabah vardiyası devri netleştirilmeli.',
        question: 'Gece konaklama geçişini ve ertesi sabahki yeniden kalkış hazırlığını nasıl güvenceye alırsınız?',
        options: [
          {
            id: 'a',
            text: 'Otel listesini dağıtıp görevimi tamamlarım; sabahki biniş, güncel yolcu sayısı ve soğuk zincir kargonun yeniden yüklenmesini sabah vardiyasının çözmesine bırakırım.',
            consequence:
              'Sabah vardiyası eksik bilgiyle başlar; iade/aktarma listesi karışır, soğuk zincir kargo ve UM devri son dakikada aksar.',
            explanation:
              'Gece devrinde yolcu listesi, özel kargo ve UM/PRM durumu eksiksiz teslim edilmezse kriz ertesi sabaha taşınır.',
            quality: 1,
          },
          {
            id: 'b',
            text: 'Yolculara yazılı yeni kalkış/transfer saatini ve iletişim kanalını veririm; acil ihtiyaç bagaj düzenini, UM yolcuların kurum prosedürüne uygun onaylı refakatini, soğuk zincir kargo yeniden yükleme saatini ve sabahki taze Loadsheet/manifesto kontrol listesini içeren yazılı devir dosyasını AOC ve sabah vardiyasıyla paylaşırım.',
            consequence:
              'Yolcular huzurla dinlenmeye geçer; ertesi sabah yeni manifesto, UM/PRM devri, kargo ve Loadsheet eksiksiz tamamlanarak sefer sorunsuz kalkar.',
            explanation:
              'Krizin ertesi güne sarktığı senaryolarda yazılı devir, net saat paylaşımı ve yeniden biniş doğrulama listesi operasyonel mükemmelliği sağlar.',
            quality: 4,
          },
          {
            id: 'c',
            text: 'Yolcuları otellere yönlendirip sabah vardiyasına telefonla kısa bilgi veririm; soğuk zincir kargo ve harcama kayıtlarını haftalık rapora bırakırım.',
            consequence:
              'Yolcu transferi büyük ölçüde tamamlanır fakat sözlü devirde bazı detaylar unutulur ve maliyet/kargo izlenebilirliği zayıflar.',
            explanation:
              'Sözlü devir yeterli değildir; çok bileşenli AOG operasyonları yazılı kontrol listesi ve anlık maliyet kaydı gerektirir.',
            quality: 3,
          },
          {
            id: 'd',
            text: 'Sadece otel faturasını kapatmaya odaklanıp yolculara "sabah havalimanına erken gelin, kapıyı ekrandan öğrenirsiniz" demekle yetinirim.',
            consequence:
              'Belirsiz transfer ve biniş saati nedeniyle ertesi sabah yolcular dağınık gelir, yeni rötar ve bagaj eşleştirme karmaşası oluşur.',
            explanation:
              'Net dönüş/transfer saati ve iletişim kanalı verilmeden yapılan konaklama ertesi sabah yeni bir operasyonal krize dönüşür.',
            quality: 2,
          },
        ],
      },
    ],
    modelResponse:
      'AOG krizinde istasyon yöneticisi teknik uçuşa elverişlilik kararını tamamen yetkili bakım birimine bırakır, zaman baskısı kurmaz. İlk andan itibaren "rolling delay" tuzağına düşmeden şeffaf bilgilendirme, yazılı haklar/bakım süreci ve PRM/UM önceliğini kurar. Seyahatten vazgeçenlerin bagaj mutabakatını, acil yolcuların yönlendirmesini ve sıcaklık hassas kargonun korunmasını paralel yürütür; geceleme riski doğduğunda opsiyonlu otel/transfer blokajı ve yazılı vardiya devriyle ertesi sabahın sorunsuz kalkışını güvenceye alır.',
    communicationTemplate:
      'Sayın Yolcularımız, [Uçuş No] seferimizi gerçekleştirecek uçağımızda tespit edilen teknik durum nedeniyle uçuş emniyetimiz gereği gerekli bakım çalışmaları yürütülmektedir. Güncel planlanan hareket saatimiz [Tarih / Saat] olup, bekleme ve konaklama sürecindeki ikram, transfer ve bilgilendirme haklarınız [Kapı / Kontuar] noktasında ekiplerimizce koordine edilmektedir. Özel destek ihtiyacı olan yolcularımızın görevlilerimize öncelikle bilgi vermesini rica ederiz.',
    linkedCompetencyIds: [
      'musteri-hizmet-odaklilik',
      'is-yuku-kriz-yonetimi',
      'etkili-iletisim',
      'sonuc-odaklilik-hesap-verebilirlik',
    ],
  },
  {
    id: 'kriz-rampa-hasari-erp',
    title: 'Rampa Ekipman Teması, Gövde Hasarı Şüphesi ve ERP Aktivasyonu',
    category: 'Rampa Emniyeti ve ERP',
    concepts: ['Stop Work Authority', 'Rampa Emniyeti', 'ERP Aktivasyonu', 'Adil Kültür (Just Culture)', 'Delil Muhafazası'],
    context:
      'Kurgusal Akdeniz bölge istasyonunda (XCM) FL-520 seferinin turnaround işlemi sırasında bir yer hizmeti bagaj yükleyici (belt loader) aracı geri manevra yaparken uçağın arka kargo kapısı çevresine temas ediyor. Operatör hafif panikle "sadece boya çizildi, sensör sağlam görünüyor" diyor. Biniş başlamak üzere, kalkışa 22 dakika var ve 162 yolcu kapıda bekliyor.',
    stakeholders: [
      'Kaptan Pilot ve Kabin Amiri',
      'Yerel Hat Bakım ve Merkez Teknik / Mühendislik',
      'Merkez Operasyon Kontrol (AOC) ve Emniyet Yönetim Sistemi (SMS / ERP)',
      'Yer Hizmetleri (GHA) Rampa Operatörü, Rampa Amiri ve Havalimanı Emniyet Birimi',
      'Kapıdaki Yolcular ve Yerel Otorite (Gerekli Bildirimler)',
    ],
    operationalPoints: [
      'Hava aracına en küçük temas dahi "görsel olarak önemsiz" kabul edilmez; operasyon derhal durdurulur (Stop Work Authority) ve yetkili teknik inceleme olmadan uçuşa devam edilmez.',
      'Olay yeri, ilgili yer destek ekipmanı (GSE) ve ilk bulgular delil bütünlüğü korunacak şekilde sabitlenir; yetkisiz müdahale veya gizleme kesinlikle önlenir.',
      'Adil Kültür (Just Culture) ilkesi gereği ilk öncelik suçlu aramak değil, insan sağlığını kontrol etmek, emniyeti güvenceye almak ve dürüst olay raporlamasını (SMS / zorunlu bildirimler — süre ve kanal kurum prosedürüne ve yerel mevzuata göre değişebilir) eksiksiz işletmektir.',
      'Hasarın ciddiyetine göre kurumun Acil Durum Planı (ERP) / olay eskalasyon zinciri devreye alınır; yolcu iletişimi ve dış/medya bilgi disiplini merkez onaylı çerçevede yürütülür.',
    ],
    steps: [
      {
        stepNo: 1,
        timeLabel: 'T+0 dk',
        event:
          'Rampa görevlisi telsizden temas bilgisini geçti ve "iz çok küçük, aracı geri çekip yüklemeye devam edelim mi?" diye soruyor. Kapıda biniş anonsu yapılmak üzere.',
        question: 'İlk 2 dakikada sahada hangi emniyet kararını verirsiniz?',
        options: [
          {
            id: 'a',
            text: 'Operasyonu derhal durdururum (Stop Work Authority): binişi bekletir, yaralanma olup olmadığını teyit eder, ekipmanı delil bütünlüğü için yerinde sabitleyip kaptan pilotu, yetkili hat bakım ekibini, havalimanı emniyet birimini ve AOC\'yi anında bilgilendiririm.',
            consequence:
              'Hava aracı ve personel emniyeti kesin olarak güvenceye alınır; teknik inceleme ve kök neden araştırması için olay yeri bozulmadan korunur.',
            explanation:
              'Gövde temasında tek kabul edilebilir ilk adım operasyonu durdurmak, insan sağlığını kontrol etmek, alanı korumak ve teknik/komuta zincirini devreye almaktır.',
            quality: 4,
          },
          {
            id: 'b',
            text: 'Aracı hemen geri çektirir, çizik küçükse yüklemeye devam ettirip uçuşu zamanında kaldırmaya çalışırım; raporu kalkıştan sonra yazarım.',
            consequence:
              'Gizli yapısal/basınçlandırma hasarıyla uçağın havalanması felaket riski yaratır; olay gizleme nedeniyle ağır emniyet ve hukuk ihlali doğar.',
            explanation:
              'Rampa temasının teknik onay olmadan geçiştirilmesi havacılıkta sıfır toleranslı en ağır emniyet ihlallerinden biridir.',
            quality: 1,
          },
          {
            id: 'c',
            text: 'Binişi bekletip hat bakım ekibini çağırırım ancak yolu açmak için yükleyici aracı hemen olay yerinden uzaklaştırırım ve kaptana teknik baktıktan sonra bilgi vermeyi düşünürüm.',
            consequence:
              'Uçuşa devam edilmemesi iyi olsa da aracın çekilmesi olay inceleme delillerini bozar ve kaptanın geç bilgilendirilmesi kokpit güvenini zedeler.',
            explanation:
              'Teknik çağırmak doğrudur fakat ekipmanı emniyet/yetkili onay olmadan yerinden oynatmamak ve kaptanı ilk dakikada bilgilendirmek zorunludur.',
            quality: 3,
          },
          {
            id: 'd',
            text: 'Rampa operatörünü hemen herkesin önünde sertçe azarlayıp görevden alırım, teknik ekibi çağırmadan önce fotoğraf çekmesini isterim.',
            consequence:
              'Panik büyür, Adil Kültür zedelenir, gelecekteki olayların saklanma riski artar ve asıl acil emniyet/komuta adımları gecikir.',
            explanation:
              'Krizin ilk dakikasında suçlama ve cezalandırma yerine emniyet kontrolü, sakinlik ve doğru eskalasyon önceliklidir.',
            quality: 2,
          },
        ],
      },
      {
        stepNo: 2,
        timeLabel: 'T+20 dk',
        event:
          'Hat bakım mühendisi gövde kaplamasında ezilme ve olası iç yapı hasarı şüphesi olduğunu, uçağın uzun süre yerde kalacağını ve merkez mühendislik değerlendirmesi gerekeceğini söyledi. Kapıda bekleyen bir yolcu pencereden olayı cep telefonuyla kaydedip "uçağa kamyon çarptı" diyerek yüksek sesle konuşuyor.',
        question: 'Teknik değerlendirme sürerken ERP/AOC koordinasyonu ve kapı/medya disiplinini nasıl yönetirsiniz?',
        options: [
          {
            id: 'a',
            text: 'Yolcunun yanına gidip telefonunu kapatmasını ve çektiği görüntüyü silmesini talep ederim.',
            consequence:
              'Tartışma büyür, yeni görüntüler çekilir ve kurum açısından çok daha büyük bir iletişim ve hukuk krizine yol açar.',
            explanation:
              'Yolcunun cihazına müdahale etme yetkiniz yoktur; çatışma yerine şeffaf ve sakin kurumsal bilgilendirme yapılmalıdır.',
            quality: 1,
          },
          {
            id: 'b',
            text: 'AOC ve ilgili emniyet/ERP birimini güncel teknik tespitle bilgilendirip yedek uçak/yolcu kurtarma planını isterim; kapıda bizzat görünür olarak doğrulanmış, sakin ve teknik detaya girmeyen şeffaf bir anons yapar, dış/basın sorularını merkez iletişim prosedürüne yönlendiririm.',
            consequence:
              'Yolculardaki söylenti ve panik hızla yatışır, AOC kurtarma planını erken başlatır ve kurumsal bilgi disiplini korunur.',
            explanation:
              'Doğrulanmış bilgiyle sakin görünür liderlik, erken AOC eskalasyonu ve medya disiplini hasar/ERP süreçlerinin omurgasıdır.',
            quality: 4,
          },
          {
            id: 'c',
            text: 'AOC\'ye teknik raporu iletirim ama kapıda hiçbir açıklama yaptırmadan sadece ikram kuponu dağıttırırım.',
            consequence:
              'Yolcular gördükleri olayla sessizlik arasındaki çelişki nedeniyle güvensizlik hisseder; söylentiler hızla yayılır.',
            explanation:
              'Gözle görülen bir olayda sessiz kalmak söylentiyi büyütür; spekülasyon yapmadan, emniyet vurgulu sade bilgilendirme gerekir.',
            quality: 2,
          },
          {
            id: 'd',
            text: 'Kapıda sakin bir anons yaptırıp AOC\'ye uçağın gecikeceğini yazarım; ancak olası ERP/emniyet eskalasyonu ve delil/kayıt koordinasyonunu teknik rapor kesinleşene kadar bekletirim.',
            consequence:
              'Kapıdaki anlık gerginlik azalır ama merkez emniyet/ERP ve yedek uçak hazırlığı değerli zaman kaybeder.',
            explanation:
              'Kapı iletişimi iyidir fakat yapısal hasar şüphesinde eskalasyon ve kayıt toplama kesin raporu beklemeden paralel yürütülmelidir.',
            quality: 3,
          },
        ],
      },
      {
        stepNo: 3,
        timeLabel: 'T+45 dk',
        event:
          'Merkez teknik inceleme nedeniyle uçağın bugün uçamayacağı netleşti ve AOC 4 saat sonrası için yedek uçak planlıyor. Havalimanı emniyet sorumlusu ve GHA müdürü olayın tutanağını imzalamak için yanınıza geldi; GHA müdürü "operatörün eğitim kaydını sonra tamamlarız, raporda sadece kaygan zemin yazalım" diye ima etti.',
        question: 'Olay inceleme, belge bütünlüğü ve GHA ilişkisinde nasıl bir tutum sergilersiniz?',
        options: [
          {
            id: 'a',
            text: 'GHA ile günlük ilişkiyi bozmamak için tutanakta yalnızca hava/zemin koşullarını vurgulamayı kabul ederim.',
            consequence:
              'Kök neden gizlenir; hem hukuki/sigorta sorumluluğu zarar görür hem de benzer bir kaza yeniden yaşanma riski taşır.',
            explanation:
              'Emniyet kayıtlarında gerçeği esnetmek kabul edilemez; kısa vadeli uyum uğruna sistemik risk gizlenemez.',
            quality: 1,
          },
          {
            id: 'b',
            text: 'Tutanağa imza atmayı tamamen reddedip GHA müdürüyle yüksek sesle tartışarak toplantıdan ayrılırım.',
            consequence:
              'Paydaş iş birliği kopar, resmi belge akışı aksar ve havalimanı otoritesi nezdinde kurumsal temsiliyet zayıflar.',
            explanation:
              'İlkeli duruş sert çatışma gerektirmez; profesyonel, olguya dayalı ve diplomatik bir çizgi korunmalıdır.',
            quality: 2,
          },
          {
            id: 'c',
            text: 'GHA\'nın önerisini kibarca reddedip tutanağın yalnızca gözlemlenen olgularla yazılmasını sağlarım; ancak operatörle destekleyici/Adil Kültür temelli bilgi alma ve kamera/eğitim kaydı talebini daha sonraya bırakırım.',
            consequence:
              'İlk tutanak dürüst kalır fakat kamera kayıtlarının veya vardiya belgelerinin zamanında saklanması riske girebilir.',
            explanation:
              'Olgusal tutanak doğrudur ancak destekleyici kanıtların (kamera, ekipman kontrol formu, vardiya kaydı) soğumadan güvenceye alınması gerekir.',
            quality: 3,
          },
          {
            id: 'd',
            text: 'Diplomatik ama kesin bir dille yalnızca doğrulanmış olguların kaydedileceğini belirtirim; Adil Kültür çerçevesinde operatörün durumunu gözeterek beyan, ekipman kontrol kaydı, eğitim/yetki belgeleri ve havalimanı kamera görüntülerinin korunmasını resmi olarak talep ederim.',
            consequence:
              'Hem hukuki/sigorta ve SMS inceleme bütünlüğü korunur hem de GHA ile profesyonel sınırlar netleşir.',
            explanation:
              'Olgusal doğruluk, delil muhafazası, profesyonel temsiliyet ve Adil Kültür dengesi güçlü bir emniyet liderliği göstergesidir.',
            quality: 4,
          },
        ],
      },
      {
        stepNo: 4,
        timeLabel: 'T+90 dk',
        event:
          'Yolcuların bakımı ve yedek uçak transfer hazırlıkları rayına girdi. Ancak rampa ekibinde moral bozukluğu ve "bir daha rapor verirsek başımız yanar mı?" tedirginliği hissediliyor. Ayrıca merkez SMS ve yerel bildirim yükümlülüklerinin zamanında tamamlanması gerekiyor.',
        question: 'Olay sonrası emniyet raporlaması ve ekip iklimi açısından nasıl bir kapanış yaparsınız?',
        options: [
          {
            id: 'a',
            text: 'SMS raporunu kurum içi sisteme girerim ve yedek uçağa geçerim; rampa ekibiyle ayrıca konuşmaya gerek görmem.',
            consequence:
              'Resmi kayıt tamamlanır ama sahadaki korku iklimi ve prosedür boşluğu (ör. kılavuz/marshalling eksikliği) çözülmeden kalır.',
            explanation:
              'Raporlama tek başına yeterli değildir; ekibin psikolojik güvenliği ve anlık önleyici tedbirler liderlik gerektirir.',
            quality: 3,
          },
          {
            id: 'b',
            text: 'Raporlamayı tüm mühendislik raporu bitene kadar bir hafta bekletir, şimdilik sadece AOC\'ye kısa bir e-posta atarım.',
            consequence:
              'Zorunlu olay bildirim pencereleri kaçırılabilir ve erken emniyet dersi diğer istasyonlara ulaşmaz.',
            explanation:
              'İlk emniyet bildirimi tüm teknik sonuçları beklemeden, kurum ve yerel mevzuat süreleri içinde yapılmalıdır.',
            quality: 2,
          },
          {
            id: 'c',
            text: 'Kurum SMS ve gerekli yerel bildirimleri zaman penceresi içinde olgusal biçimde tamamlarım; GHA amiriyle birlikte sahada kısa bir Adil Kültür ve emniyet brifingi yaparak erken bildirimin önemini vurgular, yaklaşım/kılavuz (guide person) kuralını yedek uçak öncesi yeniden teyit ettiririm.',
            consequence:
              'Yasal/kurumsal bildirim uyumu eksiksiz sağlanır, ekip suçlanmadığını görür ve yedek uçak operasyonu yükseltilmiş emniyet farkındalığıyla yapılır.',
            explanation:
              'Zamanında raporlama, Adil Kültür pekiştirmesi ve hemen uygulanan önleyici saha kontrolü yüksek olgunlukta emniyet yönetimidir.',
            quality: 4,
          },
          {
            id: 'd',
            text: 'Olayın şirket içi kalması için yalnızca yerel bir not tutar, rampa ekibine de kimseyle konuşmamaları talimatını veririm.',
            consequence:
              'Zorunlu emniyet raporlaması ihlal edilir, kurumun emniyet yönetim sistemi körleşir ve denetimde ağır yaptırım doğar.',
            explanation:
              'Emniyet olayını gizlemek veya raporlamamak havacılık emniyet kültürünün tamamen zıddıdır.',
            quality: 1,
          },
        ],
      },
    ],
    modelResponse:
      'Rampa temas şüphesinde istasyon yöneticisi tereddütsüz operasyonu durdurur, insan sağlığını kontrol eder, delil bütünlüğünü korur ve kaptan-teknik-AOC zincirini ilk dakikalarda devreye alır. Görünür ve sakin liderlikle kapıda spekülasyonu önler, dış iletişim disiplinini korur. İnceleme sürecinde kayıtların gerçeğe uygun tutulmasından taviz vermezken Adil Kültür yaklaşımıyla suçlama yerine sistemik kök nedene odaklanır ve zamanında SMS bildirimiyle birlikte önleyici saha tedbirlerini devreye alır.',
    communicationTemplate:
      'Sayın Yolcularımız, [Uçuş No] seferimizi gerçekleştirecek uçağımızda yer hizmetleri operasyonu sırasında tespit edilen bir durum nedeniyle uçuş emniyetimiz gereği kapsamlı teknik inceleme başlatılmıştır. Yolcu emniyetimiz her zaman birinci önceliğimizdir. Alternatif uçuş ve bakım düzenlemeleri operasyon merkezimizle koordine edilmekte olup, en geç [Dakika] dakika içinde güncel saat bilgisi paylaşılacaktır.',
    linkedCompetencyIds: [
      'emniyet-kulturu-adil-kultur',
      'durumsal-farkindalik-tem',
      'is-yuku-kriz-yonetimi',
      'karar-verme-muhakeme',
    ],
  },
  {
    id: 'kriz-dcs-manuel-operasyon',
    title: 'DCS / Check-in Sistem Çökmesi ve Manuel Operasyona Geçiş',
    category: 'Dijital Kesinti ve Süreklilik',
    concepts: ['DCS Kesintisi', 'Manuel Check-in (Fallback)', 'Manuel Loadsheet', 'Bagaj Eşleştirme', 'Sıra ve Kalabalık Yönetimi'],
    context:
      'Kurgusal Kuzey Avrupa istasyonunda (XDR) sabah pik saatinde küresel/bölgesel ağ kesintisi nedeniyle kalkış kontrol sistemi (DCS) tamamen erişilemez hale geldi. İki saat içinde kalkacak FL-301 (168 yolcu) ve FL-305 (142 yolcu) seferlerinin check-in ve biniş süreçleri durdu. Kiosklar çalışmıyor, kontuar önlerinde uzun kuyruklar oluşuyor ve yük kontrol (Load Control) otomatik veri alamıyor.',
    stakeholders: [
      'Merkez IT / DCS Destek ve Operasyon Kontrol (AOC)',
      'Merkez veya Yerel Yük Kontrol (Load Control / Weight & Balance)',
      'Yer Hizmetleri (Check-in, Kapı ve Rampa Ekipleri)',
      'Havalimanı Terminali İşletmesi (Kuyruk, Bariyer ve Anons Desteği)',
      'Yolcular (Online Check-in Yapanlar, Bagajlılar, PRM ve Aktarmalılar)',
    ],
    operationalPoints: [
      'DCS kesintisinde önceden hazırlanmış manuel yedek (fallback) kiti — yedek yolcu isim listesi (PNL/PIL), manuel biniş kartları, manuel bagaj etiketleri ve manuel Loadsheet formları — kurum prosedürüne göre belirli kesim süresinde devreye alınır.',
      'Manuel operasyonda da ağırlık-denge (Loadsheet), yolcu sayımı (headcount) ve yolcu-bagaj eşleştirmesi (baggage reconciliation) kesin doğrulukla yürütülür; eksik kayıtla kalkış yapılmaz.',
      'Kuyruk yönetimi için online check-in yapmış/el bagajlı yolcular, kayıtlı bagajlılar, özel destek (PRM/UM) ve yaklaşan seferler hızla ayrıştırılır.',
      'Sistem geri geldiğinde manuel kaydedilen tüm yolcu, bagaj ve koltuk verilerinin sisteme mutabakatı (reconciliation) tamamlanmadan dosya kapatılmaz.',
    ],
    steps: [
      {
        stepNo: 1,
        timeLabel: 'T+0 dk',
        event:
          'DCS ekranları dondu, biniş kartı yazıcıları yanıt vermiyor. Check-in kontuarlarında 200\'den fazla yolcu birikti ve ekip "sistemin gelmesini bekleyelim mi?" diye soruyor.',
        question: 'İlk 10 dakikada kesinti teşhisi ve operasyon kararını nasıl verirsiniz?',
        options: [
          {
            id: 'a',
            text: 'Sadece IT\'ye destek bileti açıp ekranların düzelmesini beklerim; manuel kiti çıkarmayı gereksiz iş yükü görürüm.',
            consequence:
              'Kesinti 45 dakika sürdüğünde tüm hazırlık süresi boşa gider, iki sefer de ağır rötar veya iptal noktasına gelir.',
            explanation:
              'Kesintinin süresi belirsizken yedek planı hazırlamadan beklemek iş sürekliliği yönetiminde kritik zaafiyettir.',
            quality: 1,
          },
          {
            id: 'b',
            text: 'Hemen manuel kiti çıkarır ve kuyruktaki tüm yolcuları karışık sırayla manuel kaydetmeye başlarım; IT ve AOC\'ye sonra bilgi veririm.',
            consequence:
              'İş başlar ama FL-305 yolcuları FL-301\'in önünü tıkar; AOC ve Load Control manuel geçişten habersiz kaldığı için koordinasyon kopar.',
            explanation:
              'Hızlı hareket iyidir ancak uçuş önceliği, kuyruk ayrıştırması ve merkez bilgilendirmesi olmadan manuel geçiş karmaşa üretir.',
            quality: 3,
          },
          {
            id: 'c',
            text: 'Kontuarları geçici olarak kapatıp yolculara "sistem arızası var, açılınca haber vereceğiz" derim ve ekipten beklemesini isterim.',
            consequence:
              'Terminalde kalabalık taşar, havalimanı otoritesi müdahale eder ve yolcu öfkesi hızla yükselir.',
            explanation:
              'Görünürlüğü ve hizmet akışını tamamen kesmek hem kuyruk güvenliğini hem müşteri güvenini bozar.',
            quality: 2,
          },
          {
            id: 'd',
            text: 'IT/AOC ile kesintinin kapsamını ve tahmini dönüş süresini doğrularken beklemeden manuel fallback kitini (PNL, manuel biniş kartı/bagaj etiketi) hazırlatırım; havalimanı desteğiyle kuyruğu önce kalkan FL-301, el bagajlı/online check-in ve PRM/özel yolcular şeklinde ayrıştırıp şeffaf anons yaptırırım.',
            consequence:
              'Bekleme süresi verimli kullanılır, kalabalık düzenli kanallara ayrılır ve belirlenen eşikte (ör. T+15 dk) manuel akışa pürüzsüz geçilir.',
            explanation:
              'Teşhis, eş zamanlı fallback hazırlığı, kuyruk segmentasyonu ve paydaş bilgilendirmesi kesinti yönetiminin altın standardıdır.',
            quality: 4,
          },
        ],
      },
      {
        stepNo: 2,
        timeLabel: 'T+20 dk',
        event:
          'IT, kesintinin en az 90 dakika süreceğini teyit etti. Manuel check-in\'e geçildi. Ancak iki yolcunun aynı koltuk numarasına yazıldığı fark edildi ve bagajların hangi konteyner/ambara gittiğinin manuel takibinde karışıklık riski belirdi.',
        question: 'Manuel check-in sürecinde veri doğruluğunu, koltuk dağıtımını ve bagaj takibini nasıl güvenceye alırsınız?',
        options: [
          {
            id: 'a',
            text: 'Her kontuara rastgele koltuk dağıtmaya devam ettirip "uçakta boş yere otururlar" diye not düşerim; bagajları sadece saydırırım.',
            consequence:
              'Kabinde koltuk kavgaları, ağırlık-denge (trim) sapması ve olası no-show durumunda bulunamayan bagaj krizi doğar.',
            explanation:
              'Manuel operasyonda koltuk bloklaması ve bagaj-ambar izlenebilirliği olmadan emniyetli uçuş hazırlanamaz.',
            quality: 1,
          },
          {
            id: 'b',
            text: 'Kontuarlardan birbirlerine yüksek sesle sorarak koltuk vermelerini isterim ve rampa ekibine dikkatli olmalarını söylerim.',
            consequence:
              'Yoğun gürültü ve tempo altında sözlü teyit hızla hata üretir, kuyruk akışı iyice yavaşlar.',
            explanation:
              'Sözlü ve sistemsiz koordinasyon manuel operasyonda hata oranını katlar; yazılı kontrol yapısı gerekir.',
            quality: 2,
          },
          {
            id: 'c',
            text: 'Kontuarlara çakışmayan koltuk sırası blokları (örn. 1–10, 11–20, 21–30) ve acil çıkış/PRM kurallarını dağıtırım; her manuel bagaj etiketinin seri numarasını yolcu listesine ve rampa bingo/yükleme çizelgesine işlettirip tek bir süpervizörü merkezi mutabakat sorumlusu atarım.',
            consequence:
              'Çift koltuk hatası sıfırlanır, her bagajın yolcusu ve ambar konumu izlenebilir kalır ve Load Control\'e temiz veri akar.',
            explanation:
              'Kontuar bazlı koltuk blokajı, seri numaralı bagaj/bingo takibi ve tek noktadan mutabakat manuel operasyonun en kritik kontrol mekanizmasıdır.',
            quality: 4,
          },
          {
            id: 'd',
            text: 'Koltuk bloklaması yaptırırım ama hız kazanmak için manuel bagaj seri numarası kaydını atlayıp yalnızca toplam parça sayısını tutarım.',
            consequence:
              'Koltuk düzeni sağlanır fakat bir yolcu kapıya gelmediğinde bagajının hangi ambarda olduğu bulunamaz ve tüm ambar boşaltılmak zorunda kalır.',
            explanation:
              'Koltuk blokajı yerindedir ancak bireysel bagaj izlenebilirliği (bagaj eşleştirme) güvenlik açısından vazgeçilmezdir.',
            quality: 3,
          },
        ],
      },
      {
        stepNo: 3,
        timeLabel: 'T+45 dk',
        event:
          'FL-301\'in binişi tamamlanmak üzere. Kapıda manuel kupon sayımı 164 çıktı ancak kabin ekibinin yaptığı baş sayımı (headcount) 165 gösteriyor. Kalkış saatine 10 dakika kaldı ve ikinci sefer FL-305 de kapıda bekliyor.',
        question: '1 kişilik yolcu sayısı uyuşmazlığı ve zaman baskısı altında nasıl hareket edersiniz?',
        options: [
          {
            id: 'a',
            text: 'Kabin ekibinin sayısını doğru kabul edip 1 kişilik farkı önemsiz sayarım ve eski Loadsheet ile kalkışa onay veririm.',
            consequence:
              'Manifesto, ağırlık-denge ve güvenlik mutabakatı hatalı kalır; acil durumda kabindeki kişi listesi gerçeği yansıtmaz.',
            explanation:
              '1 kişilik fark bile potansiyel kaçak/yanlış uçuşa binen yolcu veya ağırlık-denge hatası anlamına gelir; asla görmezden gelinemez.',
            quality: 1,
          },
          {
            id: 'b',
            text: 'Binişi ve kalkışı derhal durdurup kontrollü doğrulama başlatırım: manuel kuponlar, bebek (INF) kayıtları ve kabin koltuk/biniş kartı kontrolüyle 1 kişilik farkın kaynağını netleştirir, kesinleşen sayıyı Load Control\'e iletip güncel manuel Loadsheet/LMC onayı almadan kapıyı kapatmam.',
            consequence:
              '7 dakikalık disiplinli kontrolle farkın (ör. manuel listede işaretlenmemiş bir bebek veya son dakika kuponu) kaynağı bulunur; uçuş tam doğrulukla ve emniyetle kalkar.',
            explanation:
              'Headcount uyuşmazlığında zaman baskısına direnip kesin doğrulama ve güncel Loadsheet almak temel emniyet standardıdır.',
            quality: 4,
          },
          {
            id: 'c',
            text: 'Sadece kapıdaki kuponları tekrar saydırırım; yine 164 çıkarsa kabin ekibinden hızlıca tekrar saymasını isterim ama Load Control\'ü bekletmem.',
            consequence:
              'Sayı kesinleşmeden Loadsheet hazırlanması riskli olur; farkın bebek yolcu mu yanlış biniş mi olduğu netleşmez.',
            explanation:
              'Tekrar sayım doğru adımdır fakat kaynak netleşmeden ağırlık-denge sürecini ilerletmek eksik kontrol bırakır.',
            quality: 3,
          },
          {
            id: 'd',
            text: 'Tüm 165 yolcuyu anında uçaktan indirip baştan biniş yaptırmaya karar veririm.',
            consequence:
              'Gereksiz yere 45+ dakika ek gecikme, yolcu panik/yorgunluğu ve FL-305\'e yansıyan büyük zincirleme aksaklık oluşur.',
            explanation:
              'Tam tahliye ancak kabin içi hedefli biniş kartı/liste doğrulaması sonuç vermezse başvurulacak son çaredir.',
            quality: 2,
          },
        ],
      },
      {
        stepNo: 4,
        timeLabel: 'T+90 dk',
        event:
          'FL-301 güvenle kalktı, FL-305\'in binişi tamamlandı ve DCS sistemi yeniden devreye girdi. Ancak iki seferin de manuel kaydedilen yolcu, bagaj etiketi ve aktarma verileri henüz sisteme işlenmedi.',
        question: 'Sistem geri geldiğinde operasyonel bütünlüğü ve sonraki istasyon koordinasyonunu nasıl tamamlarsınız?',
        options: [
          {
            id: 'a',
            text: 'DCS\'ye manuel yolcu ve bagaj verilerinin eksiksiz geriye dönük girişini (post-departure reconciliation) başlatırım; varış istasyonuna ve AOC\'ye manuel yolcu/özel hizmet (PRM/UM)/aktarma ve bagaj özetini anında iletir, manuel kitin eksik stoklarını yeniletirim.',
            consequence:
              'Varış istasyonu aktarmalı ve özel yolcuları sürprizsiz karşılar, bagaj izleme zinciri kopmaz ve istasyon bir sonraki kesintiye hazır kalır.',
            explanation:
              'Manuel operasyondan normale dönüş, geriye dönük veri mutabakatı, varış istasyonu bilgilendirmesi ve fallback kitinin yenilenmesiyle tamamlanır.',
            quality: 4,
          },
          {
            id: 'b',
            text: 'Uçaklar kalktığı için manuel listeleri dosyaya kaldırır, sadece sonraki yeni uçuşları DCS üzerinden yürütürüm.',
            consequence:
              'Varış istasyonu yolcu/PRM/aktarma verisini göremez, kayıp bagaj olursa izi sürülemez ve gelir/manifesto mutabakatı bozulur.',
            explanation:
              'Kalkış sonrası veri mutabakatını yapmamak krizi varış merkezine ve diğer istasyonlara ihraç etmektir.',
            quality: 1,
          },
          {
            id: 'c',
            text: 'Varış istasyonuna yolcu sayısını telefonla bildiririm; manuel listelerin DCS\'ye girilmesini ertesi güne bırakırım.',
            consequence:
              'Uçuşlar varışa ulaştığında aktarmalı yolcuların bilet/biniş ve bagaj aktarım kayıtları sistemde görünmediği için varışta yeni kuyruklar oluşur.',
            explanation:
              'Veri girişi uçuşlar varışa inmeden tamamlanmalı veya acil kritik özet yazılı olarak merkeze aktarılmalıdır.',
            quality: 2,
          },
          {
            id: 'd',
            text: 'Manuel verilerin DCS\'ye girişini başlatıp AOC\'ye kısa bir bilgi geçerim; ancak kullanılan manuel biniş kartı/etiket kitinin tamamlanmasını ve ekiple kısa geri bildirimi sonraya bırakırım.',
            consequence:
              'Mevcut uçuşlar kurtarılır fakat olası ikinci bir kesintide istasyon eksik manuel kitle yakalanır.',
            explanation:
              'Veri mutabakatı güçlüdür ancak iş sürekliliği döngüsü yedek kitin hemen yenilenmesi ve öğrenilen derslerin not edilmesiyle kapanır.',
            quality: 3,
          },
        ],
      },
    ],
    modelResponse:
      'DCS kesintisinde istasyon yöneticisi sistemin kendi kendine dönmesini beklemez; IT/AOC ile teşhis yaparken eş zamanlı olarak manuel fallback kitini hazırlar ve kuyruğu uçuş/öncelik bazında ayrıştırır. Manuel süreçte koltuk blokajı, seri numaralı bagaj/bingo takibi ve tek merkezli mutabakatla hata riskini kontrol altında tutar. Headcount uyuşmazlığında zaman baskısına rağmen kesin doğrulama ve güncel Loadsheet olmadan kalkışa izin vermez; sistem geri geldiğinde ise uçuşlar varışa ulaşmadan veri mutabakatını ve varış istasyonu bilgilendirmesini tamamlar.',
    communicationTemplate:
      'Sayın Yolcularımız, havalimanı check-in ve biniş sistemlerimizde yaşanan geçici teknik kesinti nedeniyle işlemlerimiz güvenli manuel prosedürler üzerinden sürdürülmektedir. Kalkış saati yaklaşan seferlerimiz, el bagajlı yolcularımız ve özel destek ihtiyacı bulunan yolcularımız görevlilerimizce öncelikli şeritlere yönlendirilmektedir. Anlayışınız ve iş birliğiniz için teşekkür ederiz.',
    linkedCompetencyIds: [
      'degisim-yonetimi-uyum',
      'planlama-onceliklendirme',
      'analitik-dusunme',
      'is-yuku-kriz-yonetimi',
    ],
  },
  {
    id: 'kriz-guvenlik-tahliye',
    title: 'Güvenlik İhbarı / Şüpheli Paket ve Terminal-Kapı Tahliye Koordinasyonu',
    category: 'Havacılık Güvenliği (AVSEC) ve Tahliye',
    concepts: ['AVSEC Protokolü', 'Terminal Tahliyesi', 'Resmi Otorite Komutası', 'Bilgi Gizliliği', 'PRM Tahliye Önceliği'],
    context:
      'Kurgusal Orta Avrupa istasyonunda (XEL) FL-610 seferinin binişi yarılanmışken (84 yolcu uçakta, 72 yolcu kapı salonunda) havalimanı güvenlik birimi, hemen yan kapıdaki bekleme alanında sahipsiz ve şüpheli bir çanta tespit edildiğini ve bölgenin acilen boşaltılacağını bildiriyor. Aynı anda terminalde yüksek sesli tahliye alarmı çalmaya başlıyor ve bazı yolcular paniğe kapılıyor.',
    stakeholders: [
      'Yerel Polis / Güvenlik Otoritesi ve Havalimanı Kriz Merkezi (Komuta Sahibi)',
      'Kaptan Pilot ve Kabin Ekibi (Uçaktaki 84 Yolcu)',
      'Merkez Operasyon Kontrol (AOC) ve Kurum Güvenlik / ERP Birimi',
      'Yer Hizmetleri (GHA) Kapı ve Rampa Personeli',
      'Terminaldeki ve Uçaktaki Yolcular (Özellikle PRM ve Çocuklu Aileler)',
    ],
    operationalPoints: [
      'Güvenlik tehdidi ve terminal tahliyesinde saha güvenlik komutası tamamen yerel polis ve havalimanı güvenlik otoritesine aittir; havayolu personeli şüpheli nesneye yaklaşmaz veya dokunmaz.',
      'Tahliye anında öncelik insan hayatı, sakin yönlendirme, personel yoklaması ve hareket kısıtlı (PRM) yolcuların güvenli tahliyesidir.',
      'Uçaktaki yolcuların inip inmeyeceği veya uçağın uzak park pozisyonuna çekilip çekilmeyeceği kararı güvenlik otoritesi, havalimanı işletmesi, kaptan pilot ve AOC koordinasyonuyla verilir; tek taraflı tahliye yapılmaz.',
      'Güvenlik süreçleri, ihbar detayları ve yolcu manifestosu gizlidir; yetkisiz sosyal medya/basın açıklaması yapılmaz (bildirim kanalları yerel güvenlik programı ve kurum prosedürüne göre değişebilir).',
    ],
    steps: [
      {
        stepNo: 1,
        timeLabel: 'T+0 dk',
        event:
          'Havalimanı güvenlik amiri B-koridorunun derhal boşaltılmasını emretti. Kapıdaki 72 yolcu panikle valizlerini toplamaya çalışıyor, 2 tekerlekli sandalyeli (PRM) yolcu arkada kaldı. Bir GHA çalışanı şüpheli çantaya doğru bakmak için yürümek istedi.',
        question: 'İlk 2 dakikada güvenlik ve tahliye yönetiminde nasıl aksiyon alırsınız?',
        options: [
          {
            id: 'a',
            text: 'Önce AOC\'yi arayıp ne yapmam gerektiğini sorarım; yanıt gelene kadar yolcuları kapı alanında bekletirim.',
            consequence:
              'Resmi tahliye emri geciktirilir, insanlar risk bölgesinde kalır ve güvenlik otoritesiyle ciddi çatışma yaşanır.',
            explanation:
              'Resmi güvenlik tahliye emri geldiğinde merkez onayı beklenmez; derhal otorite talimatına uyulup paralel bilgilendirme yapılır.',
            quality: 2,
          },
          {
            id: 'b',
            text: 'Çalışanı derhal durdurup kimsenin şüpheli pakete yaklaşmamasını sağlarım; güvenlik otoritesinin belirlediği çıkışa doğru kapıdaki 72 yolcuyu ve personelimi sakin biçimde yönlendirir, 2 PRM yolcuya bizzat/atanmış görevliyle öncelikli tahliye desteği verip kaptan ve AOC\'ye anlık durum bildiririm.',
            consequence:
              'Risk alanı saniyeler içinde güvenli biçimde boşaltılır, PRM yolcular ve personel eksiksiz toplanma noktasına ulaşır, kokpit ve AOC süreçten haberdar olur.',
            explanation:
              'Otorite talimatına tam uyum, şüpheli nesneden uzak durma, PRM önceliği ve eş zamanlı kaptan/AOC bildirimi örnek AVSEC tepkisidir.',
            quality: 4,
          },
          {
            id: 'c',
            text: 'Yolcuları hızlıca dışarı yönlendiririm ve PRM yolculara yardım ederim; ancak kaptana ve AOC\'ye ortam tamamen sakinleşince bilgi vermeyi planlarım.',
            consequence:
              'Terminal tarafı boşalır fakat uçaktaki kaptan kapıdaki tahliyeden habersiz kaldığı için binişin neden durduğunu anlayamaz ve uçak tarafı koordinasyonsuz kalır.',
            explanation:
              'Fiziksel tahliye ve PRM desteği çok değerlidir ancak eş zamanlı kokpit/AOC bilgilendirmesi olmadan uçaktaki 84 yolcu boşlukta kalır.',
            quality: 3,
          },
          {
            id: 'd',
            text: 'GHA çalışanıyla birlikte gidip çantanın kime ait olduğunu kontrol ederim, belki unutulmuş bir yolcu valizidir diye vakit kazanmaya çalışırım.',
            consequence:
              'Hayati tehlike doğar ve güvenlik otoritesinin müdahale protokolü ihlal edilir.',
            explanation:
              'Şüpheli pakete yaklaşmak, dokunmak veya incelemeye çalışmak kesinlikle yasaktır; bu yalnızca yetkili güvenlik birimlerinin görevidir.',
            quality: 1,
          },
        ],
      },
      {
        stepNo: 2,
        timeLabel: 'T+20 dk',
        event:
          'Kapıdaki yolcular güvenli toplanma bölgesinde. Ancak uçakta hâlâ 84 yolcu var; kaptan telsizden "yolcuları acil kaydırakla mı indirelim yoksa bekleyelim mi?" diye soruyor. Aynı anda 2 istasyon personeliniz kalabalıkta görünmüyor.',
        question: 'Uçaktaki yolcular ve kayıp personel teyidi için nasıl bir koordinasyon kurarsınız?',
        options: [
          {
            id: 'a',
            text: 'Kaptana "her ihtimale karşı acil tahliye kaydıraklarını (slide) açın" talimatı veririm.',
            consequence:
              'Gereksiz acil kaydırak tahliyesi ciddi yaralanmalara yol açar, uçak servis dışı kalır ve kaptanın otoritesi aşılmış olur.',
            explanation:
              'Acil kaydırak tahliyesi yalnızca ani hayati tehlike anında kaptan kararıyla uygulanır; istasyon yöneticisi böyle bir talimat veremez.',
            quality: 1,
          },
          {
            id: 'b',
            text: 'Kaptana sadece "bekleyin" derim ve kendi başıma iki personeli aramak için tahliye edilen koridora geri dönerim.',
            consequence:
              'Yasaklı güvenlik bölgesine izinsiz giriş hayati risk ve polis müdahalesi yaratır; komuta noktası başıboş kalır.',
            explanation:
              'Kordon altındaki alana asla geri dönülmez; personel yoklaması iletişim kanalları ve güvenlik otoritesi üzerinden yapılır.',
            quality: 2,
          },
          {
            id: 'c',
            text: 'Havalimanı güvenlik komutasından uçak için resmi yönlendirmeyi (yerinde bekleme / kapı kapatma / uzak park pozisyonu) alıp kaptana aktarırım; ancak iki personelin telefonla aranmasını bir süre sonraya bırakırım.',
            consequence:
              'Uçak tarafı doğru yönetilir fakat eksik personelin tehlike alanında kalıp kalmadığı geç öğrenilir.',
            explanation:
              'Güvenlik otoritesi-kaptan köprüsü çok doğrudur ancak personel sayımı (headcount) tahliye güvenliğinde anında teyit edilmelidir.',
            quality: 3,
          },
          {
            id: 'd',
            text: 'Havalimanı kriz merkezi ve güvenlik otoritesinden uçaktaki 84 yolcu için net talimatı (yerinde kalma, körük ayırma veya kontrollü tahliye) alıp derhal kaptan ve AOC ile paylaşırım; eş zamanlı olarak telefon/telsiz ve vardiya amiri üzerinden 2 personelin konumunu teyit edip eksik kalırsa anında güvenlik komutanına bildiririm.',
            consequence:
              'Uçak gereksiz slide tahliyesi riski olmadan otorite kararına uygun güvenceye alınır; 2 personelin diğer çıkıştan güvenli alana geçtiği 3 dakikada doğrulanır.',
            explanation:
              'Otorite-kaptan-AOC üçgenini doğru kurmak ve personel yoklamasını kordonu ihlal etmeden anında tamamlamak yüksek kriz disiplinidir.',
            quality: 4,
          },
        ],
      },
      {
        stepNo: 3,
        timeLabel: 'T+45 dk',
        event:
          'Güvenlik incelemesi sürüyor. Toplanma alanındaki bazı yolcular gergin, yerel bir muhabir yaka kartınızı görüp "bomba ihbarı mı var, uçuşunuzda kaç yolcu mahsur?" diye kamera uzatıyor. Aynı anda bir ekip arkadaşınız manifestonun fotoğrafını WhatsApp grubuna atmayı teklif ediyor.',
        question: 'Bilgi güvenliği, medya ve yolcu iletişimini bu kritik anda nasıl yönetirsiniz?',
        options: [
          {
            id: 'a',
            text: 'Muhabire nazikçe yetkili açıklamanın yerel güvenlik otoritesi ve kurum iletişim birimi tarafından yapılacağını söyleyip yönlendiririm; yolcu manifestosunun resmi olmayan kanallardan paylaşılmasını kesin olarak engeller, toplanma alanındaki yolculara yalnızca doğrulanmış sakin bilgilendirme ve su/temel destek sağlarım.',
            consequence:
              'Bilgi güvenliği ve kişisel veri gizliliği eksiksiz korunur, spekülatif haber önlenir ve toplanma alanındaki yolcular güven duyar.',
            explanation:
              'Resmi iletişim kanalı disiplini, manifesto gizliliği ve sahada sakin yolcu desteği AVSEC krizinde kurumu koruyan üç temel kalkandır.',
            quality: 4,
          },
          {
            id: 'b',
            text: 'Muhabiri reddedip yolcuları sakinleştiririm; ancak ekip içi hızlı koordinasyon için manifestonun sadece özet sayfasının mesajlaşma grubunda paylaşılmasına göz yumarım.',
            consequence:
              'Kişisel veriler ve güvenlik bilgisi kontrolsüz bir gruba çıkar, ekran görüntüsü sızıntısı ve ciddi veri gizliliği ihlali riski doğar.',
            explanation:
              'Medya disiplini doğru olsa da yolcu manifestosu hiçbir koşulda yetkisiz/kişisel mesajlaşma kanallarına aktarılamaz.',
            quality: 3,
          },
          {
            id: 'c',
            text: 'Muhabire "merak etmeyin sadece unutulmuş bir çanta, bomba değil" diye kendi tahminimle açıklama yaparım ki panik çıkmasın.',
            consequence:
              'Doğrulanmamış ve yetkisiz beyan kurum ve otoriteyi zor durumda bırakır; tehdit gerçek çıkarsa büyük itibar ve sorumluluk krizi doğar.',
            explanation:
              'Güvenlik olayının niteliğini yalnızca yetkili güvenlik makamları açıklayabilir; tahmin üzerinden medya beyanı verilmez.',
            quality: 1,
          },
          {
            id: 'd',
            text: 'Muhabirle tartışmaya girip kameraları engellemeye çalışırım ve yolcularla da hiç konuşmadan bir köşede otoriteden haber beklerim.',
            consequence:
              'Gergin görüntüler oluşur ve toplanma alanındaki yolcular sahipsiz bırakıldıklarını hisseder.',
            explanation:
              'Çatışmacı tutum da sahadan tamamen çekilmek de liderlik zafiyetidir; sakin, sınırlı ve kurumsal duruş gerekir.',
            quality: 2,
          },
        ],
      },
      {
        stepNo: 4,
        timeLabel: 'T+90 dk',
        event:
          'Polis incelemesi tamamlandı, paket zararsız çıktı ve terminal güvenlik onayı (all-clear) verildi. Ancak bazı yolcular güvenlik taramasından dışarı çıktığı için yeniden güvenlik kontrolü gerekiyor ve 6 yolcu yaşanan stresten dolayı uçmaktan vazgeçti.',
        question: 'Normal operasyona güvenli dönüşü ve kapanışı nasıl yönetirsiniz?',
        options: [
          {
            id: 'a',
            text: 'Güvenlik onayı çıktığı için yolcuları yeniden taramaya sokmadan doğrudan kapıya alıp hızlıca binişi tamamlarım.',
            consequence:
              'Steril alan dışına çıkmış yolcuların taramasız uçağa alınması ağır havacılık güvenliği ihlalidir; uçuş durdurulur.',
            explanation:
              'Steril alandan ayrılan her yolcu ve personel yerel güvenlik programına uygun olarak yeniden güvenlik taramasından geçmek zorundadır.',
            quality: 1,
          },
          {
            id: 'b',
            text: 'Yeniden tarama sürecini başlatırım ama uçmaktan vazgeçen 6 yolcunun bagaj indirme ve yeniden biletleme işlemlerini vakit kaybetmemek için sonraya bırakırım.',
            consequence:
              'Uçmayan yolcuların bagajları uçakta kalamayacağı için kapıda son dakika krizi ve yeni gecikme doğar.',
            explanation:
              'Tahliye sonrası yeniden binişte iptal eden yolcuların bagaj mutabakatı ve güncel yolcu listesi en baştan temizlenmelidir.',
            quality: 2,
          },
          {
            id: 'c',
            text: 'Havalimanı güvenliğiyle iş birliği içinde yolcuların öncelikli yeniden güvenlik taramasını organize ederim; vazgeçen 6 yolcunun bagaj mutabakatını ve iade/değişiklik desteğini, kaptan/AOC ile güncel Loadsheet ve FTL teyidini tamamlar, ardından kurumsal güvenlik/olay kapanış raporunu ve ekip değerlendirmesini yaparım.',
            consequence:
              'Operasyon sıfır güvenlik açığıyla yeniden başlar, stres yaşayan yolcular desteklenir ve olay eksiksiz kayıt altına alınır.',
            explanation:
              'All-clear sonrası steril alan disiplini, bagaj mutabakatı, FTL/Loadsheet doğrulaması ve ekip/rapor kapanışı tam döngü kriz liderliğidir.',
            quality: 4,
          },
          {
            id: 'd',
            text: 'Yolcuların yeniden taramasını ve 6 yolcunun bagaj indirmesini yaptırırım; ancak kabin ve kokpit ekibinin kalan FTL süresini ve güvenlik olay raporunu ertesi vardiyaya bırakırım.',
            consequence:
              'Biniş bitince ekip FTL sınırı sürprizi çıkabilir ve güvenlik olay kaydı gecikir.',
            explanation:
              'Yeniden tarama ve bagaj mutabakatı doğrudur ancak 90 dakikalık kesinti sonrası FTL kontrolü ve anlık güvenlik raporu atlanmamalıdır.',
            quality: 3,
          },
        ],
      },
    ],
    modelResponse:
      'Güvenlik ihbarı ve tahliye krizinde istasyon yöneticisi güvenlik komutasının yerel otoritede olduğunu kabul ederek şüpheli nesneye yaklaşılmasını önler, PRM ve personel güvenliğini önceliklendirip eş zamanlı kaptan/AOC koordinasyonu kurar. Uçak için tek taraflı tahliye talimatı vermez, personel yoklamasını kordonu ihlal etmeden tamamlar. Manifesto gizliliği ve yetkili medya yönlendirmesiyle bilgi disiplinini korur; all-clear sonrası steril alan yeniden taraması, vazgeçen yolcuların bagaj mutabakatı, FTL/Loadsheet teyidi ve resmi olay raporuyla güvenli kalkışı sağlar.',
    communicationTemplate:
      'Sayın Yolcularımız, havalimanı güvenlik makamlarının yürütmekte olduğu tedbir amaçlı kontrol nedeniyle bu alan geçici olarak boşaltılmıştır. Tüm yönlendirmeler yerel güvenlik birimleriyle tam koordinasyon içinde gerçekleştirilmekte olup, emniyetiniz bizim için her şeyden önce gelmektedir. Kontrol tamamlandığında biniş ve uçuş süreçlerimize ilişkin güncel bilgi ekiplerimizce derhal paylaşılacaktır.',
    linkedCompetencyIds: [
      'emniyet-kulturu-adil-kultur',
      'dayaniklilik-baski-performans',
      'etkili-iletisim',
      'durumsal-farkindalik-tem',
    ],
  },
  {
    id: 'kriz-gha-is-kesintisi',
    title: 'Yer Hizmetleri (GHA) Ani İş Yavaşlatma ve Personel Kesintisi',
    category: 'Tedarikçi ve Paydaş Yönetimi',
    concepts: ['GHA İş Kesintisi', 'SLA / Sözleşme Yönetimi', 'Yerel İş Hukuku Uyumu', 'Kapasite Önceliklendirme', 'Çatışma Yönetimi'],
    context:
      'Kurgusal Batı Avrupa istasyonunda (XFN) sözleşmeli yer hizmetleri sağlayıcınızın (GHA) rampa ve bagaj yükleme personeli, işverenleriyle yaşadıkları ücret anlaşmazlığı nedeniyle önceden bildirilmeyen bir iş yavaşlatma (slowdown) eylemine başladı. GHA sahada yalnızca %40 kapasiteyle çalışabiliyor. Önünüzdeki 3 saatte 4 seferiniz var; birinde yoğun transfer bagajı ve PRM yolcuları, diğerinde ise gece uçuş kısıtına (curfew) yakın hassas kalkış penceresi bulunuyor.',
    stakeholders: [
      'Yer Hizmetleri Sağlayıcısı (GHA) İstasyon Müdürü ve Operasyon Planlama',
      'Merkez Operasyon Kontrol (AOC) ve Tedarikçi / Sözleşme Yönetimi (Ground Ops)',
      'Havalimanı İşletmesi ve Alternatif Yetkili Yer Hizmeti Kuruluşları',
      'Kendi İstasyon Ekibiniz (Check-in, Kapı, Gözetim Personeli)',
      'Yolcular ve Kargo Paydaşları',
    ],
    operationalPoints: [
      'Yurt dışı istasyonlarda iş bırakma, sendikal eylem ve asgari hizmet kuralları ev sahibi ülkenin yerel iş hukukuna tabidir; havayolu yöneticisi GHA çalışanlarıyla doğrudan iş hukuku/ücret pazarlığına girmez ve izinsiz/yetkisiz personel ile rampa işi yaptıramaz.',
      'Kısıtlı yer hizmeti kapasitesinde AOC ile birlikte uçuş önceliklendirme, gerekirse bagaj-sadece yolcu veya alternatif yetkili GHA (ad-hoc handling) desteği değerlendirilir (sözleşme ve yetkilendirme koşulları istasyona ve kurum prosedürüne göre değişebilir).',
      'Kendi personelinizin apronda çalışabilmesi için geçerli hava tarafı giriş izni, eğitim ve yetki belgeleri şarttır; yetkisiz müdahale ciddi emniyet ve sigorta ihlali doğurur.',
      'SLA sapmaları, bekleme süreleri ve ek maliyetler çatışmacı dil kullanmadan, nesnel zaman damgalarıyla kayıt altına alınır ve sözleşme/tedarikçi birimine iletilir.',
    ],
    steps: [
      {
        stepNo: 1,
        timeLabel: 'T+0 dk',
        event:
          'GHA operasyon müdürü arayıp rampa ekiplerinin yavaşlatma başlattığını, 4 seferinizin tamamına aynı anda bagaj ve push-back ekibi veremeyeceğini söyledi. İlk uçağın inişine 25 dakika var.',
        question: 'İlk 10 dakikada GHA, AOC ve kapasite değerlendirmesini nasıl yönetirsiniz?',
        options: [
          {
            id: 'a',
            text: 'GHA müdürünü sert biçimde sözleşme feshiyle tehdit edip "ne yaparsanız yapın 4 uçağı da zamanında çıkaracaksınız" diyerek telefonu kapatırım.',
            consequence:
              'GHA yönetimi savunmaya geçer, sınırlı kapasite başka havayollarına kaydırılır ve istasyonunuz en sona itilir.',
            explanation:
              'Kriz anında ültimatom ve tehdit çözüm üretmez; mevcut kısıtlı kapasiteyi koruyacak yapıcı ama net iş birliği gerekir.',
            quality: 2,
          },
          {
            id: 'b',
            text: 'GHA\'nın verdiği %40 kapasiteyi kabul edip ilk iki sefere öncelik isterim ancak AOC\'ye ve alternatif yetkili GHA seçeneklerine ancak gecikme büyürse dönmeyi planlarım.',
            consequence:
              'İlk seferler kısmen yönetilse de 3. ve 4. seferlerde gece kısıtı ve ekip FTL riski için geç kalınmış olur.',
            explanation:
              'Yapıcı diyalog iyidir ancak ağ etkisi yüksek bir kapasite şokunda AOC ve yedek tedarikçi araştırması ilk dakikada başlamalıdır.',
            quality: 3,
          },
          {
            id: 'c',
            text: 'GHA müdürüyle sakin ve çözüm odaklı konuşarak eldeki kesin ekip/ekipman kapasitesini saat bazında netleştiririm; eş zamanlı AOC ve Merkez Yer Hizmetleri birimine durumu bildirip 4 sefer için ağ/curfew öncelik sırası çıkarır, havalimanındaki diğer yetkili GHA\'lardan geçici destek (ad-hoc) ve asgari hizmet durumunu sorgularım.',
            consequence:
              'Eldeki kısıtlı kaynak en kritik seferlere kilitlenir, merkezle senkron karar alınır ve alternatif destek kanalı erkenden açılır.',
            explanation:
              'Gerçekçi kapasite tespiti, ağ önceliklendirmesi, yapıcı tedarikçi yönetimi ve yedek yetkili kaynak taraması stratejik kriz yanıtıdır.',
            quality: 4,
          },
          {
            id: 'd',
            text: 'GHA\'yı devre dışı bırakıp ofisteki kendi bilet/check-in personelime yelek giydirip apronda bagaj yükleme ve ekipman kullanımı için rampa sahasına indiririm.',
            consequence:
              'Apron yetkisi, GSE sertifikası ve iş emniyeti eğitimi olmayan personelin rampaya inmesi ağır iş kazası, sigorta ve havalimanı güvenlik ihlali yaratır.',
            explanation:
              'Yetkisiz ve eğitimsiz personeli rampa ekipmanı/yükleme işine sokmak hiçbir kriz gerekçesiyle meşrulaştırılamaz.',
            quality: 1,
          },
        ],
      },
      {
        stepNo: 2,
        timeLabel: 'T+20 dk',
        event:
          'AOC, gece uçuş kısıtı olan FL-704 ile yoğun aktarmalı FL-702\'nin en yüksek öncelikte olduğunu bildirdi. Ancak apron tarafında bazı GHA çalışanları iş bırakma tartışması yaparken sizin rampa gözetmeninizle sözlü gerginlik yaşandı.',
        question: 'Saha gerginliğini, yerel iş hukuku sınırını ve öncelikli sefer akışını nasıl yönetirsiniz?',
        options: [
          {
            id: 'a',
            text: 'Gözetmenimi gerilimden çekip sakinleştiririm; GHA çalışanlarıyla ücret/eylem tartışmasına girmeden yalnızca GHA süpervizörü üzerinden profesyonel iletişim kurar, emniyet kurallarından taviz vermeden öncelikli iki seferin (FL-702 ve FL-704) kritik yol (bagaj, push-back, PRM) kaynaklarını sabitlerim.',
            consequence:
              'Saha çatışması tırmanmadan söner, yerel iş hukuku sınırları korunur ve kritik iki seferin operasyonu emniyetle ilerler.',
            explanation:
              'Çalışanlarla doğrudan iş hukuku/sendika çatışmasına girmemek, muhataplık disiplinini korumak ve emniyeti sabit tutmak kritik liderlik davranışıdır.',
            quality: 4,
          },
          {
            id: 'b',
            text: 'Rampaya inip eylem yapan GHA çalışanlarına "işe hemen dönmezseniz hepinizi havalimanı yönetimine şikâyet edip işten attıracağım" derim.',
            consequence:
              'Yavaşlatma tam iş bırakmaya dönüşür, sendika ve yerel otorite nezdinde ağır yasal ve itibar krizi patlak verir.',
            explanation:
              'Tedarikçi çalışanlarına doğrudan tehdit veya iş hukuku müdahalesi hem yetki aşımıdır hem de krizi tam duruşa çevirir.',
            quality: 1,
          },
          {
            id: 'c',
            text: 'Rampa gözetmenini geri çekip tüm rampa gözetimini tamamen bırakırım ki yeni bir tartışma çıkmasın.',
            consequence:
              'Yükleme, LIR ve emniyet kontrolü gözetimsiz kalır; hatalı yükleme veya hasar riski keskin biçimde artar.',
            explanation:
              'Gerginliği düşürmek gerekir ancak havayolunun operasyonel emniyet gözetimi (oversight) hiçbir koşulda terk edilemez.',
            quality: 2,
          },
          {
            id: 'd',
            text: 'GHA süpervizörüyle konuşup tartışmayı yatıştırırım ve FL-702 ile FL-704\'e öncelik isterim; ancak daha düşük öncelikli diğer iki seferin yolcularına şimdilik bilgi vermeyi ertelerim.',
            consequence:
              'Rampa gerginliği kontrol edilir ama gecikecek diğer iki seferin kapılarında habersiz bekleyen yolcular gerilmeye başlar.',
            explanation:
              'Rampa çatışmasını çözmek iyidir fakat öncelik sırası değiştiğinde etkilenecek tüm kapılar için proaktif yolcu bilgilendirmesi eş zamanlı başlamalıdır.',
            quality: 3,
          },
        ],
      },
      {
        stepNo: 3,
        timeLabel: 'T+45 dk',
        event:
          'Alternatif yetkili GHA yalnızca sınırlı push-back desteği verebileceğini iletti. Mevcut GHA\'nın bagaj yükleme hızı nedeniyle FL-704\'ün tüm kayıtlı bagajlarını yüklemek gece uçuş kısıtını aşma riski doğurdu. AOC seçenek soruyor.',
        question: 'Gece kısıtı (curfew), bagaj operasyonu ve yolcu etkisi arasında nasıl bir karar önerisi oluşturursunuz?',
        options: [
          {
            id: 'a',
            text: 'Bagaj yüklemesini hızlandırmak için LIR (yükleme talimatı) ve ağırlık-denge kontrolünü atlayıp çantaları boş buldukları ambara attırırım.',
            consequence:
              'Ağırlık merkezi (CG) ve yükleme doğruluğu bozulur; ağır uçuş emniyeti ihlali oluşur.',
            explanation:
              'Hiçbir zaman veya curfew baskısı LIR/Loadsheet ve yükleme emniyeti standartlarının esnetilmesine izin vermez.',
            quality: 1,
          },
          {
            id: 'b',
            text: 'AOC\'ye net veriyle iki seçenek sunarım: ya alternatif GHA\'nın push-back desteğiyle mevcut ekip yoğunlaştırılarak tam yükleme hedeflenir, ya da curfew kesin aşılacaksa AOC/güvenlik prosedürü onayıyla kalan bagajların bir sonraki en erken seferle (rush/expedite) gönderilmesi ve yolculara şeffaf bilgilendirme + varışta WorldTracer/teslim koordinasyonu planlanır.',
            consequence:
              'AOC veri temelli karar verir; uçuş gece kısıtına takılıp iptal olmaz, emniyet/ağırlık-denge tam korunur ve bagaj gecikmesi olursa varış süreci baştan kontrollü yönetilir.',
            explanation:
              'Alternatifleri emniyet, maliyet ve yolcu etkisiyle birlikte netçe AOC\'ye sunmak ve olası bagaj gecikmesinde proaktif teslim zinciri kurmak üst düzey operasyon muhakemesidir.',
            quality: 4,
          },
          {
            id: 'c',
            text: 'Bagajların geride kalma ihtimalini yolculara söylemeden, sadece AOC\'ye "curfew riski var" yazıp tüm kararı merkeze bırakırım.',
            consequence:
              'Merkez saha verisi olmadan geç karar verir; bagaj kalırsa yolcular varışta şok yaşar ve şikâyet patlaması olur.',
            explanation:
              'İstasyon yöneticisi sorunu sadece merkeze ileten değil, somut saha verisi ve çözüm alternatifleri üreten liderdir.',
            quality: 3,
          },
          {
            id: 'd',
            text: 'Gece kısıtını göze alıp tüm bagajlar bitene kadar hiçbir değişiklik yapmadan beklerim; iptal olursa yolcuları otele alırız.',
            consequence:
              'Uçuş curfew nedeniyle iptal olur, 160+ yolcu konaklama ve ertesi günkü uçak rotasyonunda büyük zincirleme hasar oluşur.',
            explanation:
              'Önlenebilir bir curfew iptaline pasifçe sürüklenmek tüm ağı etkileyen yüksek maliyetli bir yönetim zaafıdır.',
            quality: 2,
          },
        ],
      },
      {
        stepNo: 4,
        timeLabel: 'T+90 dk',
        event:
          'Kritik seferler curfew aşımı olmadan kalktı, diğer seferler kontrollü gecikmeyle yönetildi. Ancak GHA iş yavaşlatmasının yarınki sabah dalgasında da devam etme ihtimali yüksek ve merkez tedarikçi yönetimi sizden rapor bekliyor.',
        question: 'Krizin bugünkü kapanışını ve yarınki operasyonun sürekliliğini nasıl planlarsınız?',
        options: [
          {
            id: 'a',
            text: 'Yarın işlerin kendiliğinden normale döneceğini varsayıp ek önlem almadan vardiyayı kapatırım.',
            consequence:
              'Sabah pik dalgasında aynı darboğaz tekrarlanır ve istasyon ikinci gün hazırlıksız yakalanır.',
            explanation:
              'Devam eden tedarikçi riskinde proaktif ertesi gün B planı yapmamak operasyonel körlüktür.',
            quality: 1,
          },
          {
            id: 'b',
            text: 'GHA\'ya resmi bir ihtar e-postası gönderip bugünkü gecikmeleri şikâyet ederim ama yarın için somut kapasite ve yedek plan toplantısı yapmam.',
            consequence:
              'Yazılı kayıt başlasa da ertesi sabahın fiili personel açığı çözülmez.',
            explanation:
              'Sözleşme bildirimi önemli olsa da asıl öncelik ertesi günün operasyonunu ayakta tutacak somut aksiyon planıdır.',
            quality: 2,
          },
          {
            id: 'c',
            text: 'Bugünkü SLA sapmalarını zaman damgalarıyla merkeze raporlarım ve GHA ile yarın sabah için öncelikli uçuş listesini paylaşırım; ancak alternatif GHA ön hazırlığını ve yolcu ön bilgilendirmesini yarına bırakırım.',
            consequence:
              'Kayıt ve ilk koordinasyon iyidir fakat sabah eylem büyürse yedek destek ve yolcu beklenti yönetimi geç kalır.',
            explanation:
              'Raporlama ve öncelik paylaşımı yerindedir; bunun yanına yedek kaynak ve proaktif yolcu iletişim planı da akşamdan eklenmelidir.',
            quality: 3,
          },
          {
            id: 'd',
            text: 'Tüm SLA sapmalarını, rötar kodlarını ve ek maliyetleri nesnel zaman damgalarıyla AOC ve Tedarikçi Yönetimine raporlarım; GHA yönetimi, havalimanı ve alternatif yetkili GHA ile yarın sabah dalgası için asgari kapasite/öncelik protokolü ve gerekirse erken yolcu bilgilendirme planını akşamdan netleştiririm.',
            consequence:
              'Hem sözleşme/SLA delil seti sağlam kurulur hem de ertesi sabahki dalga kontrollü kapasite ve hazır B planıyla karşılanır.',
            explanation:
              'Objektif kayıt, sözleşme yönetimi ve ertesi güne yönelik proaktif süreklilik planı stratejik paydaş liderliğidir.',
            quality: 4,
          },
        ],
      },
    ],
    modelResponse:
      'GHA iş yavaşlatma krizinde istasyon yöneticisi yerel iş hukuku ve rampa yetki sınırlarını kesin biçimde korur; yetkisiz personeli sahaya indirmez ve tedarikçi çalışanlarıyla doğrudan çatışmaya girmez. İlk dakikada gerçek kapasiteyi netleştirip AOC ile ağ/curfew önceliği kurar, alternatif yetkili GHA seçeneklerini tarar. Zaman baskısı altında yükleme ve ağırlık-denge emniyetinden taviz vermeden merkeze veri temelli seçenekler sunar; gün sonunda nesnel SLA kayıtlarını ileterek ertesi sabahın süreklilik planını akşamdan güvenceye alır.',
    communicationTemplate:
      'Sayın Yolcularımız, havalimanındaki yer hizmetleri operasyonlarında yaşanan geçici iş gücü kısıtı nedeniyle bazı seferlerimizde ve bagaj işlemlerinde gecikmeler yaşanabilmektedir. Uçuş emniyetimizden ödün vermeden işlemlerinizi en kısa sürede tamamlamak için havalimanı işletmesi ve operasyon merkezimizle yoğun koordinasyon yürütüyoruz. Güncel biniş ve bagaj bilgileri için lütfen kapı ekranlarını ve görevli duyurularını takip ediniz.',
    linkedCompetencyIds: [
      'isbirligi-catisma-yonetimi',
      'ikna-paydas-etkileme',
      'stratejik-dusunme',
      'ekip-yonetimi-gelistirme',
    ],
  },
  {
    id: 'kriz-yolcu-tibbi-acil',
    title: 'Kapıda / Biniş Sırasında Yolcu Tıbbi Acil Durumu ve Uçuş Kararı',
    category: 'Tıbbi Acil ve İnsan Odaklı Kriz',
    concepts: ['Tıbbi Acil Müdahale', 'Fit-to-Fly Değerlendirmesi', 'Kişisel Veri Gizliliği', 'Refakatçi ve Bagaj Offload', 'LMC / Loadsheet'],
    context:
      'Kurgusal Kuzey Bölge istasyonunda (XGR) FL-815 seferinin binişi son 15 yolcudayken, 64 yaşındaki bir yolcu körük girişinde aniden göğüs ağrısı ve baş dönmesi yaşayarak yere yığılıyor. Yolcunun eşi panik içinde ağlıyor; diğer yolcular etrafında toplanmaya ve telefonla görüntü çekmeye çalışıyor. Kalkışa 14 dakika var ve uçuşta sıkı bir CTOT penceresi bulunuyor.',
    stakeholders: [
      'Havalimanı Tıbbi Acil Ekibi / Paramedikler',
      'Kaptan Pilot, Kabin Ekibi ve Merkez Tıbbi Danışma (MedLink / Şirket Hekimi)',
      'Merkez Operasyon Kontrol (AOC) ve Yük Kontrol (Load Control)',
      'Yolcu ve Refakatçisi (Eşi)',
      'Yer Hizmetleri (Kapı, Rampa/Bagaj) ve Diğer Yolcular',
    ],
    operationalPoints: [
      'Tıbbi acil durumda insan hayatı ve mahremiyet her türlü kalkış saati veya CTOT baskısının kesinlikle üzerindedir.',
      'Yolcunun uçuşa tıbbi olarak uygun olup olmadığı (fit-to-fly) kararı istasyon personelince değil; yetkili sağlık ekibi, kurum tıbbi danışma hattı ve kaptan pilot koordinasyonuyla verilir (süreç kurum prosedürüne göre değişebilir).',
      'Yolcunun sağlık bilgileri kişisel veri ve mahremiyet kapsamındadır; kalabalık uzaklaştırılır, görüntü alınması engellenir ve tanı/durum bilgisi yetkisiz kişilerle paylaşılmaz.',
      'Yolcu ve refakatçisi uçuşa katılamadığında kayıtlı bagajlarının eksiksiz indirilmesi (bagaj mutabakatı), bilet/yeniden düzenleme desteği ve güncel Loadsheet/LMC onayı tamamlanmadan kalkış yapılmaz.',
    ],
    steps: [
      {
        stepNo: 1,
        timeLabel: 'T+0 dk',
        event:
          'Yolcu körük girişinde yere yığıldı, bilinci açık ama nefes almakta zorlanıyor. Eşi panikle "uçuşu kaçırmak istemiyoruz, bir su verelim uçağa geçsin" diyor. Çevredeki yolcular toplanmaya başladı.',
        question: 'İlk 2 dakikada tıbbi müdahale, mahremiyet ve biniş akışını nasıl yönetirsiniz?',
        options: [
          {
            id: 'a',
            text: 'Eşinin isteğine uyup yolcuya su verdirir, iki görevlinin kolunda uçağa alıp kabin ekibinin bakmasını isterim.',
            consequence:
              'Tıbbi değerlendirme yapılmadan uçağa alınan yolcu havada ciddi kalp/solunum krizi geçirebilir; acil iniş (diversion) ve hayati risk doğar.',
            explanation:
              'Göğüs ağrısı ve bayılma belirtisi gösteren yolcuyu tıbbi onay olmadan uçağa almak hayati bir emniyet hatasıdır.',
            quality: 1,
          },
          {
            id: 'b',
            text: 'Havalimanı sağlık ekibini ararım ama binişi durdurmadan diğer yolcuların yanından geçerek uçağa binmeye devam etmesini sağlarım.',
            consequence:
              'Hem sağlık ekibinin müdahale alanı tıkanır hem de yolcunun mahremiyeti ve psikolojik güvenliği zedelenir.',
            explanation:
              'Acil müdahale koridoru açılmadan ve kalabalık uzaklaştırılmadan güvenli ilk yardım yürütülemez.',
            quality: 2,
          },
          {
            id: 'c',
            text: 'Havalimanı acil sağlık ekibini çağırıp binişi geçici durdururum ve alanı açarım; ancak kaptana ve AOC\'ye sağlık ekibi teşhis koyduktan sonra bilgi vermeyi beklerim.',
            consequence:
              'Tıbbi müdahale ve mahremiyet sağlanır fakat kokpit ve AOC CTOT/gecikme etkisinden geç haberdar olur.',
            explanation:
              'İlk müdahale ve alan kontrolü doğrudur ancak kaptan ve AOC\'ye anında erken uyarı vermek operasyonel hazırlık sağlar.',
            quality: 3,
          },
          {
            id: 'd',
            text: 'Binişi derhal durdurup havalimanı acil sağlık ekibini çağırırım; alanı ve mahremiyeti koruyarak diğer yolcuları sakin biçimde geriye alır, görüntü çekilmesini nazikçe engellerim; eşini sakinleştirip yanında bir görevli bırakırken kaptan pilotu ve AOC\'yi anında bilgilendiririm.',
            consequence:
              'Sağlık ekibi saniyeler içinde engelsiz müdahale eder, yolcunun mahremiyeti korunur, eşi desteklenir ve kokpit/AOC zamanında hazırlık yapar.',
            explanation:
              'İnsan hayatı, mahremiyet, refakatçi desteği ve eş zamanlı operasyon bildirimi tıbbi acil liderliğinin temelidir.',
            quality: 4,
          },
        ],
      },
      {
        stepNo: 2,
        timeLabel: 'T+20 dk',
        event:
          'Paramedikler ilk kontrolü yaptı; tansiyon düzensizliği ve göğüs ağrısı nedeniyle yolcunun hastanede değerlendirilmesini öneriyorlar. Yolcu ise "şimdi iyiyim, sorumluluk bende, kâğıt imzalayıp uçağa bineyim" diye ısrar ediyor. CTOT penceresi kapanmak üzere.',
        question: 'Uçuşa uygunluk (fit-to-fly) kararında yetki ve sorumluluk sınırını nasıl uygularsınız?',
        options: [
          {
            id: 'a',
            text: 'Yolcuya kendi sorumluluğunu kabul ettiğine dair bir yazı imzalatıp uçağa kabul ederim ki CTOT kaçmasın.',
            consequence:
              'Kendi beyanı tıbbi uygunluk yerine geçmez; havada ağırlaşma durumunda hayati tehlike ve ağır hukuki sorumluluk doğar.',
            explanation:
              'Yolcunun feragat yazısı tıbbi fit-to-fly onayının yerini tutmaz; uçuş emniyeti ve insan hayatı böyle bir riske atılamaz.',
            quality: 1,
          },
          {
            id: 'b',
            text: 'Kararı bizzat üstlenmeden havalimanı sağlık ekibinin değerlendirmesini kurum tıbbi danışma hattı ve kaptan pilotla anında buluştururum; tıbbi onay çıkmadığı için yolcuyu nazik ve empatik biçimde uçağa kabul edemeyeceğimizi açıklayıp eşiyle birlikte hastane nakil ve bilet koruma sürecini başlatırım.',
            consequence:
              'Karar tamamen yetkili tıbbi ve kaptan otoritesine dayanır; yolcu ve eşi saygılı, destekleyici bir yaklaşımla hastaneye yönlendirilir.',
            explanation:
              'Tıbbi uygunluk kararını yetkili otoritelere bırakmak ve reddi yüksek empati ile destekle sunmak hem emniyet hem müşteri odaklılığı sağlar.',
            quality: 4,
          },
          {
            id: 'c',
            text: 'Yolcunun ısrarı üzerine "bir 15 dakika daha burada otursun, iyi hissederse bindirelim" diyerek uçağı ve paramedikleri bekletirim.',
            consequence:
              'Hastanın hastaneye ulaşması kritik ölçüde gecikir ve uçuşun tüm slot/operasyon dengesi bozulur.',
            explanation:
              'Göğüs ağrısı şüphesinde tıbbi öneriye aykırı bekleme hem hasta için tehlikelidir hem de karar gecikmesi yaratır.',
            quality: 2,
          },
          {
            id: 'd',
            text: 'Sağlık ekibinin önerisi doğrultusunda yolcuyu uçağa almayacağımızı bildiririm; ancak kaptan/tıbbi danışma kaydını almadan ve refakatçisine bilet/hastane desteği atamadan doğrudan uçuşa dönerim.',
            consequence:
              'Yolcu uçuşa alınmayarak hayati risk önlenir ama panik halindeki eşi yabancı bir havalimanında desteksiz kalır ve resmi tıbbi red kaydı eksik olur.',
            explanation:
              'Uçağa almama yönü doğru olsa da resmi prosedür kaydı ve hasta/refakatçi insan odaklı desteği eksiksiz tamamlanmalıdır.',
            quality: 3,
          },
        ],
      },
      {
        stepNo: 3,
        timeLabel: 'T+45 dk',
        event:
          'Yolcu ve eşi ambulansla hastaneye sevk edildi. Çiftin uçak ambarında 3 adet kayıtlı bagajı bulunuyor. Kaptan yeni CTOT için hazır olmak istiyor; rampa amiri bagajları bulmanın 10 dakika süreceğini söylüyor.',
        question: 'Bagaj mutabakatı, ağırlık-denge ve hasta yakını desteğini nasıl dengelersiniz?',
        options: [
          {
            id: 'a',
            text: 'Yeni CTOT yetişsin diye 3 bagajı uçakta bırakıp varış istasyonuna "geri gönderin" mesajı atarım.',
            consequence:
              'Yolcusuz bagajın uçakta bırakılması ağır güvenlik ihlalidir ve hastanedeki çiftin ilaç/kişisel eşyalarına ulaşması engellenir.',
            explanation:
              'Uçmayan yolcunun bagajı güvenlik gereği mutlaka indirilmeli, ayrıca tıbbi durumda eşyalarının kendilerine ulaştırılması sağlanmalıdır.',
            quality: 1,
          },
          {
            id: 'b',
            text: '3 bagajı indirtip kayıp eşya deposuna koydururum ve uçuşu gönderirim; çifte ulaşmak için ertesi gün aramalarını beklerim.',
            consequence:
              'Uçuş güvenliği sağlanır ama hastanede bulunan çiftin kişisel eşyaları ve bilet durumuyla ilgili iletişimi kopar.',
            explanation:
              'Bagaj indirme güvenlik açısından doğrudur ancak insan odaklı kriz yönetimi hasta yakınına proaktif destek gerektirir.',
            quality: 2,
          },
          {
            id: 'c',
            text: 'Rampa ekibine 3 bagajın derhal indirilmesi (offload) talimatını verip güncel yolcu/bagaj sayımı ve LMC/Loadsheet onayını tamamlatırım; eş zamanlı bir istasyon görevlisini bagaj teslimi, hastane iletişim koordinasyonu ve esnek yeniden biletleme desteği için çiftle ilgilenmek üzere görevlendiririm.',
            consequence:
              'FL-815 tam güvenlik ve güncel Loadsheet ile kalkar; çiftin eşyaları ve yeniden seyahat hakları güvenceye alınır.',
            explanation:
              'Bagaj mutabakatı, ağırlık-denge doğruluğu ve insani takip görevlendirmesi operasyonel kusursuzluğu tamamlar.',
            quality: 4,
          },
          {
            id: 'd',
            text: '3 bagajın indirilmesini ve güncel Loadsheet\'i tamamlatıp uçağı kaldırırım; ancak hastaneye giden çiftin bagaj teslimi ve bilet düzenlemesi için görevli atamayı uçak kalktıktan sonraya bırakırım.',
            consequence:
              'Uçuş emniyetle kalkar fakat o sırada hastanede olan eş bilgi alamadığı için yoğun endişe yaşar.',
            explanation:
              'Uçuş güvenliği adımları eksiksizdir; paralel bir görevliyle hasta yakınını o anda bilgilendirmek hizmeti belirgin biçimde güçlendirir.',
            quality: 3,
          },
        ],
      },
      {
        stepNo: 4,
        timeLabel: 'T+90 dk',
        event:
          'FL-815 yeni slotla güvenle kalktı. Olaydan etkilenen kapı görevlisi oldukça sarsılmış görünüyor; diğer yolcuların gecikme soruları ve olayın resmi raporlaması da önünüzde.',
        question: 'Tıbbi acil sonrası kapanış, veri gizliliği ve ekip desteğini nasıl yönetirsiniz?',
        options: [
          {
            id: 'a',
            text: 'Tıbbi olay ve rötar kaydını kişisel sağlık verilerini koruyarak yalnızca yetkili kurum kanallarına raporlarım; hastaneye giden refakatçinin temel ihtiyaç/bilet desteğinin sürdüğünü teyit eder ve sarsılan kapı görevlisiyle kısa, destekleyici bir değerlendirme görüşmesi yaparım.',
            consequence:
              'Yasal gizlilik ve operasyonel kayıt eksiksiz tamamlanır, hasta yakını desteklenir ve ekibin psikolojik dayanıklılığı korunur.',
            explanation:
              'Gizlilik uyumu, insan odaklı takip ve ekip refahına özen göstermek olgun bir yönetici kapanışıdır.',
            quality: 4,
          },
          {
            id: 'b',
            text: 'Olayı ve gecikmeyi doğru kaydedip ekibe teşekkür ederim; ancak sarsılan görevliyle bire bir ilgilenmeden hemen sıradaki uçuşa geçerim.',
            consequence:
              'Resmi süreç tamamlanır fakat duygusal yük altında kalan personelin hata yapma riski bir sonraki seferde artabilir.',
            explanation:
              'Kayıt disiplini doğrudur ancak travmatik/stresli bir tıbbi olay sonrası ekibin zihinsel durumunu kontrol etmek emniyetin parçasıdır.',
            quality: 3,
          },
          {
            id: 'c',
            text: 'Yolcuları bilgilendirmek adına gecikmenin "kalp krizi geçiren X koltuğundaki yolcu" yüzünden yaşandığını ayrıntılı biçimde duyururum.',
            consequence:
              'Yolcunun kimliği ve tıbbi durumu ifşa edilerek ağır kişisel veri gizliliği ihlali yapılır.',
            explanation:
              'Diğer yolculara yalnızca genel "tıbbi acil durum" bilgisi verilebilir; kimlik veya sağlık detayı asla paylaşılmaz.',
            quality: 1,
          },
          {
            id: 'd',
            text: 'Uçak kalktığı için olayın kapandığını düşünür, herhangi bir tıbbi olay raporu veya istasyon içi kayıt açmam.',
            consequence:
              'Tıbbi red (medical offload), bilet esnekliği ve olası yolcu/sigorta takibi için hiçbir resmi dayanak kalmaz.',
            explanation:
              'Tıbbi olay ve red süreçleri hem mevzuat/sigorta hem de yolcunun sonraki uçuşta fit-to-fly kontrolü için mutlaka kayıt altına alınmalıdır.',
            quality: 2,
          },
        ],
      },
    ],
    modelResponse:
      'Tıbbi acil krizinde istasyon yöneticisi ilk saniyede binişi durdurur, sağlık ekibini çağırır, mahremiyet ve müdahale alanı açar ve kaptan/AOC\'yi bilgilendirir. Uçuşa uygunluk (fit-to-fly) kararını yolcu ısrarına veya CTOT baskısına göre değil, tamamen sağlık ekibi, kurum tıbbi danışma hattı ve kaptan koordinasyonuyla yürütür. Tıbbi red sonrasında bagaj mutabakatı ve güncel Loadsheet ile uçuşu emniyetle kaldırırken eş zamanlı bir görevliyle hasta/refakatçi desteğini sürdürür; kapanışta kişisel sağlık verisi gizliliğini ve ekip refahını korur.',
    communicationTemplate:
      'Sayın Yolcularımız, biniş sürecinde yaşanan bir tıbbi acil durum nedeniyle sağlık ekiplerinin müdahalesine öncelik verilmiş olup, uçuşumuzda kısa süreli bir gecikme yaşanmaktadır. Tüm ekiplerimiz operasyonun en kısa sürede ve emniyetle tamamlanması için çalışmaktadır. Anlayışınız ve hassasiyetiniz için teşekkür ederiz.',
    linkedCompetencyIds: [
      'dayaniklilik-baski-performans',
      'karar-verme-muhakeme',
      'musteri-hizmet-odaklilik',
      'emniyet-kulturu-adil-kultur',
    ],
  },
  {
    id: 'kriz-inad-sinir-polisi',
    title: 'Kabul Edilmeyen (INAD) Yolcu, Eksik Belge ve Sınır Polisi Krizi',
    category: 'Sınır, Belge Kontrolü ve Uyum',
    concepts: ['INAD Yönetimi', 'Belge ve Vize Doğrulaması', 'Sınır Polisi Koordinasyonu', 'Kaptan Bilgilendirmesi', 'Kök Neden ve Eğitim'],
    context:
      'Kurgusal sınır kapısı istasyonunda (XHL) yeni inen FL-902 seferinizdeki 2 yolcunun varış ülkesine giriş için geçerli vizesi olmadığı sınır polisi (göçmenlik) tarafından tespit ediliyor ve yolcular INAD (Inadmissible Passenger) statüsüne alınıyor. Sınır polisi, iki yolcunun aynı uçağın 55 dakika sonraki dönüş bacağıyla (FL-903) geri gönderilmesini talep ediyor. Yolculardan biri sert tepki gösterip geri dönmeyeceğini söylüyor; ayrıca FL-903 tamamen dolu (overbooked değil ama %100 dolu).',
    stakeholders: [
      'Yerel Sınır Polisi / Göçmenlik Otoritesi',
      'Kaptan Pilot ve Kabin Amiri (FL-903)',
      'Merkez Operasyon Kontrol (AOC) ve Kurum Güvenlik / Belge Uyum Birimi',
      'Kalkış İstasyonu Yönetimi (Kök Neden İncelemesi)',
      'INAD Yolcular ve FL-903 Yolcuları (Gönüllü Değişiklik Yönetimi)',
    ],
    operationalPoints: [
      'Uluslararası kolaylaştırma ilkeleri doğrultusunda ülkeye kabul edilmeyen (INAD) yolcunun geri taşınması, gözetim ve idari süreç koordinasyonu kural olarak taşıyıcı sorumluluğundadır (ayrıntılı yükümlülükler ve olası idari para cezaları ev sahibi ülke mevzuatına göre değişebilir).',
      'INAD yolcunun uçuşa kabulünde risk değerlendirmesi (refakatsiz/refakatli gereksinimi, davranış profili) ve kaptan pilotun yazılı/resmi bilgilendirilmesi zorunludur; uçuş emniyetini tehdit eden bir davranışta son kabul kararı kaptana aittir.',
      'Dolu dönüş uçuşunda yer açılması gerekiyorsa öncelikle gönüllü yolcu arama (voluntary denied boarding) ve kurum prosedürüne uygun telafi/yeniden yönlendirme uygulanır; gizlilik gereği diğer yolculara INAD detayı açıklanmaz.',
      'Benzer belge hatalarının ve idari yaptırımların tekrarını önlemek için kalkış istasyonundaki belge kontrol sistemi (TIMATIC/APIS vb.) kayıtları incelenir ve kök neden geri bildirimi yapılır.',
    ],
    steps: [
      {
        stepNo: 1,
        timeLabel: 'T+0 dk',
        event:
          'Sınır polisi amiri ofisinize ulaşıp 2 INAD yolcu için resmi geri gönderim belgesini teslim etti ve FL-903 ile dönüşlerini talep etti. Yolculardan biri yüksek sesle bağırarak uçağa binmeyeceğini söylüyor.',
        question: 'İlk 10 dakikada sınır polisi, emniyet değerlendirmesi ve merkez koordinasyonunu nasıl başlatırsınız?',
        options: [
          {
            id: 'a',
            text: 'Sınır polisiyle iş birliği içinde resmi INAD belgelerini teslim alıp yolcuların belge/giriş reddi detaylarını doğrularım; direnç gösteren yolcu için sınır polisiyle risk/refakat değerlendirmesi yapıp durumu derhal kaptan pilot, AOC ve kurum güvenlik birimine bildiririm.',
            consequence:
              'Resmi otoriteyle yapıcı ilişki kurulur, güvenlik riski erkenden değerlendirilir ve kaptan ile AOC sürpriz yaşamadan karar sürecine dahil olur.',
            explanation:
              'Sınır polisiyle profesyonel uyum, dirençli yolcu için erken risk değerlendirmesi ve kaptan/AOC bilgilendirmesi INAD yönetiminin ilk şartıdır.',
            quality: 4,
          },
          {
            id: 'b',
            text: 'Belgeleri teslim alıp kaptanı bilgilendiririm ve gönüllü koltuk aramaya başlarım; ancak direnç gösteren yolcunun davranış riskini ve refakat ihtiyacını sınır polisiyle detaylı değerlendirmeden uçağa yönlendirmeyi planlarım.',
            consequence:
              'Süreç hızlanır fakat biniş kapısında veya kabinde yolcunun taşkınlık çıkarması uçuş güvenliğini ve tüm yolcuları riske atar.',
            explanation:
              'Kaptan bilgilendirmesi ve yer planlaması doğrudur ancak dirençli INAD yolcuda güvenlik/refakat değerlendirmesi atlanamaz.',
            quality: 3,
          },
          {
            id: 'c',
            text: 'Sınır polisine "bizim dönüş uçağımız dolu, bu yolcuları kabul etmiyoruz, siz başka havayoluyla gönderin" diyerek resmi belgeyi imzalamayı reddederim.',
            consequence:
              'Yerel göçmenlik otoritesiyle ciddi hukuki kriz doğar, idari yaptırımlar ağırlaşır ve istasyonun resmi temsiliyet itibarı zedelenir.',
            explanation:
              'Taşıyıcının INAD geri taşıma sorumluluğunu otoriteye karşı reddetmek hem uluslararası uygulamaya hem kurumsal temsiliyete aykırıdır.',
            quality: 1,
          },
          {
            id: 'd',
            text: 'Direnç gösteren yolcuyu sakinleştirmek için kendi başıma göçmenlik polisinin kararını sorgular ve "belki bir istisna yapıp ülkeye alırlar" diye 20 dakika tartışırım.',
            consequence:
              'Egemen sınır otoritesinin kararı değişmez; değerli turnaround süresi boşa gider ve dönüş uçuşu rötar riskine girer.',
            explanation:
              'Ülkeye kabul yetkisi tamamen sınır polisinindir; istasyon yöneticisi kararı tartışmak yerine yasal süreci profesyonelce yönetir.',
            quality: 2,
          },
        ],
      },
      {
        stepNo: 2,
        timeLabel: 'T+20 dk',
        event:
          'Sınır polisiyle görüşme sonucu sakin olan 1. INAD yolcu dönüşü kabul etti; 2. yolcu hâlâ sözlü tepki veriyor ancak fiziksel şiddet yok. Kaptan pilot risk değerlendirmesi istiyor ve aynı anda FL-903\'te %100 doluluk nedeniyle 2 koltuk açılması gerekiyor.',
        question: 'Dolu uçuşta yer açma ve kaptanla güvenlik kararını nasıl paralel yürütürsünüz?',
        options: [
          {
            id: 'a',
            text: 'Kapıda mikrofonla "iki kaçak/vizesiz yolcu geri gönderilecek, bu yüzden iki kişi uçaktan insin" diye anons yaptırırım.',
            consequence:
              'INAD yolcuların gizliliği ihlal edilir, kapıda güvenlik gerginliği ve yolcu tepkisi büyür.',
            explanation:
              'INAD yolcuların statüsü ve kişisel bilgileri diğer yolculara kesinlikle açıklanmaz.',
            quality: 1,
          },
          {
            id: 'b',
            text: 'Gönüllü sormadan en ucuz bileti almış 2 yolcunun biniş kartını sistemden iptal edip uçuşa almayacağımızı bildiririm.',
            consequence:
              'Gönüllü arama adımı atlandığı için yolcu hakları ilkeleri ihlal edilir, kapıda büyük çatışma ve yüksek tazminat/şikâyet doğar.',
            explanation:
              'Kapasite ihtiyacı doğduğunda önce kurum prosedürüne uygun gönüllü yolcu (voluntary) çağrısı yapılması temel ilkedir.',
            quality: 2,
          },
          {
            id: 'c',
            text: 'Kapıda INAD detayı vermeden kurum prosedürüne uygun gönüllü (voluntary) alternatif uçuş ve telafi çağrısı başlatırım; aynı anda kaptan pilot, sınır polisi ve kurum güvenlik birimiyle 2. yolcunun davranış/refakat riskini netleştirip kaptanın nihai kabul kararına göre 1 veya 2 koltuk planını kesinleştiririm.',
            consequence:
              'Gizlilik korunur, gönüllü yolcular memnuniyetle bir sonraki sefere aktarılır ve kabin güvenliği kaptan onayıyla tam güvenceye alınır.',
            explanation:
              'Gizlilik, gönüllü yolcu yönetimi ve kaptan-güvenlik ortak risk değerlendirmesi profesyonel INAD operasyonudur.',
            quality: 4,
          },
          {
            id: 'd',
            text: 'Gönüllü çağrısını başlatıp 2 koltuk ayırırım; ancak kaptana sadece "iki INAD var" diyerek 2. yolcunun tepkili tavrından söz etmem ki kaptan yolcuyu reddetmesin.',
            consequence:
              'Kaptan eksik bilgiyle karar verir; binişte sorun yaşanırsa kokpit güveni ciddi biçimde sarsılır ve uçuş emniyeti riske girer.',
            explanation:
              'Kaptana eksik veya filtrelenmiş güvenlik bilgisi vermek emniyet kültürüne ve kokpit-istasyon güvenine aykırıdır.',
            quality: 3,
          },
        ],
      },
      {
        stepNo: 3,
        timeLabel: 'T+45 dk',
        event:
          '2 gönüllü yolcu bir sonraki sefere aktarıldı. 1. INAD yolcu sorunsuz kabul edildi; ancak 2. yolcu biniş kapısına gelirken tekrar taşkınlık çıkarıp uçuşa binmeyeceğini söyledi. Kaptan pilot, refakatsiz olarak 2. yolcuyu kabin emniyeti gerekçesiyle reddetti. Sınır polisi çözüm soruyor.',
        question: 'Kaptanın emniyet reddi ile sınır polisinin beklentisini nasıl dengelersiniz?',
        options: [
          {
            id: 'a',
            text: 'Kaptanla tartışıp "sınır polisi ısrar ediyor, yolcuyu zorla oturtup götürelim" diye baskı yaparım.',
            consequence:
              'Kaptanın nihai uçuş emniyeti otoritesi ihlal edilmeye çalışılır; kabinde havada ağır güvenlik olayı (unruly passenger) riski doğar.',
            explanation:
              'Uçuş emniyeti ve kabin güvenliği konusunda kaptanın ret kararına baskı yapılamaz; bu karar tartışmasız desteklenir.',
            quality: 1,
          },
          {
            id: 'b',
            text: '1. INAD yolcuyu gönderip 2. yolcuyu havalimanı polis odasında bırakır, AOC\'ye bilgi vermeden normal işlerime dönerim.',
            consequence:
              '2. yolcunun gözetim, bakım ve sonraki refakatli transfer süreci sahipsiz kalır; sınır polisiyle ciddi uyum krizi yaşanır.',
            explanation:
              'Kabul edilmeyen 2. yolcu için alternatif güvenli transfer planı kurulmadan konu kapatılamaz.',
            quality: 2,
          },
          {
            id: 'c',
            text: 'Kaptanın kararını sınır polisine iletip 1. INAD yolcuyla FL-903\'ü zamanında kaldırırım; ancak 2. yolcunun refakatli bir sonraki sefer planlamasını ve gözetim koşullarını ertesi vardiyaya bırakırım.',
            consequence:
              'FL-903 güvenle kalkar fakat 2. yolcu uzun süre belirsizlikte bekler ve yerel otoriteyle gerginlik büyür.',
            explanation:
              'Kaptan kararını savunmak ve 1. yolcuyla seferi kaldırmak doğrudur; eş zamanlı olarak 2. yolcunun sonraki güvenli transfer planı da başlatılmalıdır.',
            quality: 3,
          },
          {
            id: 'd',
            text: 'Kaptanın emniyet kararını net ve diplomatik biçimde sınır polisine aktarırım; 1. INAD yolcu, resmi pasaport/evrak teslimi (kaptan/kabin amiri prosedürüne uygun) ve güncellenen Loadsheet ile FL-903\'ü emniyetle kaldırırken, 2. yolcu için AOC ve güvenlik birimiyle yetkili refakatli (escorted) en yakın alternatif sefer ve bekleme/gözetim düzenini hemen planlarım.',
            consequence:
              'Uçuş emniyeti tam korunur, sınır polisi kurumsal ciddiyeti görerek iş birliğini sürdürür ve 2. yolcu için güvenli çözüm anında devreye girer.',
            explanation:
              'Emniyet otoritesine saygı, prosedüre uygun evrak teslimi ve reddedilen yolcu için derhal alternatif refakatli plan kurma dengeli paydaş yönetimidir.',
            quality: 4,
          },
        ],
      },
      {
        stepNo: 4,
        timeLabel: 'T+90 dk',
        event:
          'FL-903 güvenle kalktı, 2. yolcunun refakatli akşam transferi AOC ve sınır polisiyle mutabakata bağlandı. Ancak incelemede bu istasyona son 30 günde aynı kalkış noktasından 3. kez eksik vizeli yolcu geldiği ve yüksek idari para cezası riski oluştuğu fark edildi.',
        question: 'Tekrarlayan INAD riskini ve idari ceza maruziyetini önlemek için nasıl bir kapanış ve iyileştirme yaparsınız?',
        options: [
          {
            id: 'a',
            text: 'Bugünkü belgeleri dosyalarım; kalkış istasyonu kendi sorumluluk alanı olduğu için oraya herhangi bir geri bildirim göndermem.',
            consequence:
              'Aynı belge kontrol açığı devam eder, gelecek ay yeni INAD vakaları ve yüksek idari cezalar oluşur.',
            explanation:
              'Ağ bakış açısı olan bir istasyon yöneticisi tekrarlayan kök nedeni kendi istasyonunda bırakmaz, kaynak noktaya geri bildirim verir.',
            quality: 1,
          },
          {
            id: 'b',
            text: 'Son 30 gündeki 3 vakanın belge ve check-in kayıtlarını birleştirip merkez belge uyum/operasyon birimine ve kalkış istasyonuna yapıcı bir kök neden özeti iletirim; yerel vize/geçiş kurallarındaki güncel hassasiyetlerin check-in ve kapı doğrulama listesine (TIMATIC/belge kontrol adımı) eklenmesini, ayrıca olası idari ceza dosyası için tüm resmi kanıtların arşivlenmesini koordine ederim.',
            consequence:
              'Tekrarlayan hata kaynağı sistemik olarak kapanır, kurum idari ceza/itiraz dosyasında güçlü belge setine sahip olur ve ağ genelinde uyum artar.',
            explanation:
              'Veri temelli trend analizi, yapıcı istasyonlar arası geri bildirim ve hukuki/idari arşiv disiplini yüksek hesap verebilirlik göstergesidir.',
            quality: 4,
          },
          {
            id: 'c',
            text: 'Kalkış istasyonu şefine sert bir suçlayıcı e-posta atıp tüm sorumluluğu ve cezayı onlara yüklerim.',
            consequence:
              'Savunma ve çatışma ortamı doğar; gerçek sistemsel eksiklik (ör. belge kontrol ekranı veya yeni vize kuralı eğitimi) çözülemez.',
            explanation:
              'Suçlayıcı iletişim kurum içi iş birliğini bozar; kanıta dayalı, yapıcı kök neden paylaşımı kalıcı çözüm üretir.',
            quality: 2,
          },
          {
            id: 'd',
            text: 'Merkeze bugünkü INAD olayının kısa özetini yollarım ama son 30 günlük tekrar desenini ve yerel belge kontrolü güncelleme önerisini ayrıca analiz etmem.',
            consequence:
              'Günlük raporlama tamamlanır fakat tekrarlayan idari ceza riski kalıcı olarak giderilmez.',
            explanation:
              'Tekil olay raporu yeterli değildir; 30 günde 3. tekrar bir sistem sorununa işaret eder ve proaktif analiz gerektirir.',
            quality: 3,
          },
        ],
      },
    ],
    modelResponse:
      'INAD ve sınır polisi krizinde istasyon yöneticisi yerel göçmenlik otoritesinin egemen yetkisine saygılı, profesyonel ve iş birliği odaklı bir çizgi korur. Dirençli yolcu için erken güvenlik/refakat risk değerlendirmesi yapıp kaptan pilotu şeffaf biçimde bilgilendirir; dolu dönüş uçuşunda gizlilikten ödün vermeden gönüllü yolcu süreciyle yer açar. Kaptanın uçuş emniyeti reddini kesin biçimde desteklerken sınır polisine anında refakatli alternatif plan sunar; kapanışta ise tekrarlayan belge kontrolü zafiyetini veriyle analiz edip merkez ve kalkış istasyonuyla kalıcı iyileştirme başlatır.',
    communicationTemplate:
      'Sayın Yolcularımız, [Uçuş No] seferimizdeki operasyonel kapasite düzenlemesi kapsamında bir sonraki en yakın seferimizle seyahat etmeye gönüllü olabilecek yolcularımız için kurum prosedürümüz doğrultusunda öncelikli yeniden rezervasyon ve destek seçenekleri sunulmaktadır. İlgilenen yolcularımızın [Kapı] kontuarında görevlilerimizle görüşmesini rica ederiz.',
    linkedCompetencyIds: [
      'ikna-paydas-etkileme',
      'analitik-dusunme',
      'sonuc-odaklilik-hesap-verebilirlik',
      'ekip-yonetimi-gelistirme',
    ],
  },
];

export const getCrisisScenario = (id: string | undefined): CrisisScenario | undefined =>
  id ? crisisScenarios.find((s) => s.id === id) : undefined;
