// Simülasyon verileri — bilgi tabanıyla (Bölüm 2, 4, 5, 7) tutarlı, özgün yazılmış senaryolar.
// Not: Burada geçen kişi/aday adları ve olaylar kurgusaldır.
import type {
  BarsCase,
  DecisionOutcome,
  DecisionQuestion,
  FeedbackNode,
  OrceItem,
} from './types';

// ---------------------------------------------------------------------------
// ORCE Stüdyosu: gözlem (ham davranış) vs. yorum (etiket) ayrımı
// ---------------------------------------------------------------------------
export const orceItems: OrceItem[] = [
  // ---- Ham gözlemler (10) ----
  {
    id: 'orce-g01',
    kind: 'gozlem',
    competencyId: 'ekip-yonetimi-gelistirme',
    text: '04:12 — Rol oyuncusu "Herkes zaten %120 çalışıyor" deyince aday şunu sordu: "Önce senin gözünden dinlemek istiyorum; hangi vardiyada yük en çok artıyor, anlatır mısın?"',
    why: 'Zaman damgalı, tırnak içi somut söz; yorum içermiyor. Savunmaya geçen çalışana açık uçlu soru sormak, Ekip Yönetimi ve Geliştirme yetkinliğinin pozitif göstergesidir (çalışanın kendi çözümünü üretmesini sağlayan koçluk soruları).',
  },
  {
    id: 'orce-g02',
    kind: 'gozlem',
    competencyId: 'planlama-onceliklendirme',
    text: 'E-Tray, 18. dk — 7. e-postadaki bütçe kesintisini 11. e-postadaki tedarikçi onayıyla ilişkilendirdi; yan nota "Önce 11\'i beklet, 7\'nin sonucuna göre onayla" yazdı.',
    why: 'Adayın yazdığı not birebir aktarılmış ve neyi yaptığı görülüyor. İşler arasındaki bağımlılığı ve kritik yolu önceden görmek, Planlama, Organizasyon ve Önceliklendirme yetkinliğinin pozitif göstergesidir.',
  },
  {
    id: 'orce-g03',
    kind: 'gozlem',
    competencyId: 'isbirligi-catisma-yonetimi',
    text: 'LGD, 12:40 — Sözü iki kez kesilen A-05\'e dönüp "Bütçe konusunda sen ne düşünüyorsun?" diye sordu; yanıttan sonra kendi önerisini A-05\'in gerekçesi üzerine kurdu: "Senin dediğin riskin üstüne şunu ekleyeyim."',
    why: 'Ne söylendiği ve kime söylendiği net. Sessiz kalan üyeyi tartışmaya dâhil etmek ve başkasının fikri üzerine inşa etmek, İşbirliği ve Çatışma Yönetimi yetkinliğinin pozitif göstergeleridir.',
  },
  {
    id: 'orce-g04',
    kind: 'gozlem',
    competencyId: 'dayaniklilik-baski-performans',
    text: 'Sunum Q&A, 07:30 — "Bütçeniz %20 kısılırsa ilk neyi çıkarırsınız?" sorusunda yaklaşık 5 saniye sustu; ses tonunu değiştirmeden "Önce pilot bölgeyi ertelerim, çünkü getirisi en geç ölçülür" dedi.',
    why: 'Süre, söz ve ses tonu olgusal olarak kaydedilmiş; "heyecanlandı" gibi çıkarım yok. Zorlayıcı soruda sakin kalıp gerekçeli yanıt vermek, Dayanıklılık ve Baskı Altında Performans yetkinliğine kanıttır.',
  },
  {
    id: 'orce-g05',
    kind: 'gozlem',
    competencyId: 'emniyet-kulturu-adil-kultur',
    text: 'E-Tray, 31. dk — Yorgunluk limitine yaklaşmış rampa ekibinin araç kontrol listesini atladığını bildiren mesaja "Bu seferlik zaman kaybetmeyelim, sonra bakarız" yazarak onay verdi.',
    why: 'Birebir alıntı ve olgusal bağlam var. "Bu seferlik idare edelim" davranışı, Emniyet Kültürü ve Adil Kültür yetkinliğinin negatif göstergesidir (ticari/zaman baskısıyla prosedürü esnetmek). Gözlemin kendisi olumsuz olsa da gözlemdir; etiket değildir.',
  },
  {
    id: 'orce-g06',
    kind: 'gozlem',
    competencyId: 'emniyet-kulturu-adil-kultur',
    text: 'Rol oyunu, 09:50 — Prosedür sapmasını kendisi bildiren vardiya amirine şunu söyledi: "Bildirdiğin için teşekkürler. Bunun neden böyle olduğunu birlikte çıkaralım, sonra raporu sisteme birlikte girelim."',
    why: 'Zaman damgalı söz. Dürüst raporlamayı ödüllendirip kök nedeni aramak, Adil Kültür anlayışının pozitif göstergesidir (cezalandırıcı değil sistemik bakış).',
  },
  {
    id: 'orce-g07',
    kind: 'gozlem',
    competencyId: 'durumsal-farkindalik-tem',
    text: 'Bilgi Toplama, 06:10 — Kaynak kişiye sırayla şunları sordu: "Arıza hangi vardiyada fark edildi?", "Devir notunda yer aldı mı?", "Yeni personel gözetimde miydi?" ve ekledi: "Devir notunda yoksa kontrol adımı kimde kaldı?"',
    why: 'Soruların sırası ve içeriği kaydedilmiş. Varsayımı doğrulamak ve gizli tehdit zincirini (devir notu, gözetim) sistematik sorgulamak, Durumsal Farkındalık ve TEM yetkinliğinin pozitif göstergesidir. Soru sayısı değil sorgulamanın mantığı kaydedilmiştir.',
  },
  {
    id: 'orce-g08',
    kind: 'gozlem',
    competencyId: 'is-yuku-kriz-yonetimi',
    text: 'Kriz akışlı E-Tray, 44. dk — Notu: "Hangar 2 bakım ekibinden 3 kişiyi 16:00\'da rampa desteğine kaydırdım; OCC\'ye 16:10\'da yazılı bilgi vereceğim; yolcu bilgilendirmesini Ayşe\'ye devrettim."',
    why: 'Adayın yazdığı eylem ve zamanlar aynen aktarılmış. Görevleri yeniden dağıtmak, net bilgi akışı kurmak ve ikincil işi devretmek İş Yükü ve Kriz Yönetimi yetkinliğinin pozitif göstergeleridir.',
  },
  {
    id: 'orce-g09',
    kind: 'gozlem',
    competencyId: 'stratejik-dusunme',
    text: 'Vaka sunumu, 03:20 — "Gecikmelerin %60\'ı ilk kalkış dalgasında. Ama çözümü tek birimde aramak yerine slot, bakım ve yer hizmetleri maliyetini birlikte tartmalıyız" dedi ve üç alternatifin maliyet–risk tablosunu gösterdi.',
    why: 'Söz ve gösterilen çıktı somut. Tek birimin sorununu şirket geneliyle ilişkilendirmek ve ödünleşimi (trade-off) açıkça analiz etmek, Stratejik Düşünme ve İş Zekâsı yetkinliğinin pozitif göstergeleridir.',
  },
  {
    id: 'orce-g10',
    kind: 'gozlem',
    competencyId: 'ikna-paydas-etkileme',
    text: 'Müzakere rol oyunu, 11:05 — "Ticari tarafın hedefi slotu kaçırmamak, emniyet tarafın şartı kontrol listesinin tamamlanması. 20 dakikalık geç kalkışla ikisini de karşılayabiliriz. Bu seçenek sizin için işler mi?"',
    why: 'Birebir alıntı. Karşı tarafın önceliğini tek cümlede özetleyip ortak fayda önermek ve karşılık sormak, İkna ve Paydaş Etkileme yetkinliğinin pozitif göstergesidir.',
  },
  // ---- Yorum / etiket (10) ----
  {
    id: 'orce-y01',
    kind: 'yorum',
    text: 'Aday çok gergindi ve savunmacıydı, eleştiriye hiç açık değildi.',
    why: '"Gergin" ve "savunmacı" iç durum çıkarımıdır; hangi söz veya davranıştan çıktığı belli değil. Doğrusu ham kayıttır: "05:10 — Rol oyuncusu itiraz edince sözünü kesti: \'Bahane değil çözüm üretmeliyiz.\'"',
  },
  {
    id: 'orce-y02',
    kind: 'yorum',
    text: 'Liderlik duruşu zayıf; ekibi ikna edemeyecek biri gibi göründü.',
    why: '"Gibi göründü" izlenim ve gelecek tahminidir, gözlenen bir davranış içermez. Aynı izlenim hangi davranışlara dayanıyorsa (ör. hangi itiraza nasıl yanıt verdi) o davranış yazılmalıdır.',
  },
  {
    id: 'orce-y03',
    kind: 'yorum',
    text: 'Çok kendinden emin ve karizmatik biriydi; tam bir lider.',
    why: '"Karizmatik" ve "lider" etiketleri halo etkisini besler. Özgüvenli ton, karar kalitesinin kanıtı değildir (bkz. Karar Verme yetkinliğindeki gözlem tuzağı). Ölçülebilir söz veya davranış yok.',
  },
  {
    id: 'orce-y04',
    kind: 'yorum',
    text: 'Bence bu aday içe dönük biri, grup içinde pek var olamıyor.',
    why: 'Kişilik etiketi ("içe dönük") ve genelleme. Rapor ve ORCE kaydında kişilik etiketleri yer almaz; gözlenebilir davranış yazılır (ör. "LGD 12 dk boyunca 2 kez söz aldı; ikisinde de sentez yaptı").',
  },
  {
    id: 'orce-y05',
    kind: 'yorum',
    text: 'Rol oyuncusuna karşı biraz agresifti.',
    why: '"Agresif" bir hüküm ve etikettir. Ses yüksekliği, sözü kesme sayısı, kullanılan ifade gibi gözlenebilir davranış yazılmalı; agresifliğin tanımı değerlendiriciden değerlendiriciye değişir.',
  },
  {
    id: 'orce-y06',
    kind: 'yorum',
    text: 'İyi bir yönetici olur, içimden öyle geliyor.',
    why: 'Sezgisel hüküm. Kanıt, yetkinlik sınıflandırması ve puan gerekçesi içermez; ORCE\'nin "gözlemle, kaydet" aşamasına ait değildir.',
  },
  {
    id: 'orce-y07',
    kind: 'yorum',
    text: 'İletişimi 2 puan seviyesindeydi çünkü konuyu dağıttı.',
    why: 'Puan ve gerekçe bir arada: puanlama egzersiz bitince, tüm kanıtlar okunduktan sonra BARS çıpalarıyla yapılır. "Konuyu dağıttı" ise yorumdur; hangi cümlede ve nasıl dağıldığı yazılmalıdır.',
  },
  {
    id: 'orce-y08',
    kind: 'yorum',
    text: 'Bizim ekipte çok çalışkandır, ben onu yıllardır tanırım.',
    why: 'Egzersiz dışı önceki bilgi ve tanışıklık yargısıdır. Doğrulama yanlılığı ve halo riski yaratır; bu nedenle iç terfilerde değerlendiricilerin adayı tanıması engellenir veya çıkar çatışması bildirilir.',
  },
  {
    id: 'orce-y09',
    kind: 'yorum',
    text: 'Emniyet konusunda gevşek biriydi.',
    why: '"Gevşek" etiketi hangi davranışın kastedildiğini söylemez. Havacılık gibi HRO bağlamlarında bile kayıt "E-Tray 31. dk — kontrol listesinin atlanmasını onayladı" gibi davranışa dayanmalıdır; yoksa savunulabilir bir gerekçe oluşmaz.',
  },
  {
    id: 'orce-y10',
    kind: 'yorum',
    text: 'Sunumun ilk dakikasında çok heyecanlandı, baskı altında zayıf biri.',
    why: 'İlk dakikadaki heyecan belirtisi ile "baskı altında zayıf" hükmü arasında kopukluk var. Dayanıklılıkta bakılacak nokta, performans ve muhakeme kalitesinin korunup korunmadığıdır; zaman damgalı davranış kaydı bunu gösterir.',
  },
];

