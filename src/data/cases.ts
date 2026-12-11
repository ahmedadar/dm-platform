// 3 hatalı DM vakası — Bölüm 7.2.
import type { CaseStudy } from './types';

export const cases: CaseStudy[] = [
  {
    id: "gelisim-gunu-gizli-eleme",
    title: "\"Gelişim Günü\" Etiketli Gizli Eleme ve Tanıdık Değerlendirici Krizi",
    sector: "Genel Kurumsal",
    scenario: "2.500 çalışanlı bir sanayi holdingi, 12 kıdemli mühendisten 3'ünü Üretim Müdürü olarak terfi ettirmek ister. İK ekibi \"elenecek 9 kişi kırılmasın\" diye programı \"Mühendislikten Liderliğe Gelişim Günü\" adıyla duyurur. Maliyet düşürmek için 12 yetkinlik seçilir, yalnızca tek bir 45 dakikalık vaka sunumu yapılır. Değerlendirici olarak adayların mevcut fabrika direktörleri eğitim almadan masaya oturur. Toplantıda en kıdemli direktör \"Ben Murat'ı 5 yıldır tanıyorum, çok çalışkandır, kesinlikle 5 verelim\" der; diğerleri sessizce onaylar. Sonuçlar açıklanır, elenen 9 kişiye hiçbir geri bildirim verilmez; 3 ay içinde 2 yüksek performanslı mühendis şirketten ayrılır.",
    errors: [
      {
        title: "Etik / Şeffaflık İhlali",
        detail: "Karar verici AC'ye \"Gelişim\" etiketi yapıştırılması (psikolojik güvenlik ve güven çöküşü).",
      },
      {
        title: "Taskforce 2015 İhlali",
        detail: "Tek egzersiz (çoklu simülasyon yok), 12 yetkinlik (bilişsel aşırı yük), eğitimsiz değerlendiriciler, ORCE/BARS kaydı yok.",
      },
      {
        title: "Kör Değerlendirme ve Otorite Yanlılığı",
        detail: "Mevcut yöneticilerin kendi çalışanını değerlendirmesi (halo/tanışıklık yanlılığı) ve kıdemlinin ilk konuşmasıyla groupthink.",
      },
      {
        title: "Aday Deneyimi İhlali",
        detail: "Elenen iç çalışanlara davranışsal geri bildirim ve gelişim yolu sunulmaması.",
      },
    ],
    fixes: [
      "Süreci açıkça \"Yönetici Aday Havuzu Değerlendirme Merkezi (AC)\" olarak konumlandırın; karar kuralını ve tüm katılımcılara verilecek bireysel gelişim geri bildirimini en baştan duyurun.",
      "İş analiziyle 6 çekirdek yetkinlik seçin ve en az 3–4 simülasyon (E-Tray + Rol Oyunu + Grup Tartışması + Vaka/Sunum) kurgulayın.",
      "Değerlendiricileri farklı fabrika/birim yöneticilerinden veya dış danışmanlardan seçip 1 günlük FOR + ORCE eğitimi verin; kör değerlendirme ve rotasyon uygulayın.",
      "Wash-up'ta önce bağımsız puanları kilitleyip en kıdemsiz değerlendiriciden başlayarak kanıt okuyun; elenen 9 çalışana 45 dakikalık SBI geri bildirimi + 6 aylık IDP sunun.",
    ],
  },
  {
    id: "hibrit-format-kvkk-genai",
    title: "Hibrit/Sanal Format Eşitsizliği, KVKK Md. 9 İhlali ve GenAI Şüphesi",
    sector: "Teknoloji / Hizmet",
    scenario: "Bir finansal teknoloji şirketi, Bölge Satış Müdürlüğü için 4 finalisti DM'ye alır. İstanbul'daki 2 aday ofiste yüz yüze, Ankara ve İzmir'deki 2 aday ise ABD merkezli bir bulut yazılımı üzerinden evden çevrimiçi katılır. Adaylara yalnızca 2021'den kalma genel bir \"açık rıza\" kutucuğu imzalatılır (Standart Sözleşme bildirimi yapılmamıştır). Sanal katılan adaylardan biri, 90 dakikalık yazılı vaka analizinde alışılmadık derecede kusursuz, akademik yapıda bir rapor teslim eder; ancak sunum sonrası canlı soru-cevap yapılmadığı için raporuna 5 üzerinden 5 verilir. Yüz yüze katılan adaylar ise stres altında daha düşük puan alır; kazanan sanal aday işe başladıktan 2 ay sonra temel analiz toplantılarında bocalar.",
    errors: [
      {
        title: "Standartlaştırma İhlali (Format Eşitsizliği)",
        detail: "Aynı pozisyon için yüz yüze ve sanal formatın karıştırılması; literatürdeki sanal puan enflasyonu/hoşgörü eğilimi riskinin (Avni & Luria, 2025) kontrol edilmemesi.",
      },
      {
        title: "KVKK Md. 9 (2024) Uyum İhlali",
        detail: "1 Eylül 2024 sonrasında yurt dışı bulut platformuna eski genel açık rızayla düzenli aday verisi aktarımı yapılması.",
      },
      {
        title: "GenAI Doğrulama Boşluğu",
        detail: "Gözetimsiz yazılı vaka çıktısının canlı Q&A veya etkileşimli egzersizle doğrulanmaması.",
      },
    ],
    fixes: [
      "Aynı pozisyonun tüm finalistlerini tek standart formatta (tümü sanal veya tümü yüz yüze) değerlendirin.",
      "Yazılı vaka analizini mutlaka 15 dakikalık yapılandırılmış, derinleştirici canlı Q&A ve dinamik Rol Oyunu ile eşleştirin; adayın kendi varsayımlarını ve hesaplamalarını anlık savunmasını şart koşun.",
      "Yurt dışı yazılım kullanılacaksa hukuk birimiyle KVKK Md. 9 Standart Sözleşme imzalayıp kuruma bildirin veya yerel/uygun güvenceli bir dijital E-Tray altyapısına geçin.",
    ],
  },
  {
    id: "havacilik-karizma-halosu",
    title: "Havacılık İstasyon Müdürü AC'sinde \"Ticari Karizma Halosu\" ve Emniyet Körlüğü",
    sector: "Havacılık / HRO",
    scenario: "Bir havayolu yer hizmetleri işletmesi, yoğun bir havalimanı istasyonu için İstasyon Müdürü seçmek üzere 1 günlük AC düzenler. Adaylardan Kemal, grup tartışmasında ve sunumda son derece özgüvenli, esprili ve hızlı konuşur; tüm değerlendiricilerde güçlü bir \"lider izlenimi\" bırakır. Ancak E-Tray egzersizinde, yorgunluk limitine yaklaşmış rampa ekibinin araç kontrol listesini atlayarak uçağı zamanında (OTP) çıkarmasına \"Bu seferlik zaman kaybetmeyelim, sonra bakarız\" notuyla onay vermiştir. Rol oyununda ise prosedür ihlalini raporlayan vardiya şefine \"Böyle küçük şeyleri resmi sisteme yazıp başımızı ağrıtma, aramızda halledelim\" demiştir. Wash-up toplantısında değerlendiriciler Kemal'in genel ortalamasını 4.1 hesaplayıp \"Sonuç odaklı ve karizmatik, emniyeti de eğitimle düzeltiriz\" diyerek birinci seçerler.",
    errors: [
      {
        title: "Halo Etkisi",
        detail: "Sözlü akıcılık ve karizmanın, emniyet ve prosedür ihlallerini gölgelemesi.",
      },
      {
        title: "Telafi Edici (Compensatory) Puanlama Tuzağı",
        detail: "HRO/havacılık rollerinde Emniyet Kültürü ve Adil Kültür yetkinliği, yüksek sunum/ikna puanıyla telafi edilemez (non-compensatory / veto eşiği gerektirir!).",
      },
      {
        title: "Adil Kültür (Just Culture) Kırmızı Bayrağının Göz Ardı Edilmesi",
        detail: "Raporlamayı bastıran (\"sisteme yazma\") bir yönetici, SMS (Emniyet Yönetim Sistemi) için ağır kurumsal risktir.",
      },
    ],
    fixes: [
      "Havacılık yöneticiliği DM'lerinde Emniyet Kültürü & Prosedürel Disiplin yetkinliği için mutlak alt eşik (non-compensatory cut-off, ör. < 3.0 otomatik elenme/veto) kuralını tasarım dokümanına önceden yazın.",
      "BARS 1 ve 2 çıpalarında \"ticari/zaman baskısıyla emniyet kontrolü esnetme\" ve \"olay raporlamasını engelleme\" davranışlarını açıkça kırmızı bayrak olarak tanımlayın.",
      "Değerlendirici paneline mutlaka bir Emniyet / Operasyon Kalitesi temsilcisi ile FOR kalibrasyonu yapın; karizmatik üslup ile karar kalitesini ORCE'de kesin olarak ayırın.",
    ],
  },
];
