// Kütüphane makaleleri — bilgi tabanı bölümlerinin meta verisi (tam metin ../dm-platform-bilgi-tabani/*.md içinde).
import type { Article } from './types';

export const articles: Article[] = [
  {
    slug: "temel-kavramlar",
    no: 1,
    title: "Temel Kavramlar ve Çerçeve",
    summary: "Değerlendirme Merkezi (Assessment Center – AC), tek bir test ya da mülakat değil; birden fazla eğitimli değerlendiricinin (assessor) adayları gerçek iş durumlarını yansıtan çoklu davranışsal simülasyonlarda gözlemleyip standart kurallarla puanladığı yapılandırılmış bir değerlendirme yöntemidir. Seçme ve terfi kararlarını destekleyen AC ile katılımcının güçlü yönlerini ve gelişim alanlarını açığa çıkarmayı amaçlayan Gelişim Merkezi (Development Center – DC) benzer araçları kullansa da amaç, psikolojik güvenlik ve veri yönetişimi açısından keskin biçimde ayrılır. Güncel meta-analizler, geçmişteki aşırı istatistiksel düzeltmeler arındırıldığında dahi değerlendirme merkezlerinin bilişsel yetenek ve kişilik testlerinin ötesinde özgün yordayıcı güç sunduğunu doğrulamaktadır. Uluslararası kılavuzlar (International Taskforce 2015, ISO 10667:2020, BPS) ve havacılık gibi yüksek güvenilirlikli sektörlerdeki düzenlemeler (ICAO CBTA, EASA 2018/1042), bu yöntemin geçerli, adil ve savunulabilir biçimde yürütülmesinin zorunlu çerçevesini çizer.",
    fileName: "01-temel-kavramlar-ve-cerceve.md",
    readingMinutes: 16,
  },
  {
    slug: "yetkinlik-kutuphanesi",
    no: 2,
    title: "Yetkinlik Kütüphanesi ve Yetkinlik–Egzersiz Matrisi",
    summary: "Sağlıklı bir Değerlendirme veya Gelişim Merkezi'nin omurgasını, iş analizine dayanan, birbirinden net ayrışmış ve gözlenebilir davranışlarla tanımlanmış yetkinlikler (competencies) oluşturur. Akademik literatür, yüzlerce dağınık yetkinlik etiketinin temelinde az sayıda evrensel davranış boyutunun yattığını göstermektedir (Arthur vd., 2003 yedi üst boyut; Bartram, 2005 Great Eight modeli). Bu kütüphane, ilk ve orta kademe yöneticiler (Takım Lideri / Müdür) düzeyine kalibre edilmiş 12 genel kurumsal çekirdek yetkinliği ve havacılık başta olmak üzere Yüksek Güvenilirlikli Örgütler (HRO) için kritik 3 özel yetkinliği (toplam 15 yetkinlik) pozitif/negatif göstergeleri, 1–5 BARS (Behaviorally Anchored Rating Scales) çıpaları ve gözlem tuzaklarıyla birlikte sunar. Bölüm sonundaki Yetkinlik–Egzersiz Matrisi, her yetkinliğin en az iki farklı egzersizde ölçülmesini güvence altına alan tasarım şablonu işlevi görür.",
    fileName: "02-yetkinlik-kutuphanesi.md",
    readingMinutes: 27,
  },
  {
    slug: "egzersiz-katalogu",
    no: 3,
    title: "Egzersiz Kataloğu",
    summary: "Bir Değerlendirme veya Gelişim Merkezi'nin ölçüm gücü, seçilen simülasyon egzersizlerinin hedef rolün kritik iş taleplerini ne kadar gerçekçi (durumsal sadakat / fidelity) ve standart biçimde tetiklediğine bağlıdır. Özellik Aktivasyon Kuramı (Trait Activation Theory) uyarınca, bir yetkinliğin gözlemlenebilmesi için egzersizin o davranışa özgü baskı, belirsizlik veya etkileşim ipuçlarını bilinçli olarak barındırması gerekir (Tett & Guterman, 2000; Rupp vd., 2015). Bu katalog; ilk ve orta kademe yöneticiler için en yüksek geçerlik ve kullanım değerine sahip 7 temel egzersiz türünü (Gelen Kutusu/E-Tray, Grup Tartışması, Rol Oyunu, Vaka Analizi, Sunum, Bilgi Toplama ve Yapılandırılmış Mülakat) hem yüz yüze hem sanal/çevrimiçi uygulamaya hazır adım adım kılavuzlar ve havacılık sektörü senaryo uyarlamalarıyla birlikte sunar.",
    fileName: "03-egzersiz-katalogu.md",
    readingMinutes: 16,
  },
  {
    slug: "ornek-dokumanlar",
    no: 4,
    title: "Örnek Çalışma Dokümanları (Doldurulabilir Şablonlar)",
    summary: "Uluslararası Değerlendirme Merkezi standartlarının gerektirdiği standartlaştırma, davranışsal kayıt, veri bütünleştirme ve yasal savunulabilirlik ilkeleri, ancak sahada doğrudan kullanılabilen yapılandırılmış dokümanlarla hayata geçer (International Taskforce, 2015; ISO 10667:2020). Bu bölümde; bir Değerlendirme veya Gelişim Merkezi'ni baştan sona yürütmek için gereken 7 temel çalışma dokümanı, kurum içi İK ekipleri ve bağımsız danışmanlar tarafından alanları doldurularak hemen uyarlanabilecek özgün şablonlar biçiminde sunulmuştur. Her doküman, yüz yüze ve sanal/çevrimiçi hibrit uygulamalara uygun olarak hazırlanmış ve başına pratik bir \"Nasıl Kullanılır?\" rehberi eklenmiştir.",
    fileName: "04-ornek-calisma-dokumanlari.md",
    readingMinutes: 18,
  },
  {
    slug: "dikkat-edilmesi-gerekenler",
    no: 5,
    title: "Dikkat Edilmesi Gerekenler",
    summary: "Bir Değerlendirme Merkezi'nin bilimsel geçerliği, yalnızca kullanılan egzersizlerin kalitesine değil; tasarım disiplinine, değerlendiricilerin bilişsel yanlılıklardan arındırılmasına ve hukuki-etik sınırların titizlikle korunmasına bağlıdır. Kötü tasarlanmış, kalibre edilmemiş veya KVKK/ayrımcılık güvenceleri eksik bir uygulama, yüksek maliyetine karşın sıradan bir mülakattan daha hatalı kararlar üretebilir ve ciddi yasal riskler doğurur. Bu bölümde; tasarım ve veri bütünleştirmedeki akademik tartışmalar (mekanik vs. klinik birleştirme), gözlemci hataları, KVKK 2024 değişiklikleri dâhil yasal-etik çerçeve, sanal DM'nin özel riskleri (puan enflasyonu ve üretken yapay zekâ kullanımı), maliyet-ölçeklenebilirlik stratejileri ve 12+12 maddelik Yap / Yapma listesi sistematik olarak sunulmaktadır.",
    fileName: "05-dikkat-edilmesi-gerekenler.md",
    readingMinutes: 10,
  },
  {
    slug: "turkiye-baglami",
    no: 6,
    title: "Türkiye Bağlamı",
    summary: "Uluslararası Değerlendirme Merkezi standartları evrensel psikometrik ilkeler sunsa da bunların Türkiye'deki kurumlara birebir tercüme edilerek aktarılması ciddi ölçüm ve kabul sorunlarına yol açar. Türkiye iş kültüründe belirgin olan yüksek güç mesafesi (power distance), grup içi kolektivizm ve babacan/paternalistik liderlik beklentileri (Kabasakal & Bodur; Aycan), özellikle grup tartışması, rol oyunu ve geri bildirim görüşmelerindeki davranışların anlamını doğrudan etkiler. Bu bölüm; Türk kurumlarındaki (holdingler, aile şirketleri, çok uluslu yapılar ve havacılık işletmeleri) saha dinamiklerini, yetkinlik tanımlarının kültürel yerelleştirme kurallarını ve Türkiye'deki doğrulanmış Türkçe kaynak/eğitim ekosistemini ele almaktadır.",
    fileName: "06-turkiye-baglami.md",
    readingMinutes: 7,
  },
  {
    slug: "ogrenme-katmani",
    no: 7,
    title: "Öğrenme ve Deneyim Katmanı (Platform Müfredatı)",
    summary: "Bilgiyi yalnızca okuma metni olarak sunmak, Değerlendirme Merkezi gibi uygulamaya dayalı bir beceriyi kazandırmak için yeterli değildir; aday değerlendiricilerin gerçek davranış kaydetme, kalibrasyon yapma ve geri bildirim verme pratiği kazanması gerekir. Bu bölüm, ilk altı bölümdeki kuramsal ve pratik bilgi tabanını 3 aşamalı bir öğrenme yolculuğuna (Yeni Başlayan, Orta, İleri) dönüştürür. Her seviye için ölçülebilir öğrenme hedefleri ve cevap anahtarlı 5 soruluk bilgi testleri (toplam 15 soru), hatalı uygulamalardan ders çıkartan 3 gerçekçi vaka senaryosu (biri havacılık/HRO özelinde), platform için 5 etkileşimli simülasyon tasarımı ve 36 terimlik TR–EN sözlük yer almaktadır.",
    fileName: "07-ogrenme-ve-deneyim-katmani.md",
    readingMinutes: 18,
  },
  {
    slug: "kaynakca",
    no: 8,
    title: "Kaynakça ve Güvenilirlik Matrisi",
    summary: "Bilimsel temelli bir öğrenme ve araştırma platformunun en büyük değeri, hangi bilginin hakemli meta-analizlere, hangisinin uluslararası standart ve mevzuata, hangisinin ise saha uygulayıcı deneyimine dayandığını şeffaf biçimde ayırt edebilmesidir. Bu bölümde, ilk yedi bölümde atıf yapılan tüm akademik yayınlar, uluslararası/ulusal standartlar ve mevzuat referansları doğrulanmış künyeleriyle derlenmiştir. Bölüm sonundaki Güvenilirlik ve Kanıt Gücü Matrisi, okuyucuya ve platform içerik ekibine iddiaların kanıt düzeyini tek bakışta denetleme imkânı sunar ve mevcut literatürdeki sınırlı/doğrulanamayan alanları açıkça işaretler.",
    fileName: "08-kaynakca-ve-guvenilirlik.md",
    readingMinutes: 9,
  },
];