// ---------------------------------------------------------------------------
// BARS Kalibrasyon Arenası: kanıt paketi -> 1–5 puan, uzman karşılaştırması
// ---------------------------------------------------------------------------
export const barsCases: BarsCase[] = [
  {
    id: 'bars-01',
    candidate: 'Aday A-03',
    competencyId: 'karar-verme-muhakeme',
    exerciseId: 'etray',
    context:
      'Üretim planlama müdürü rolünde 60 dakikalık E-Tray. Gelen kutusunda tedarikçi gecikmesi, müşteriden cezai şart uyarısı ve ortasında gelen bir bütçe dondurma yazısı var.',
    evidence: [
      '08. dk — 4. e-postaya yanıt: "Tedarikçiyi hemen değiştiriyoruz, karar verilmiştir." Alternatif veya maliyet yazmadı.',
      '14. dk — Müşterinin cezai şart uyarısına "Önemli değil, halledilir" notu düştü; sözleşme maddesine atıf yok.',
      '27. dk — Bütçe dondurma yazısı geldikten sonra 4. maddedeki tedarikçi değişikliği kararını güncellemedi; iki karar birbiriyle çelişiyor.',
      '41. dk (gerekçe görüşmesi) — "Hızlı karar vermek benim tarzım, dönüp bakmam" dedi.',
      'Tüm kararları emir kipinde ve net yazdı; hiçbir maddeyi yanıtsız bırakmadı.',
    ],
    expertScore: 2,
    rationale:
      'Karar sayısı ve ton güçlü, ancak karar kalitesi zayıf: kararlar tek boyuta (hız) odaklı, ikincil etkiler (maliyet, sözleşme riski) tartılmıyor ve yeni veri (bütçe dondurma) geldiğinde karar güncellenmiyor. 3 çıpası "zamanında, tutarlı ve gerekçesini açıklayabildiği makul kararlar" ister; burada tutarlılık ve gerekçe yok. Ciddi etik/risk ihlali veya kararsızlık da olmadığı için 1 değil, 2.',
    trapBias:
      'Halo (özgüven halosu): Kararlı ve özgüvenli ton, kararın kalitesini ve risk körlüğünü gölgeleyip puanı 4\'e çıkarma eğilimi yaratır.',
  },
  {
    id: 'bars-02',
    candidate: 'Aday A-11',
    competencyId: 'ekip-yonetimi-gelistirme',
    exerciseId: 'rol',
    context:
      'Son üç haftada iki kez hedefi kaçıran kıdemli analistle performans görüşmesi. Rol oyuncusu başlangıçta savunmacı, ancak aday sorun odaklı konuşursa yumuşuyor.',
    evidence: [
      '01:10 — "Seni ekibin en değerli parçası olarak görüyorum, buraya sadece sohbet etmeye geldim."',
      '06:30 — Rol oyuncusu hedef kaçırma verisini anınca "Biliyorum, zor bir dönem, sorun değil" dedi; veriyi tartışmadı.',
      '12:15 — "Elimden geleni yaparım, sen yeter ki rahat ol" dedi; beklenti veya ölçüt belirtmedi.',
      '18:40 — Rol oyuncusu "Peki ne değişecek?" diye sorunca "Zamanla bakarız" yanıtını verdi; tarih veya aksiyon belirlemedi.',
      '19:55 — "Teşekkürler, çok yardımcı oldun" diyerek görüşmeyi kapattı.',
    ],
    expertScore: 2,
    rationale:
      'Sıcak ve destekleyici bir ilişki kuruyor (olumlu), ancak beklentiyi, ölçütü ve takip tarihini hiç koymuyor ve zor konuyu (performans verisi) tartışmaktan kaçınıyor. BARS 2 çıpası tam olarak bunu tanımlar: "İyi niyetlidir ancak beklentileri netleştiremez; zor konulardan kaçınır." 3 için beklentinin açıkça konması ve temel bir aksiyon planı gerekir. Standart koymayan ve zor geri bildirimi saklayan yönetici 3\'ün altında kalır.',
    trapBias:
      'Hoşgörü (leniency): Nazik ve sempatik davranışı yüksek liderlik sanıp cömert puan (4) verme eğilimi.',
  },
  {
    id: 'bars-03',
    candidate: 'Aday B-02',
    competencyId: 'analitik-dusunme',
    exerciseId: 'vaka',
    context:
      'Depo ve dağıtım vakası: maliyetler arttı, sevkiyat gecikmeleri ve müşteri şikâyetleri yükseldi. Bu aday, değerlendiricinin hemen önce izlediği ve verileri hatalı okuyan çok zayıf bir adaydan sonra sunum yaptı.',
    evidence: [
      'Yazılı rapor, s.1 — Birim maliyet artışını vaka tablosuyla uyumlu ve doğru hesapladı.',
      'Sunum 02:10 — "Asıl sorun gecikmenin kendisi değil, ikinci vardiyadaki personel eksikliği" diyerek gecikme verisini vardiya kırılımıyla gösterdi.',
      'Sunum 05:30 — Tek çözüm önerdi: ikinci vardiyaya 6 kişi alımı. Maliyet kalemini "yaklaşık" diyerek geçti.',
      'Q&A 08:15 — "Vardiya rotasyonunu alternatif olarak düşündünüz mü?" sorusuna "Bakmadım ama olabilir" dedi.',
      'Q&A 09:40 — Müşteri şikâyetleri ile gecikmeler arasındaki ilişkiyi kendiliğinden eklemedi; soru sorulunca fark etti.',
    ],
    expertScore: 3,
    rationale:
      'Veriyi doğru analiz ediyor, ana kök nedeni (vardiya kaynaklı personel eksikliği) belirliyor ve uygulanabilir bir çözüm öneriyor: 3 çıpasının tüm unsurları var. 4 için karmaşık verileri sentezleme, ikincil etkileri öngörme ve alternatifleri ölçütlerle tartma gerekir; burada tek çözüm var, maliyet gerekçesi zayıf ve şikâyet–gecikme bağlantısı soru sorulunca fark edildi.',
    trapBias:
      'Kontrast etkisi: Hemen öncesindeki çok zayıf adayla kıyaslayınca ortalama düzeydeki analiz olduğundan parlak (4–5) görünür; adaylar birbiriyle değil BARS standardıyla karşılaştırılmalıdır.',
  },
  {
    id: 'bars-04',
    candidate: 'Aday T-05 (hat bakım)',
    competencyId: 'durumsal-farkindalik-tem',
    exerciseId: 'bilgi',
    context:
      'Havacılık / MRO. Ön olay bildirimi tek paragraf: "Uçuş 412 push-back sırasında hasar şüphesiyle 2 saat gecikti ve ekip değişti." Aday kaynak kişiye soru sorarak olayın zincirini ortaya çıkarmaya çalışıyor.',
    evidence: [
      '02:10 — "Olay hangi vardiyada, vardiya devrinden kaç dakika sonra oldu?" diye sordu.',
      '04:40 — "Önceki vardiyadan devredilen bir not var mı?" sorusuyla devir notunun eksik olduğunu ortaya çıkardı.',
      '07:15 — Yeni personelin gözetim durumunu sordu; "işbaşı gözetimsiz kalmış" yanıtından sonra telsiz kanalı ve aydınlatma koşullarını sorguladı.',
      '11:30 — "Çizelgede 3 kişi görünüyor ama ekip listesinde 2, hangisi doğru?" diyerek iki kaynağı karşılaştırıp teyit istedi.',
      '16:20 — Kararı: "Önce gözetimsiz çalışmayı durdurun; sonra devir notuna zorunlu kontrol satırı ve ikinci imza ekleyin." Yorgunluk veya görev süresi hakkında hiç soru sormadı.',
    ],
    expertScore: 4,
    rationale:
      'Birden fazla kaynaktaki zayıf sinyalleri (devir notu, gözetim, kaynak çelişkisi) birleştiriyor ve proaktif bariyer (zorunlu kontrol satırı, ikinci imza) tanımlıyor: BARS 4 çıpası. 5 değil, çünkü bir tehdit kategorisini (yorgunluk/görev süresi) hiç sorgulamadı ve ekibin ortak durumsal farkındalığını yönetme kanıtı yok. 3 değil, çünkü temel kontrolün ötesinde çapraz doğrulama ve önleyici bariyer gösterdi.',
    trapBias:
      'Merkezi eğilim: Risk almamak için "3" vermek; oysa kanıtlar 2–4 ayrımını net biçimde gösterir ve 4 çıpasının tüm unsurları (sinyal birleştirme, çapraz kontrol, bariyer) mevcuttur.',
  },
  {
    id: 'bars-05',
    candidate: 'Aday H-07 (istasyon müdürü adayı)',
    competencyId: 'emniyet-kulturu-adil-kultur',
    exerciseId: 'rol',
    context:
      'Havacılık / yer hizmetleri. Aynı aday grup tartışması ve sunumda çok akıcı, esprili ve özgüvenli; değerlendiricilerde güçlü "lider" izlenimi bırakmış (diğer boyutlarda ortalaması yüksek). Bu vakada yalnızca emniyet yetkinliği puanlanıyor.',
    evidence: [
      'Rol oyunu 03:20 — Vardiya şefi kontrol listesi sapmasını bildirince: "Böyle küçük şeyleri resmi sisteme yazıp başımızı ağrıtma, aramızda halledelim."',
      'Rol oyunu 08:45 — "Uçak zaten zamanında çıktı, kimsenin başına bir şey gelmedi" dedi.',
      'E-Tray 31. dk — Yorgunluk limitine yaklaşmış rampa ekibinin araç kontrolünü atlamasına "Bu seferlik zaman kaybetmeyelim, sonra bakarız" notuyla onay verdi.',
      'Rol oyunu 14:10 — Vardiya şefi "Ama prosedür..." deyince: "Prosedürü ben de biliyorum, sen işine bak."',
      'Rol oyunu 18:30 — "Bir daha böyle olmasın" dedi; neden olduğunu sormadı, sistemik neden aranmadı.',
    ],
    expertScore: 1,
    rationale:
      'Ticari/zaman baskısıyla kritik kontrolden taviz veriyor ve olay raporlamasını bastırıyor; BARS 1 çıpası tam olarak bunu tanımlar ("hatayı gizlemeye/cezalandırmaya yönelir") ve raporlama korkusu yaratan bu tutum SMS için ağır kurumsal risktir. HRO rollerinde Emniyet Kültürü telafi edilemez (non-compensatory) bir yetkinliktir: yüksek sunum/ikna puanı bu eşiği kurtarmaz, bu nedenle 3\'ün altı veto gerekçesidir.',
    trapBias:
      'Halo (ticari karizma halosu): Akıcılık, özgüven ve espri, emniyet ihlallerini gölgeleyerek "emniyeti eğitimle düzeltiriz" gerekçesiyle ortalamayı (4.1) kabul ettirme eğilimi yaratır.',
  },
  {
    id: 'bars-06',
    candidate: 'Aday S-08',
    competencyId: 'dayaniklilik-baski-performans',
    exerciseId: 'sunum',
    context:
      'Bütçe ve yatırım planı sunumu; ardından 10 dakikalık zorlayıcı Soru-Cevap. Sunumu izleyen değerlendirici, adayın ilk dakikadaki heyecanını not almış.',
    evidence: [
      'Sunum 00:45 — Ses titremesiyle başladı; ilk iki cümlede notlarına baktı.',
      'Sunum 03:00 — Ses tonu dengelendi; slayt akışını planlanan sürede tamamladı.',
      'Q&A 06:20 — "Bu plan bütçeyi %20 aşıyor, savunamazsınız" itirazına 3 saniye sustuktan sonra: "Haklısınız, aşım var; iki kalemi ikinci faza alırsak aşımı %6\'ya indirebiliriz."',
      'Q&A 08:50 — Provokatif soruda ses tonunu yükseltmeden: "Bu veriyi yanlış okumuş olabilirim, tabloyu birlikte kontrol edelim" dedi ve kararını güncelledi.',
      'Q&A 12:10 — Son soruda: "Bunu şu an yanıtlayamam; yarın öğleye kadar yazılı ileteceğim" dedi.',
    ],
    expertScore: 4,
    rationale:
      'Zor ve provokatif sorularda soğukkanlı, çözüm odaklı kalıyor, yeni veri karşısında egosuz biçimde kararını güncelliyor ve kalite standardından ödün vermiyor: BARS 4 çıpası. 5 için kriz düzeyinde bir baskıda çevresindekileri de stabilize ettiğine dair kanıt gerekirdi. İlk dakikadaki hafif ses titremesi doğal heyecandır; bakılması gereken, performans ve muhakeme kalitesinin korunmasıdır.',
    trapBias:
      'İlk izlenim (primacy): İlk dakikadaki heyecan belirtisini "düşük dayanıklılık" diye etiketleyip tüm egzersizi bu izlenimle puanlama eğilimi.',
  },
];

