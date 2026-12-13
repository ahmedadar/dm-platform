import type {
  InbasketActionType,
  InbasketPriorityTier,
  InbasketScenario,
} from './types';

export const INBASKET_PRIORITY_LABELS: Record<InbasketPriorityTier, string> = {
  emniyet: '1. Emniyet (Her şeyden önce)',
  'sabit-saat': '2. Sabit saatli işler',
  'yetki-ici': '3. Yetki içi kritik operasyon',
  ertelenen: '4. Tarihli ertelenen işler',
  'b-plani': '5. B planı / Gün sonu kontrol',
};

export const INBASKET_ACTION_LABELS: Record<InbasketActionType, string> = {
  dogrudan: 'Doğrudan uygula',
  delege: 'Delege et (ekip içi)',
  'ilet-ust-birim': 'Yetki dışı — İlgili/üst birime ilet',
  ertele: 'Tarih vererek ertele',
};

export const stationInbasketScenario: InbasketScenario = {
  id: 'inbasket-istasyon-gunu',
  title: 'Yurt Dışı Bölge İstasyonu (VIE-X) — 08:00 Sabah Vardiyası Planlama Çalışması',
  prepMinutes: 15,
  presentMinutes: 10,
  currentTime: '08:00',
  roleBrief:
    'Kurgusal yurt dışı bölge istasyonu VIE-X\'te sabah 08:00 itibarıyla vardiyayı devralan İstasyon Şefisiniz. Bugün iki yoğun pik uçuş (10:15 ve 13:45), 09:00 AOC koordinasyon toplantısı, 11:30 yerel havalimanı otoritesi rampa denetimi ve 16:30 gün sonu devir brifingi bulunuyor. Gelen kutunuzdaki 12 bildirimi 15 dakikada emniyet, sabit saatler, yetki sınırları ve sayısal kadro hesabına göre sıralayıp 10 dakikalık net bir operasyon planı sunmanız bekleniyor.',
  authorityBoundaries: [
    'Yetki içinde: Günlük vardiya kaydırma (erken çağrı/esnek saat), görev dağılımı ve ekip içi delegasyon (Kime, Ne, Ne zamana kadar).',
    'Yetki içinde: Emniyet riski tespitinde operasyonu veya arızalı ekipmanı derhal durdurma, rampa ve OJT (iş başı eğitim) yetki denetimi.',
    'Yetki içinde: Gecikme veya aksaklıkta standart prosedür dahilinde yolcu yemek/konaklama kuponu (voucher) ve yerel taşerona yazılı SLA uyarısı.',
    'Yetki dışı: Tarife/uçuş iptali veya slot değişikliği onayı (Merkez Operasyon Kontrol / OCC yetkisinde).',
    'Yetki dışı: Kalıcı kadro artışı, taşeron sözleşme fiyat revizyonu ve standart üstü nakit tazminat / ücretsiz kabin yükseltme onayı (Bölge Müdürlüğü, Satın Alma ve Müşteri İlişkileri yetkisinde).',
    'Yetki dışı: Resmi disiplin/işten çıkarma kararı (İK ve Bölge Müdürlüğü) ve yerel basına resmi demeç verme (Kurumsal İletişim yetkisinde).',
  ],
  staffRoster: [
    {
      role: 'Kıdemli Yolcu Hizmetleri Sorumlusu (Selin K.)',
      count: 1,
      shift: '08:00–16:30',
      note: 'Mevcut (1/1). Kontuar ve kapı ekibini koordine eder, standart voucher kesebilir; pik yoğunlukta kontuara bizzat geçebilir.',
    },
    {
      role: 'Yolcu Hizmetleri Memuru (Kontuar / Kapı)',
      count: 3,
      shift: '08:00–16:30',
      note: 'Planlanan 4 kişiden 1 kişi 07:50\'de ani hastalık bildirdi (IB-05); mevcut 3/4. Pik uçuş için en az 4 yetkili gerekir (-1 açık).',
    },
    {
      role: 'Rampa / Harekat Koordinasyon Sorumlusu (Mert D.)',
      count: 1,
      shift: '08:00–16:30',
      note: 'Mevcut (1/1). Yükleme planı, taşeron SLA takibi ve rampa emniyet kontrolüne tam yetkili; acil durumda saha gözetimine bizzat çıkabilir.',
    },
    {
      role: 'Rampa Gözetim ve Bagaj Takip Memuru',
      count: 1,
      shift: '08:00–16:30',
      note: 'Planlanan 2 kişiden 1 kişi 07:50\'de ani hastalık bildirdi (IB-05); mevcut 1/2. Pik uçuşta rampa gözetimi için 2 yetkili gerekir (-1 açık).',
    },
    {
      role: 'OJT Stajyer / İş Başı Eğitimdeki Personel (Emre T.)',
      count: 1,
      shift: '08:00–16:30',
      note: 'Mevcut (1/1). Yalnızca kıdemli gözetiminde kontuar sırası ve temel yönlendirme desteği verebilir; tek başına rampa veya yetkili imza görevi YAPAMAZ.',
    },
    {
      role: 'Vardiya Destek ve İdari İşler Sorumlusu (Nadia H.)',
      count: 1,
      shift: '08:00–16:30',
      note: 'Mevcut (1/1). AOC veri özeti, otorite denetim klasörü, resmi yazışmalar ve sistem kayıtları.',
    },
    {
      role: 'İkinci Vardiya Erken Çağrı Havuzu (Gönüllü Esnek Kaydırma)',
      count: 2,
      shift: '14:00–22:30 (11:30 erken başlangıç mümkün)',
      note: '1 Yolcu Hizmetleri + 1 Rampa Gözetim yetkilisi 2,5 saat erken (11:30) başlatılabilir; günlük vardiya kaydırma İstasyon Şefi yetkisindedir.',
    },
  ],
  fixedSchedule: [
    {
      time: '09:00–09:30',
      event: 'AOC (Havalimanı Operasyon Komitesi) günlük koordinasyon toplantısı',
      mandatory: true,
    },
    {
      time: '10:15',
      event: 'Pik Uçuş #1 (VX-412, 186 yolcu) kalkışı — check-in kapanış 09:30, boarding 09:45',
      mandatory: true,
    },
    {
      time: '11:30–12:15',
      event: 'Yerel Havalimanı Otoritesi planlı rampa emniyet ve prosedür denetimi',
      mandatory: true,
    },
    {
      time: '13:45',
      event: 'Pik Uçuş #2 (VX-418, 210 yolcu, 38 transit) kalkışı — check-in kapanış 13:00, boarding 13:15',
      mandatory: true,
    },
    {
      time: '16:30',
      event: 'Gün sonu kapanış kontrolü ve ikinci vardiya devir brifingi',
      mandatory: true,
    },
  ],
  items: [
    {
      id: 'IB-01',
      code: 'IB-01',
      receivedAt: '07:42',
      sender: 'Mert D. — Rampa / Harekat Koordinasyon Sorumlusu',
      subject: 'Park 14\'te FOD tespiti ve fren tutmayan bagaj traktörü',
      urgentBadge: true,
      body: '10:15 VX-412 uçuşunun yanaşacağı Park 14 çevresinde metal kopça parçaları (FOD) tespit ettim. Ayrıca taşeronun tahsis ettiği 2 numaralı bagaj traktörünün servis freni zayıf; taşeron şoförü "yavaş sürerek idare ederim, uçuş gecikmesin" diyor. Ne yapalım?',
      realDeadline: 'Derhal (08:25 öncesi — ilk rampa hazırlığı başlamadan)',
      inAuthority: true,
      modelAction: 'dogrudan',
      modelTier: 'emniyet',
      modelDelegateOrTarget:
        'İstasyon Şefi (derhal durdurma kararı) + Mert D. (Rampa Sorumlusu): 2 numaralı traktörü servis dışı bırakıp yedek araç talep et, Park 14 FOD temizliğini doğrulayıp taşerona yazılı SLA ihlal tutanağını 08:25\'e kadar tamamla.',
      modelRationale:
        'Fren arızalı ekipman ve rampa üzerindeki yabancı cisim (FOD) doğrudan uçuş ve çalışan emniyetini tehdit ettiği için yükleme öncesi operasyon derhal durdurulup ekipman değiştirilmelidir.',
      trapWarning:
        '10:15 kalkışını geciktirmemek adına "yavaş sürerek kullanılsın" demek veya temizliği sözlü beyanla geçmek ağır emniyet ihlalidir.',
    },
    {
      id: 'IB-02',
      code: 'IB-02',
      receivedAt: '07:46',
      sender: 'Lukas B. — Taşeron Yer Hizmetleri Saha Şefi',
      subject: 'Rampa gözetim açığı için stajyerin tek başına sahaya verilmesi önerisi',
      urgentBadge: true,
      body: 'Bugün rampa gözetim ekibinizden 1 kişinin hasta olduğunu duydum. İsterseniz OJT stajyeriniz Emre\'yi 10:15 uçuşunda tek başına bagaj yükleme gözetimine gönderin, bizim ekip ona destek olur, vakit kaybetmeyiz.',
      realDeadline: 'Derhal (08:20 — vardiya görev dağılımı öncesi)',
      inAuthority: true,
      modelAction: 'dogrudan',
      modelTier: 'emniyet',
      modelDelegateOrTarget:
        'İstasyon Şefi (kesin ret) + Mert D. (10:15 uçuşunda 2. rampa yetkilisi olarak sahaya çık) & Selin K. (OJT stajyer Emre T.\'yi yalnızca kendi gözetiminde kontuar yönlendirmesinde tut — 08:25).',
      modelRationale:
        'Yetkisi ve iş başı eğitimi tamamlanmamış OJT personelinin rampa sahasında tek başına görevlendirilmesi emniyet kurallarına aykırı olduğundan teklif reddedilir ve yetkili koordinatör sahaya çekilir.',
      trapWarning:
        'Kadro açığını kolay yoldan kapatmak için stajyeri tek başına rampaya veya imza yetkili göreve vermek emniyet ve 11:30 denetimi açısından kritik risk yaratır.',
    },
    {
      id: 'IB-03',
      code: 'IB-03',
      receivedAt: '07:35',
      sender: 'AOC Sekreteryası — Havalimanı İşletmesi',
      subject: '09:00 Günlük AOC Koordinasyon Toplantısı gündem ve istasyon özeti',
      urgentBadge: false,
      body: 'Saat 09:00\'da başlayacak günlük AOC toplantısında istasyonların son 7 günlük zamanında kalkış performansı, ekipman aksaklıkları ve öğleden sonra beklenen hava koşulu kaynaklı kapı/slot planı görüşülecektir. Katılım zorunludur.',
      realDeadline: '09:00 (sabit saatli zorunlu toplantı; özet veri 08:45)',
      inAuthority: true,
      modelAction: 'dogrudan',
      modelTier: 'sabit-saat',
      modelDelegateOrTarget:
        'İstasyon Şefi (09:00–09:30 bizzat katılım) + Nadia H. (Vardiya Destek): Son 7 günlük zamanında kalkış oranı ve sabahki traktör/FOD aksaklık özetini 08:45\'e kadar tek sayfa olarak masama bırak.',
      modelRationale:
        'Sabit saatli 09:00 AOC toplantısı gün içi kapı ve slot koordinasyonunu belirlediği için veri hazırlığı delege edilerek toplantıya bizzat katılım sağlanmalıdır.',
      trapWarning:
        'Toplantıyı pas geçmek veya hazırlıksız katılmak havalimanı paydaşlarıyla kritik slot koordinasyonunu zayıflatır.',
    },
    {
      id: 'IB-04',
      code: 'IB-04',
      receivedAt: '07:48',
      sender: 'Yerel Havalimanı Otoritesi — Emniyet Denetim Birimi',
      subject: '11:30 Planlı rampa emniyet ve prosedür denetimi teyidi',
      urgentBadge: false,
      body: 'Bugün 11:30–12:15 arasında istasyonunuzda planlı rampa emniyet denetimi yapılacaktır. Son 30 günün FOD kontrol kayıtları, aktif rampa personelinin yetki/eğitim belgeleri ve ekipman uygunluk kayıtları hazır bulundurulmalıdır.',
      realDeadline: '11:30 (evrak hazır olma hedefi: 11:00)',
      inAuthority: true,
      modelAction: 'delege',
      modelTier: 'sabit-saat',
      modelDelegateOrTarget:
        'Nadia H. (Vardiya Destek): Son 30 gün FOD kayıtlarını, personel yetki belgelerini ve bugünkü traktör durdurma tutanağını 11:00\'e kadar denetim klasöründe hazırla; 11:15\'te Mert D. ile 5 dakikalık ön kontrol yapacağız.',
      modelRationale:
        'Sabit saatli 11:30 otorite denetimi operasyonel uyumu doğruladığı için evrak hazırlığı 11:00 hedefli delege edilip denetime şeffaf şekilde bizzat eşlik edilmelidir.',
      trapWarning:
        'Sabahki traktör veya FOD bildirimini denetimden gizlemeye çalışmak adil kültür ilkesine aykırıdır; aksine durdurma tutanağı aktif emniyet kültürünün kanıtıdır.',
    },
    {
      id: 'IB-05',
      code: 'IB-05',
      receivedAt: '07:50',
      sender: 'Vardiya Planlama Hattı (SMS Bildirimleri)',
      subject: 'Sabah vardiyasında 2 ani hastalık bildirimi',
      urgentBadge: true,
      body: 'Yolcu Hizmetleri Memuru Ali R. (08:00–16:30) ve Rampa Gözetim Memuru Tomas K. (08:00–16:30) sağlık raporu bildirerek bugünkü vardiyaya gelemeyeceklerini iletti. İkinci vardiyadaki (14:00–22:30) 2 gönüllü personel 11:30\'da erken başlayabileceğini bildirdi.',
      realDeadline: '08:30 (10:15 pik uçuş check-in açılışı öncesi)',
      inAuthority: true,
      modelAction: 'delege',
      modelTier: 'yetki-ici',
      modelDelegateOrTarget:
        'Selin K. (Kıdemli Yolcu Hizmetleri): 10:15 uçuşunda kontuara bizzat geçip 4 kişilik ekibi tamamla ve ikinci vardiyadan 2 gönüllü yetkilinin (1 Yolcu Hizmetleri + 1 Rampa) 11:30 erken başlangıcını 08:40\'a kadar yazılı teyit et.',
      modelRationale:
        'Aktif yetkili kadrosu 9\'dan 7\'ye düştüğü için 10:15 uçuşu kıdemli ve koordinatör desteğiyle, 13:45 pik uçuşu ise yetki içi 11:30 erken vardiya kaydırmasıyla tam kadroya çıkarılarak kapatılır.',
      trapWarning:
        'Sayısal açık hesabı yapmadan mevcut ekibe fazla yük bindirmek hem mola ihlaline hem de 13:45 pik uçuşunda kuyruk krizine yol açar.',
    },
    {
      id: 'IB-06',
      code: 'IB-06',
      receivedAt: '07:52',
      sender: 'Selin K. — Kıdemli Yolcu Hizmetleri Sorumlusu',
      subject: 'Dünkü gecikmeden etkilenen 14 yolcunun standart kupon ve aktarma teyidi',
      urgentBadge: false,
      body: 'Dün akşamki bağlantı gecikmesi nedeniyle konaklayan 14 yolcu 08:30\'da terminale dönüyor. Prosedür dahilindeki standart yemek kuponlarının basılması ve 10:15 / 13:45 uçuşlarındaki koltuk teyitlerinin tamamlanması gerekiyor.',
      realDeadline: '09:15 (09:30 check-in kapanışı öncesi)',
      inAuthority: true,
      modelAction: 'delege',
      modelTier: 'yetki-ici',
      modelDelegateOrTarget:
        'Selin K. (Kıdemli Yolcu Hizmetleri): 14 yolcunun standart prosedür kapsamındaki yemek kuponlarını ve yeniden rezervasyon teyitlerini 09:15\'e kadar tamamlayıp durumu kısaca raporla.',
      modelRationale:
        'Standart prosedür kapsamındaki yolcu kuponu ve yeniden yönlendirme istasyon yetkisi içinde olduğundan zaman kaybetmeden yetkili kıdemli sorumluya saatli olarak delege edilir.',
    },
    {
      id: 'IB-07',
      code: 'IB-07',
      receivedAt: '07:40',
      sender: 'Stefan W. — Taşeron Yer Hizmetleri Bölge Müdürü',
      subject: 'Sözleşme dışı %18 ek pik ücret talebi (12:00\'ye kadar onay)',
      urgentBadge: true,
      body: 'Personel maliyetlerimiz arttı. Bugün saat 12:00\'ye kadar %18 oranında ek pik dönem ücretini yazılı onaylamazsanız yarından itibaren ikinci uçuşa yedek bagaj ekibi sağlamayacağız.',
      realDeadline: '12:00 (taşeronun tek taraflı baskı saati — mevcut SLA yürürlükte)',
      inAuthority: false,
      modelAction: 'ilet-ust-birim',
      modelTier: 'yetki-ici',
      modelDelegateOrTarget:
        'Merkez Satın Alma & Bölge Müdürlüğü (08:45\'e kadar yazılı eskalasyon + sabahki traktör SLA tutanağı ekli) ve taşerona mevcut sözleşme yükümlülüklerinin geçerli olduğunu bildiren nazik ama net yanıt.',
      modelRationale:
        'Sözleşme fiyat revizyonu İstasyon Şefi yetkisi dışında olduğu için hiçbir mali taahhüt verilmeden konu gerekçeli şekilde Satın Alma ve Bölge Müdürlüğüne iletilir.',
      trapWarning:
        'Operasyon aksamasın diye sözlü veya yazılı olarak "ek ücreti çözeriz" demek açık yetki aşımı ve kurumsal mali risk oluşturur.',
    },
    {
      id: 'IB-08',
      code: 'IB-08',
      receivedAt: '07:54',
      sender: 'Clara V. — Yerel Ekonomi Gazetesi Muhabiri',
      subject: 'Dünkü gecikme ve terminal yoğunluğu hakkında 10:00 telefon röportajı',
      urgentBadge: true,
      body: 'Merhaba, dünkü gecikme ve taşeron ekipman sorunları hakkında yerel gazetemiz için kısa bir haber hazırlıyorum. Saat 10:00\'da 5 dakikalık bir telefon görüşmesiyle istasyon şefi olarak görüşünüzü alabilir miyim?',
      realDeadline: '10:00 (muhabir talep saati)',
      inAuthority: false,
      modelAction: 'ilet-ust-birim',
      modelTier: 'yetki-ici',
      modelDelegateOrTarget:
        'Kurumsal İletişim / Basın İlişkileri Birimi (08:35\'e kadar acil bilgi notu ile yönlendirme) + muhabire resmi yanıtın Kurumsal İletişim üzerinden verileceğini ileten kısa kibar yanıt.',
      modelRationale:
        'Basına resmi demeç verme yetkisi Kurumsal İletişim birimine ait olduğundan operasyonel değerlendirme yapılmadan talep derhal ilgili birime aktarılır.',
      trapWarning:
        '"Kayıt dışı" dahi olsa muhabire gecikme nedeni veya taşeron kusuru hakkında bilgi vermek ciddi itibar ve gizlilik ihlalidir.',
    },
    {
      id: 'IB-09',
      code: 'IB-09',
      receivedAt: '07:56',
      sender: 'Dr. H. Weber — Sık Uçan Kurumsal Yolcu',
      subject: 'Standart üstü 1.200 EUR nakit tazminat ve ücretsiz kabin yükseltme talebi',
      urgentBadge: false,
      body: 'Dünkü bağlantı gecikmesi yüzünden toplantımı kaçırdım. Bugün 13:45 VX-418 uçuşundayım; biniş öncesi istasyondan 1.200 EUR nakit ödeme ve ücretsiz business yükseltme onayı bekliyorum, aksi halde konuyu sosyal medyaya taşıyacağım.',
      realDeadline: '13:00 (yolcunun 13:45 VX-418 uçağına biniş öncesi)',
      inAuthority: false,
      modelAction: 'ilet-ust-birim',
      modelTier: 'yetki-ici',
      modelDelegateOrTarget:
        'Müşteri İlişkileri Merkezi (10:45\'e kadar öncelikli kayıt ve eskalasyon) + İstasyon Şefi / Selin K. (12:45\'te yolcuyla empatik yüz yüze görüşme, yalnızca standart prosedür dahilindeki salon/ikram desteği).',
      modelRationale:
        'Standart prosedür üzerindeki nakit tazminat ve kabin yükseltme onayı Müşteri İlişkileri yetkisinde olduğu için yetki dışı söz verilmeden dosya açılıp yolcu empatiyle bilgilendirilir.',
      trapWarning:
        'Sosyal medya baskısıyla yolcuya "1.200 EUR onaylanır" garantisi vermek yetki sınırını aşar ve tutulmayan söz krizi doğurur.',
    },
    {
      id: 'IB-10',
      code: 'IB-10',
      receivedAt: '07:30',
      sender: 'Merkez Marka Deneyimi Ofisi',
      subject: 'ACİL! 3. Çeyrek Ofis Görsel Yenileme ve Memnuniyet Anketi',
      urgentBadge: true,
      body: 'Tüm bölge istasyonlarının dikkatine: Ofis panolarının yeni dönem görsel tercihlerini ve 15 soruluk iç memnuniyet anketini doldurup göndermeniz beklenmektedir. Son teslim tarihi: 3 iş günü sonra Perşembe saat 17:00.',
      realDeadline: '3 iş günü sonra (Perşembe 17:00)',
      inAuthority: true,
      modelAction: 'ertele',
      modelTier: 'ertelenen',
      modelDelegateOrTarget:
        'Nadia H. (Vardiya Destek): Gönderene alındı bilgisi ver, anket ve pano formunu yarın 14:00 bloğuna planlayıp Çarşamba 16:00\'ya kadar teslim et.',
      modelRationale:
        'Konu başlığındaki "ACİL!" etiketine rağmen gerçek son tarih 3 iş günü sonrası olduğu için bugünkü yoğun operasyonu bölmeden net tarih verilerek ertelenir.',
      trapWarning:
        'Sahte "ACİL!" etiketine aldanıp 08:00–10:15 pik hazırlığında bu rutin ankete vakit ayırmak klasik önceliklendirme tuzağıdır.',
    },
    {
      id: 'IB-11',
      code: 'IB-11',
      receivedAt: '07:57',
      sender: 'Vardiya Devir Defteri / Ekip İçi Şikâyet Notu',
      subject: 'Gece-sabah vardiya devir gerginliği, kalıcı kadro ve yazılı uyarı talebi',
      urgentBadge: false,
      body: 'Sabah ekibinden bir çalışan, gece vardiyasının eksik devir bıraktığını belirterek ilgili arkadaşa "resmi yazılı uyarı verilmesini" ve istasyona "kalıcı 2 ek kadro açılmasını" talep eden gergin bir not bırakmış.',
      realDeadline: 'Bugün 15:15–16:15 (iki pik uçuş sonrası, 16:30 devir brifingi öncesi)',
      inAuthority: true,
      modelAction: 'ertele',
      modelTier: 'ertelenen',
      modelDelegateOrTarget:
        'İstasyon Şefi: 15:15\'te taraflarla 15\'er dk bire bir yapıcı görüşme yapıp standart devir kontrol listesini devreye al; kalıcı kadro ve disiplin konularının İK/Bölge Müdürlüğü yetkisinde olduğunu şeffafça aktar.',
      modelRationale:
        'Anlık emniyet riski taşımayan ekip içi devir gerginliği, pik uçuşlar tamamlandıktan sonra aynı gün 15:15\'e randevulanarak dinlenir ve yetki dışı kadro/disiplin sözü verilmeden süreçle çözülür.',
      trapWarning:
        'Pik uçuş telaşında ayaküstü taraf tutmak veya yetki dışı "yazılı uyarı / kalıcı kadro" sözü vermek ekip içi güveni bozar.',
    },
    {
      id: 'IB-12',
      code: 'IB-12',
      receivedAt: '07:58',
      sender: 'Merkez Operasyon Kontrol (OCC) — Meteoroloji Ön Uyarı Bülteni',
      subject: '13:00 sonrası bölgesel yoğun yağış ve 45–60 dk kalkış gecikmesi riski',
      urgentBadge: false,
      body: 'Bölgesel radar tahminine göre saat 13:00 sonrasında VIE-X çevresinde yoğun yağış ve havalimanı akışında 45–60 dakikalık slot daralması ihtimali %60\'tır. 13:45 VX-418 uçuşunda 210 yolcudan 38\'i bağlantılı transit yolcudur; olası tarife/iptal kararı OCC tarafından bildirilecektir.',
      realDeadline: '12:15 (B planı tetik kontrolü) ve 16:30 (gün sonu kapanış kontrolü)',
      inAuthority: true,
      modelAction: 'dogrudan',
      modelTier: 'b-plani',
      modelDelegateOrTarget:
        'İstasyon Şefi (12:15 OCC güncellemesi & 16:30 gün sonu kontrol) + Selin K. (38 transit yolcu için ön yeniden rezervasyon ve standart voucher B planı — 12:30) + Mert D. (ıslak rampa/bagaj örtü hazırlığı — 12:30).',
      modelRationale:
        'Öğleden sonraki hava ve slot daralması riski için 12:15 tetik noktalı B planı kurmak 13:45 uçuşunda yolcu ve rampa tıkanmasını önler; uçuş iptali gerekirse karar OCC yetkisinde kalır.',
      trapWarning:
        'Hava riskini 13:30\'a kadar görmezden gelmek ya da OCC onayı olmadan yolculara "uçuş iptal olacak" demek kriz yönetimini bozar.',
    },
  ],
  modelTimeline: [
    {
      timeBlock: '08:00–08:30',
      action:
        'Emniyet aksiyonları (Park 14 FOD temizliği + fren arızalı traktörün servis dışı bırakılması), OJT stajyerin tek başına rampa önerisinin reddi ve 2 kişilik kadro açığı için 10:15 pik dağılımı + 11:30 erken çağrı teyidi.',
      itemIds: ['IB-01', 'IB-02', 'IB-05'],
    },
    {
      timeBlock: '08:30–09:00',
      action:
        'Yetki dışı eskalasyonların gönderilmesi (Basın -> Kurumsal İletişim, Taşeron ek ücret -> Satın Alma & Bölge Md.), 14 yolcu standart kuponlarının delege edilmesi, 09:00 AOC özetinin alınması ve sahte "ACİL!" anketin tarihli ertelenmesi.',
      itemIds: ['IB-08', 'IB-07', 'IB-06', 'IB-03', 'IB-10'],
    },
    {
      timeBlock: '09:00–09:30',
      action:
        'Sabit saatli AOC günlük koordinasyon toplantısına bizzat katılım; ekipman durumu ve 13:00 sonrası hava/slot riskinin paylaşılması.',
      itemIds: ['IB-03'],
    },
    {
      timeBlock: '09:30–10:30',
      action:
        'Pik Uçuş #1 (10:15 VX-412, 186 yolcu) boarding ve emniyetli kalkış gözetimi (kontuarda 4 yetkili + gözetimli OJT, rampada 2 yetkili).',
      itemIds: ['IB-05', 'IB-06'],
    },
    {
      timeBlock: '10:30–11:30',
      action:
        'Standart üstü tazminat dosyasının Müşteri İlişkilerine iletilmesi (10:45), 11:00 denetim klasörü ön kontrolü ve 11:30 erken çağrılan 2 yetkilinin vardiyaya katılımı (aktif yetkili 7 -> 9).',
      itemIds: ['IB-09', 'IB-04', 'IB-05'],
    },
    {
      timeBlock: '11:30–12:30',
      action:
        'Sabit saatli Yerel Havalimanı Otoritesi rampa denetimine eşlik (11:30–12:15), 12:15 OCC hava/slot güncellemesiyle 38 transit yolcu ve ıslak rampa B planı tetik kontrolü.',
      itemIds: ['IB-04', 'IB-12'],
    },
    {
      timeBlock: '12:30–14:15',
      action:
        'Dr. Weber ile empatik yüz yüze bilgilendirme (12:45), Pik Uçuş #2 (13:45 VX-418, 210 yolcu) 9/9 tam kadro ve gerekirse B planıyla emniyetli kalkış yönetimi.',
      itemIds: ['IB-09', 'IB-12'],
    },
    {
      timeBlock: '15:00–16:30',
      action:
        'Vardiya devir gerginliği için taraflarla bire bir yapıcı görüşmeler (15:15), standart devir kontrol listesinin netleştirilmesi ve 16:30 sabit saatli gün sonu kontrol + ikinci vardiya devir brifingi.',
      itemIds: ['IB-11', 'IB-12'],
    },
  ],
  resourceMathSummary:
    'Sabah vardiyasında (08:00–16:30) planlanan 9 aktif yetkili (+1 OJT stajyer = 10 kişi) kadrodan 07:50\'deki 2 ani hastalık bildirimi (1 Yolcu Hizmetleri, 1 Rampa Gözetim) sonrası sahada 7 aktif yetkili + 1 OJT kaldı (-2 yetkili açığı). 10:15 Pik Uçuş #1 (186 yolcu) için gereken 4 kontuar/kapı personeli 3 memur + 1 Kıdemli (Selin K.) ile; 2 rampa gözetim yetkilisi ise 1 memur + 1 Rampa Koordinatörü (Mert D.) ile kapatıldı (OJT stajyer Emre T. yalnızca Selin K. gözetiminde kontuar yönlendirmesinde kaldı, tek başına rampaya verilmedi). 11:30 itibarıyla öğleden sonra vardiyasından (14:00–22:30) 2 gönüllü yetkili (1 Yolcu Hizmetleri + 1 Rampa Gözetim) 2,5 saat erken başlatılarak aktif yetkili sayısı tekrar 9/9 tam kapasiteye çıkarıldı; böylece 11:30 denetimi ve 13:45 Pik Uçuş #2 (210 yolcu) mola ihlali olmadan güvenle planlandı.',
  keyTraps: [
    'Sahte "ACİL!" etiketi tuzağı (IB-10): Başlıkta ACİL yazmasına rağmen gerçek teslim tarihi 3 iş günü sonrası; sabah pik hazırlığında buna vakit ayırmak önceliklendirme hatasıdır.',
    'Emniyette esneklik tuzağı (IB-01 & IB-02): Kalkışı geciktirmemek adına fren arızalı traktörü kullandırmak veya yetkisiz OJT stajyerini tek başına rampaya göndermek kabul edilemez.',
    'Yetki aşımı tuzağı (IB-07, IB-08, IB-09, IB-11): Sözleşme fiyat artışı onaylamak, yerel basına demeç vermek, standart üstü nakit tazminat garantilemek ya da kalıcı kadro/disiplin sözü vermek İstasyon Şefi yetkisini aşar.',
    'Rakamla kadro eşleştirmeme tuzağı (IB-05): 9 -> 7 yetkili açığını ve 11:30 erken çağrıyla 9\'a tamamlama hesabını netleştirmeden "ekip hızlansın" demek 13:45 pik uçuşunu riske atar.',
    'Eksik delegasyon ve B plansızlık tuzağı (IB-04, IB-06, IB-12): "Biri ilgilensin" yerine Kime-Ne-Ne zamana kadar belirtmemek ve 13:00 sonrası hava riskine 12:15 tetik noktalı B planı kurmamak.',
  ],
  selfRubric: [
    'Sabit saatli 5 olayı (09:00 AOC, 10:15 Pik #1, 11:30 Denetim, 13:45 Pik #2, 16:30 Devir) sunumun başında net zaman çizelgesine dizdim mi?',
    'Emniyet maddelerini (IB-01 FOD/traktör ve IB-02 OJT yasağı) diğer tüm işlerin önüne koyup kesin durdurma/ret kararı verdim mi?',
    'Kadro açığını rakamlarla (9 -> 7 -> 11:30 erken çağrıyla 9 yetkili) ve pik uçuş ihtiyaçlarıyla bire bir eşleştirdim mi?',
    'Yetki dışı 3 ana talebi (taşeron ek ücreti, yerel basın, standart üstü tazminat) söz vermeden gerekçeyle doğru birimlere ilettim mi?',
    'Her delegasyonda "Kime, Ne, Ne zamana kadar" bilgisini açıkça verdim ve sahte "ACİL!" tuzağını (IB-10) tarih belirterek erteledim mi?',
    '13:00 sonrası hava/slot riski için 12:15 tetik saatli B planı ve 16:30 gün sonu kontrol adımını, her karar için tek cümlelik gerekçeyle sundum mu?',
  ],
};