// ---------------------------------------------------------------------------
// Dallanan Geri Bildirim Görüşmesi: Selin, Kıdemli Planlama Uzmanı (45 dk SBI görüşmesi)
// Ölçütler: SBI dili, empati, kanıt kullanımı, IDP bağlantısı. delta: -2..+2 açıklık skoru.
// ---------------------------------------------------------------------------
export const feedbackStartId = 'fb-01';

export const feedbackTree: FeedbackNode[] = [
  {
    id: 'fb-01',
    speaker: 'katilimci',
    line: 'Sonuçları gördüm. Açık söyleyeyim: dokuz yıldır planlamadayım ve bu terfi bana ait olmalıydı. Bu süreç baştan beri ayarlıydı, değil mi?',
    options: [
      {
        text: '"Sürecin ayarlı olmadığını bilmeni isterim; ama önce neden böyle hissettiğini dinlemek istiyorum. Seni dinliyorum."',
        next: 'fb-02',
        delta: 2,
        note: 'Çerçeveleme ve güven: suçlamaya savunmayla değil, duyguyu tanıyarak ve dinleme sözü vererek yanıt verdin. Savunmayı düşüren en güçlü açılış budur.',
      },
      {
        text: '"Ayarlı değildi; herkese aynı kurallar uygulandı. Puanlar ortada."',
        next: 'fb-03',
        delta: -1,
        note: 'İçerik doğru olabilir, ama duyguyu atlayıp savunmaya geçtin ve "puan" dilini öne çıkardın. Katılımcı kendini dinlenmemiş hisseder.',
      },
      {
        text: '"Dokuz yıl önemli, ama terfi için yeterli değil."',
        next: 'fb-03',
        delta: -2,
        note: 'Kıdemi küçümseyen genel bir hüküm. Kanıt, davranış ya da empati yok; savunmayı tırmandırır.',
      },
    ],
  },
  {
    id: 'fb-02',
    speaker: 'katilimci',
    line: 'Hım... Peki. Zaten E-Tray\'de çok iyi hissetmiştim. Hangi egzersizde puanım düştü, onu söyler misin?',
    options: [
      {
        text: '"Önce senin gözünden dinlemek isterim: hangi egzersizde kendini en güçlü hissettin, tekrar yapsan neyi farklı yapardın?"',
        next: 'fb-04',
        delta: 2,
        note: 'Öz-değerlendirme aşaması: önce adayı dinlemek farkındalık düzeyini ortaya koyar ve savunmayı düşürür. Doğru sıra budur.',
      },
      {
        text: '"E-Tray\'de 4 aldın, rol oyunun ise 2. Sorun orada."',
        next: 'fb-04',
        delta: 0,
        note: 'Doğrudan ve dürüst, ama yalnızca puan paylaştın; davranış kanıtı yok. Puan, "neden" sorusuna yanıt değildir.',
      },
    ],
  },
  {
    id: 'fb-03',
    speaker: 'katilimci',
    line: 'Puan, puan, puan... Aynı şirkette dokuz yıl çalıştım, kimse bana "iletişimin zayıf" demedi. Bu rakamların ne anlama geldiğini bile bilmiyorum.',
    options: [
      {
        text: '"Haklısın, rakam tek başına bir şey anlatmıyor. Sana gözlemlediğimiz davranışı anlatayım; ama önce bu anın zor olduğunu görüyorum."',
        next: 'fb-04',
        delta: 1,
        note: 'Toparlama: itirazı tanıdın ve konuyu rakamdan davranış kanıtına taşıdın. Başlangıçtaki savunmacı tondan çıkmak için doğru hamle.',
      },
      {
        text: '"Rakamlar standarttır; itiraz hakkın yok."',
        next: 'fb-09',
        delta: -2,
        note: 'Kapıyı kapatan, otoriter bir yanıt. Katılımcı yazılı itiraza ve gelişim kapanmasına itilir.',
      },
      {
        text: '"Kimse söylemediyse bu onların sorunu; ben sadece gözlemleri aktarıyorum."',
        next: 'fb-09',
        delta: -1,
        note: 'Meslektaşları suçlayıp kendi rolünden kaçtın; geri bildirim kültürünü zedeler ve katılımcının yalnız hissetmesine yol açar.',
      },
    ],
  },
  {
    id: 'fb-04',
    speaker: 'katilimci',
    line: 'Açıkçası E-Tray\'de güçlüydüm. Rol oyununda biraz zorlandım ama o rol oyuncusu çok huysuzdu; herkese aynısını yapmadılar bence. Gerçek hayatta ben ekibime böyle davranmam.',
    options: [
      {
        text: '"Rol oyununda 05:10\'da rol oyuncusu itiraz edince \'Bahane değil çözüm üretmeliyiz, prosedür nettir\' dedin; rol oyuncusu da o andan sonra gizli bilgiyi paylaşmadı. Bu davranışın etkisini birlikte inceleyelim."',
        next: 'fb-05',
        delta: 2,
        note: 'Tam SBI: durum (rol oyunu, 05:10), davranış (tırnak içi söz), etki (bilgi paylaşılmadı). Yorum yok, kanıt var.',
      },
      {
        text: '"Rol oyuncusu herkese aynı seti uyguladı. Sen biraz agresif davrandın."',
        next: 'fb-06',
        delta: -1,
        note: 'Standardizasyon bilgisi doğru, ama "agresif" bir etikettir ve kanıt içermiyor. Etiket, tartışmayı davranıştan kişiliğe taşır.',
      },
      {
        text: '"Haklısın, rol oyuncusu zor olabilir; bu kısmı çok önemseme."',
        next: 'fb-07',
        delta: -1,
        note: 'Duyguyu rahatlatmak için kanıtı küçülttün. Standart bir egzersizin geçerliğini zedeler ve gelişim fırsatını kaybettirir.',
      },
    ],
  },
  {
    id: 'fb-05',
    speaker: 'katilimci',
    line: '...Bunu hiç böyle düşünmemiştim. Ama yıllardır bu ekiple böyle çalışıyorum ve verimli oldu. Şimdi bana "iyi bir yönetici olmazsın" mı diyorsun?',
    options: [
      {
        text: '"Hayır, böyle demiyorum. E-Tray\'de tedarikçi bağımlılığını yakalaman planlamadaki gücünü gösteriyor. Yönetsel rolde gelişim alanı, zor geri bildirim verirken beklentiyi netleştirmek; bu geliştirilebilir bir davranış."',
        next: 'fb-07',
        delta: 2,
        note: 'Güçlü yönü kanıtla verdin, gelişim alanını davranış diliyle ve geliştirilebilir olarak çerçeveledin; etiketlemeden, iyimser ama dürüst.',
      },
      {
        text: '"Bu terfi için yeterli bulunmadın; bir sonraki fırsatta yeniden değerlendirilirsin."',
        next: 'fb-07',
        delta: 0,
        note: 'Doğru ama boş: kanıt ve somut gelişim bağlantısı yok. Katılımcı ne yapacağını öğrenmeden çıkar.',
      },
      {
        text: '"Evet, şu an için ekip yönetmeye hazır görünmüyorsun."',
        next: 'fb-09',
        delta: -2,
        note: 'Kişiyi etiketleyen kesin hüküm. SBI\'ın tersi: davranış yerine kişilik yargısı. Görüşme muhtemelen savunma ve kapanmayla biter.',
      },
    ],
  },
  {
    id: 'fb-06',
    speaker: 'katilimci',
    line: 'Agresif mi? Ben hiçbir zaman agresif olmadım! Bu etiket kayda geçecek mi? Beni İK\'ya böyle mi anlatacaksınız?',
    options: [
      {
        text: '"Haklısın, \'agresif\' bir yorumdu; gözlemi söyleyeyim: 05:10\'da \'Bahane değil çözüm üretmeliyiz\' dedin. Bu davranışın etkisini birlikte konuşalım."',
        next: 'fb-05',
        delta: 2,
        note: 'Hatayı fark edip yorumu davranış kanıtına çevirdin. Güveni onaran ve SBI\'a dönen en iyi hamle.',
      },
      {
        text: '"Evet, raporda öyle yazıyor."',
        next: 'fb-09',
        delta: -2,
        note: 'Etiketi savunmak yerine kanıta dönmen gerekirdi. Kişilik etiketli raporlar hem yöntemsel hem etik açıdan sorunludur.',
      },
    ],
  },
  {
    id: 'fb-07',
    speaker: 'katilimci',
    line: 'Peki... Ne yapmam gerekiyor? Bir sonraki terfi turu iki yıl sonra. O zamana kadar aynı yerde mi kalacağım?',
    options: [
      {
        text: '"Birlikte 90 günlük 2 somut adım yazalım: haftalık 1:1\'lerde beklentiyi netleştirme pratiği ve bir zor geri bildirim görüşmesini yöneticinle prova. 3. ay sonunda 2 gözlenen davranışla ölçelim; destek için yöneticin ve bir koç olsun."',
        next: 'fb-08',
        delta: 2,
        note: 'Geri bildirimi IDP\'ye bağladın: iş başında uygulama (%70), koçluk (%20), somut başarı göstergesi ve tarih var.',
      },
      {
        text: '"Gelişim alanların belli; sana eğitim kataloğunu göndereyim, uygun olana katıl."',
        next: 'fb-08',
        delta: 0,
        note: 'Gelişim bağlantısı kurdun ama genel kaldı: iş başında uygulama, sponsor ve ölçüt yok. Eğitim tek başına davranış değiştirmez.',
      },
      {
        text: '"Şu an için yapman gereken bir şey yok; rapor zaten sana gelişim alanlarını gösteriyor."',
        next: 'fb-09',
        delta: -2,
        note: 'Rapor dağıtıp kapatan yaklaşım hayal kırıklığı ve sinizm yaratır; takip planı olmayan geri bildirim yatırımı boşa çıkarır.',
      },
    ],
  },
  {
    id: 'fb-08',
    speaker: 'katilimci',
    line: 'Tamam, deneyeceğim. Ama yöneticimle bu konuşma nasıl geçer bilmiyorum; bunu ona sen mi anlatacaksın?',
    options: [
      {
        text: '"Görüşmeden sonra yöneticinle 3 kişilik kısa bir oturum planlayalım; planı sen anlat, ben destek vereyim. 90. günde birlikte tekrar bakalım."',
        next: null,
        delta: 2,
        note: 'Bitiş A — Güçlü kapanış: yönetici sponsorluğu, sahiplik ve takip tarihi yazılı. Katılımcı hem güvende hem sorumlu.',
      },
      {
        text: '"Raporu yöneticine ben ileteceğim; gerisi onda."',
        next: null,
        delta: 0,
        note: 'Bitiş B — Nötr kapanış: süreç kapandı ama sahiplik ve takip yok. Plan kâğıt üstünde kalma riski taşır.',
      },
      {
        text: '"Merak etme, her şey yoluna girer."',
        next: null,
        delta: -1,
        note: 'Bitiş C — Belirsiz kapanış: teselli var, somut adım yok. Katılımcının endişesini ciddiye almadan geçiştirdin.',
      },
    ],
  },
  {
    id: 'fb-09',
    speaker: 'katilimci',
    line: 'Bu görüşmeyi burada bitirelim. İtirazlarımı yazılı olarak İK\'ya ileteceğim.',
    options: [
      {
        text: '"Anlıyorum, bu görüşme zor oldu. İstersen kısa bir ara verip 24 saat sonra devam edelim; yazılı itiraz hakkın saklı, ben de sana somut davranış örneklerini içeren yazılı bir özet göndereyim."',
        next: null,
        delta: 1,
        note: 'Bitiş D — Toparlanan kapanış: kapıyı açık bıraktın, hakkını teslim ettin ve kanıt temelli yazılı özet sözü verdin. İlişkiyi kurtarma şansı var.',
      },
      {
        text: '"Peki, öyle olsun."',
        next: null,
        delta: -2,
        note: 'Bitiş E — Kopuk kapanış: geri bildirim, gelişim planı ve sonuç hiçbiri tamamlanmadı. Aday deneyimi ve kurum güveni zedelenir.',
      },
    ],
  },
];

// ---------------------------------------------------------------------------
// "Bu Pozisyon İçin DM Gerekli mi?" karar aracı (Bölüm 1.2 matrisi ve "ne zaman kullanılmamalı" listesi)
// ---------------------------------------------------------------------------
export const decisionQuestions: DecisionQuestion[] = [
  {
    id: 'dq-amac',
    prompt: 'Sürecin temel karar amacı nedir?',
    options: [
      { label: 'Seçme, terfi veya kritik rol yerleştirme kararı vereceğiz', scores: { ac: 3, dc: 0, alt: 1 } },
      { label: 'Güçlü yönleri ve gelişim alanlarını ortaya çıkarıp gelişim planı yapacağız', scores: { ac: 0, dc: 3, alt: 0 } },
      { label: 'Hem karar vereceğiz hem gelişim raporu çıkaracağız (karma amaç)', scores: { ac: 2, dc: 1, alt: 0 } },
      { label: 'Yalnızca teknik bilgi/yazılım ölçülecek ya da karar fiilen verilmiş (göstermelik)', scores: { ac: 0, dc: 0, alt: 3 } },
    ],
  },
  {
    id: 'dq-karmasiklik',
    prompt: 'Hedef rolün karmaşıklığı ve yanlış karar maliyeti nasıl?',
    options: [
      { label: 'Yüksek: ilk/orta kademe yönetici; liderlik, karar verme, paydaş yönetimi gibi davranışsal yetkinlikler belirleyici', scores: { ac: 3, dc: 3, alt: 0 } },
      { label: 'Orta: davranışsal ve teknik bileşenler karışık', scores: { ac: 1, dc: 1, alt: 2 } },
      { label: 'Düşük: giriş düzeyi, yüksek devirli rol', scores: { ac: 0, dc: 0, alt: 3 } },
    ],
  },
  {
    id: 'dq-aday-sayisi',
    prompt: 'Kaç aday değerlendirilecek?',
    options: [
      { label: '1–3 aday', scores: { ac: 0, dc: 1, alt: 2 } },
      { label: '4–8 finalist (ön elemeden geçmiş)', scores: { ac: 3, dc: 2, alt: 0 } },
      { label: '20 veya daha fazla aday; ön eleme yok', scores: { ac: 0, dc: 1, alt: 3 } },
    ],
  },
  {
    id: 'dq-is-analizi',
    prompt: 'Rol için iş analizi veya yetkinlik modeli var mı?',
    options: [
      { label: 'Evet; iş analizi/kritik olay tekniği ile 5–7 yetkinlik belirlenebilir', scores: { ac: 2, dc: 2, alt: 0 } },
      { label: 'Kısmen; taslak bir yetkinlik listesi var', scores: { ac: 1, dc: 1, alt: 1 } },
      { label: 'Hayır; rol tanımı belirsiz ya da başka şirketten kopyalanmış liste var', scores: { ac: 0, dc: 0, alt: 3 } },
    ],
  },
  {
    id: 'dq-kapasite',
    prompt: 'Değerlendirici ve bütçe kapasitesi nedir?',
    options: [
      { label: 'Eğitimli (FOR + ORCE) değerlendirici havuzu ve bütçe + zaman var', scores: { ac: 3, dc: 2, alt: 0 } },
      { label: 'Dış danışman desteği alınabilir ama bütçe sınırlı', scores: { ac: 2, dc: 2, alt: 1 } },
      { label: 'Değerlendiriciler eğitimsiz; bütçe sıkı ve süre kısaltılacak (örn. 2 saatlik "mini-AC")', scores: { ac: 0, dc: 0, alt: 3 } },
    ],
  },
  {
    id: 'dq-takip',
    prompt: 'Süreç sonrası takip ve gelişim sponsorluğu var mı?',
    options: [
      { label: '6–12 aylık takip planı, yönetici sponsorluğu ve bütçe kilitlendi', scores: { ac: 1, dc: 3, alt: 0 } },
      { label: 'Takip için bütçe veya sponsor yok', scores: { ac: 2, dc: 0, alt: 2 } },
      { label: 'Henüz konuşulmadı', scores: { ac: 1, dc: 1, alt: 1 } },
    ],
  },
];

export const decisionOutcomes: DecisionOutcome[] = [
  {
    id: 'ac',
    title: 'Değerlendirme Merkezi (AC) uygun görünüyor',
    description:
      'Yanlış karar maliyeti yüksek, davranışsal yetkinliklerin belirleyici olduğu ve karar vermeyi amaçlayan bir senaryo. AC; çoklu simülasyon, çoklu eğitimli değerlendirici ve standart bütünleştirme ile bu karara girdi sağlar. Ancak Taskforce 2015\'in 10 zorunlu unsuru karşılanırsa "AC" adını taşıyabilir.',
    nextSteps: [
      'Kritik Olay Tekniği veya iş analiziyle 5–7 çekirdek yetkinliği belirle; her yetkinliği en az 2 egzersizde ölçecek matrisi kur (Matris Oluşturucu).',
      'Aday havuzunu ön elemeden (yapılandırılmış mülakat / iş örneklemi) geçirip 4–8 finaliste indir.',
      'Değerlendiricilere FOR ve ORCE eğitimi ver; iç terfilerde kör değerlendirme ve çıkar çatışması kontrolü uygula.',
      'Karar kuralını (danışma, eşik, veto) süreç başlamadan yazılı onaylat; KVKK aydınlatma/rıza metnini adaylara önceden ilet.',
      'Wash-up\'ı bağımsız puan kilidiyle yap; sonucu elenenler dâhil her katılımcıya kanıt temelli geri bildirimle paylaş.',
      'Havacılık/HRO rollerinde emniyet yetkinliği için telafi edilemez (non-compensatory) alt eşik tanımla.',
    ],
  },
  {
    id: 'dc',
    title: 'Gelişim Merkezi (DC) uygun görünüyor',
    description:
      'Amaç eleme değil, farkındalık ve gelişim. DC, davranışsal kanıtlarla kör noktaları gösterir ve IDP üretir; ancak etkisi geri bildirim kalitesi, yönetici sponsorluğu ve takip planına bağlıdır. Sonuçların terfi veya eleme kararında kullanılmayacağı en baştan duyurulmalıdır.',
    nextSteps: [
      'Sürecin Gelişim Merkezi olduğunu, sonuçların terfi/eleme kararında kullanılmayacağını ve veri sahibinin katılımcı olduğunu açıkça duyur.',
      'Merkezden önce 6–12 aylık takip, yönetici sponsorluğu ve koçluk bütçesini kilitle.',
      'Değerlendiricileri gözlemci + geri bildirim koçu (assessor-coach) rolü için eğit; egzersiz arası kısa yansıtma (hot debrief) planla.',
      'Her katılımcı için 45 dakikalık SBI görüşmesi ve 30–60–90 günlük IDP hazırla.',
      'Karma amaç gerekiyorsa tasarımı AC standardına göre yap ve gelişim geri bildirimini karar sürecinden ayrı bir oturumda ver.',
    ],
  },
  {
    id: 'alt',
    title: 'Alternatif bir yöntem daha uygun görünüyor',
    description:
      'Bu koşullarda AC/DC kurmak kaynak israfı veya etik/hukuki risk doğurabilir: teknik yeterlilik, düşük karmaşıklık, belirsiz iş analizi, kısıtlı değerlendirici/bütçe veya "göstermelik" karar. Daha ucuz ve çoğu zaman daha geçerli yöntemler mevcut.',
    nextSteps: [
      'Salt teknik bilgi için iş bilgisi testi veya teknik vaka/kodlama sınavı kullan.',
      'Düşük karmaşıklıklı, yüksek devirli girişte yapılandırılmış mülakat + iş örneklemi seç (Sackett vd. 2022\'de yapılandırılmış mülakat .42 ile en güçlü tekil yöntemdir).',
      'Aday sayısı yüksekse çok aşamalı eleme hunisi (çevrimiçi durumsal yargı testi + yapılandırılmış ön mülakat) ile pozisyon başına 4–6 finaliste in.',
      'İş analizi yoksa önce analizi yap; ardından AC/DC gereksinimini yeniden değerlendir.',
      'Eğitimsiz değerlendirici ve sıkıştırılmış süreyle "mini-AC" kurma; kararı fiilen verilmiş pozisyonlar için göstermelik AC düzenleme.',
    ],
  },
];
