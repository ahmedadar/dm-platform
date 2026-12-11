// 3 seviyeli öğrenme yolu ve 3×5 bilgi testi — Bölüm 7.1 (cevap anahtarı bilgi tabanından; açıklamalar anahtardaki gerekçeden genişletilmiştir).
import type { Level } from './types';

export const levels: Level[] = [
  {
    id: "baslangic",
    title: "Yeni Başlayan",
    subtitle: "Temel Kavramlar ve Gözlem Disiplini",
    audience: "Yeni İK uzmanları, ilk kez değerlendirici olacak yöneticiler",
    duration: "3–4 Saat",
    objectives: [
      "Değerlendirme Merkezi (AC) ile Gelişim Merkezi (DC) arasındaki amaç, psikolojik güvenlik ve veri paylaşımı farklarını ayırt edebilmek.",
      "International Taskforce (2015) 10 zorunlu unsurunu kullanarak bir uygulamanın gerçekten DM olup olmadığını denetleyebilmek.",
      "Gözlem sırasında kişisel yorum ile ham davranışı ayırarak ORCE kaydı tutabilmek.",
      "En yaygın gözlemci hatalarını (halo, benzerlik, merkezi eğilim, kontrast) tanıyabilmek.",
    ],
    articleSlugs: [
      "temel-kavramlar",
      "yetkinlik-kutuphanesi",
      "ornek-dokumanlar",
      "dikkat-edilmesi-gerekenler",
    ],
    extraLinks: [
      {
        label: "ORCE Stüdyosu",
        to: "/pratik/orce",
      },
    ],
    quiz: [
      {
        id: "baslangic-q1",
        prompt: "Aşağıdakilerden hangisi uluslararası standartlara (Taskforce, 2015) göre bir uygulamanın \"Değerlendirme Merkezi\" sayılabilmesi için zorunlu unsurlardan biri DEĞİLDİR?",
        options: [
          "Sistematik iş analizine dayalı yetkinlik seçimi",
          "Çoklu davranışsal simülasyon egzersizi kullanımı",
          "Tüm adaylara klinik kişilik/psikiyatri testi uygulanması",
          "Çoklu eğitimli değerlendirici ve sistematik veri bütünleştirme",
        ],
        correctIndex: 2,
        explanation: "Taskforce 2015'in 10 zorunlu unsuru iş analizi, çoklu simülasyon, çoklu eğitimli değerlendirici ve veri bütünleştirme gibi unsurları kapsar. Tüm adaylara klinik kişilik/psikiyatri testi uygulamak bunlardan biri değildir; işle ilişkisi kanıtlanamayan klinik envanterlerin kurumsal DM'ye alınması da önerilmez.",
      },
      {
        id: "baslangic-q2",
        prompt: "Bir şirket, şube müdürü terfi elemesi yapacağı programı çalışanların kaygılanmaması için \"Liderlik Gelişim Merkezi\" adıyla duyuruyor. Bu uygulamanın en temel sorunu nedir?",
        options: [
          "Maliyetin gereksiz artması",
          "Şeffaflık ilkesinin ihlali ve psikolojik güvenlik/kurum içi güvenin kalıcı zedelenmesi",
          "Egzersiz süresinin kısalması",
          "Grup tartışmasının yapılamaması",
        ],
        correctIndex: 1,
        explanation: "Karar verici bir sürecin 'Gelişim' etiketiyle sunulması gizli elemedir. Bu, şeffaflık ilkesini ihlal eder, psikolojik güvenliği ve kurum içi güveni kalıcı biçimde zedeler; katılımcılar sonraki gelişim programlarında savunmaya geçer.",
      },
      {
        id: "baslangic-q3",
        prompt: "Aşağıdaki ORCE kayıt cümlelerinden hangisi \"yorumsuz ham gözlem\" standardına uygundur?",
        options: [
          "\"Aday çok gergin ve savunmacıydı, eleştiriye hiç açık değildi.\"",
          "\"Liderlik duruşu zayıf, ekibi ikna edemeyecek biri gibi göründü.\"",
          "\"Dk. 06:15 — Rol oyuncusu gecikme verisini sorunca 'Bu bizim değil tedarik ekibinin sorunu' dedi ve ses tonunu yükseltti.\"",
          "\"İletişimi 2 puan seviyesindeydi çünkü konuyu dağıttı.\"",
        ],
        correctIndex: 2,
        explanation: "Yalnızca C seçeneği zaman damgalı, tırnak içi ve somut bir davranış içerir. Diğer seçenekler 'gergin', 'liderlik duruşu zayıf' gibi etiket/yorum ya da puan gerekçesidir; ORCE'de gözlem sırasında yorum yazılmaz, puan egzersiz bitince BARS ile verilir.",
      },
      {
        id: "baslangic-q4",
        prompt: "Grup tartışmasında çok zayıf bir adaydan hemen sonra konuşan ortalama düzeydeki bir adaya, olduğundan daha yüksek puan verilmesi hangi gözlemci hatasıdır?",
        options: [
          "Merkezi eğilim (Central Tendency)",
          "Kontrast etkisi (Contrast Effect)",
          "Benzerlik hatası (Similar-to-Me)",
          "Sonralık etkisi (Recency)",
        ],
        correctIndex: 1,
        explanation: "Çok zayıf bir adaydan hemen sonra gelen ortalama adayın olduğundan parlak görülmesi kontrast etkisidir. Panzehir, adayları birbiriyle değil yalnızca BARS standardıyla karşılaştırmaktır.",
      },
      {
        id: "baslangic-q5",
        prompt: "Meriac vd. (2008) meta-analizine göre Değerlendirme Merkezi boyutlarının bilişsel yetenek ve Büyük Beş kişilik testleriyle paylaştığı varyansın hiçbir boyutta %12'yi aşmaması neyi kanıtlar?",
        options: [
          "DM'lerin geçersiz olduğunu",
          "Bilişsel testlerin artık kullanılmaması gerektiğini",
          "DM'lerin geleneksel testlerin ölçemediği benzersiz davranışsal varyansı yakalayarak artımlı geçerlik sunduğunu",
          "Değerlendirici eğitimine gerek olmadığını",
        ],
        correctIndex: 2,
        explanation: "Ortak varyansın hiçbir boyutta %12'yi aşmaması, DM'nin bilişsel test ve kişilik envanterlerinin yakalayamadığı gözlenebilir davranışsal beceriyi ölçtüğünü, yani artımlı geçerlik sunduğunu gösterir. Bu bulgu bilişsel testlerin gereksiz olduğu anlamına gelmez.",
      },
    ],
  },
  {
    id: "orta",
    title: "Orta Düzey",
    subtitle: "Egzersiz Yönetimi, Kalibrasyon ve Geri Bildirim",
    audience: "Aktif iç/dış değerlendiriciler, yetenek yönetimi uzmanları",
    duration: "5–6 Saat",
    objectives: [
      "Seçilen 5–7 yetkinlik için her yetkinliğin en az 2 egzersizde ölçüldüğü dengeli bir Yetkinlik–Egzersiz Matrisi kurabilmek.",
      "Rol oyuncusu kalibrasyonu, grup tartışması (LGD) yönetimi ve sanal DM teknik akışını standartlaştırabilmek.",
      "BARS (1–5) ölçeğiyle egzersiz puanlaması yapıp wash-up toplantısında kanıta dayalı konsensüs yürütebilmek.",
      "SBI modelini kullanarak savunmayı azaltan, 30–60–90 günlük IDP ile bağlanan geri bildirim görüşmesi gerçekleştirebilmek.",
    ],
    articleSlugs: [
      "yetkinlik-kutuphanesi",
      "egzersiz-katalogu",
      "ornek-dokumanlar",
      "turkiye-baglami",
    ],
    extraLinks: [
      {
        label: "Yetkinlik–Egzersiz Matris Oluşturucu",
        to: "/araclar/matris",
      },
      {
        label: "BARS Kalibrasyon Arenası",
        to: "/pratik/bars",
      },
      {
        label: "Dallanan Geri Bildirim Görüşmesi",
        to: "/pratik/geri-bildirim",
      },
    ],
    quiz: [
      {
        id: "orta-q1",
        prompt: "6 adaylı bir Lidersiz Grup Tartışması (LGD) için değerlendirici sayısı en az kaç olmalıdır?",
        options: [
          "1 değerlendirici (tüm grubu izler)",
          "2 değerlendirici (aday başı 3:1)",
          "3 değerlendirici (en fazla 2 adaya 1 değerlendirici oranı)",
          "6 değerlendirici zorunludur, 3 kişiyle yapılamaz",
        ],
        correctIndex: 2,
        explanation: "Grup tartışmasında en fazla 2 adaya 1 değerlendirici düşmelidir; 6 aday için bu en az 3 değerlendirici demektir. 1 değerlendiriciye 3+ aday zimmetlemek davranış kaybına ve halo etkisine yol açar.",
      },
      {
        id: "orta-q2",
        prompt: "Bütünleştirme (wash-up) toplantısında otorite ve uyma yanlılığını (groupthink) azaltmak için aşağıdakilerden hangisi en doğru uygulamadır?",
        options: [
          "Önce en kıdemli direktörün genel kanaatini paylaşması",
          "Önce bağımsız puanların kilitlenmesi, ardından kanıt paylaşımına en düşük kıdemli değerlendiriciden başlanması",
          "Tartışma olmadan sadece rol oyunu puanının kabul edilmesi",
          "Adayın özgeçmişinin toplantı başında okunması",
        ],
        correctIndex: 1,
        explanation: "Wash-up'ta önce bağımsız puanlar kilitlenir, ardından kanıt paylaşımına en düşük kıdemli değerlendiriciden başlanır; böylece otorite yanlılığı ve groupthink azalır. Kıdemlinin önce konuşması ya da özgeçmişin okunması yanlılığı artırır.",
      },
      {
        id: "orta-q3",
        prompt: "Türkiye iş kültürü bağlamında, yapılandırılmış mülakatta bir adayın başarısını sürekli \"ekipçe başardık / biz yaptık\" diye anlatması karşısında değerlendirici ne yapmalıdır?",
        options: [
          "Adayın bireysel katkısı olmadığına karar verip düşük puan vermelidir",
          "Kolektivist kültürel normu gözeterek standart derinleştirme sorusuyla (\"Burada sizin kişisel aldığınız karar neydi?\") bireysel davranışını netleştirmelidir",
          "Soruyu atlayıp başka yetkinliğe geçmelidir",
          "Otomatik olarak \"İşbirliği\" yetkinliğine 5 puan vermelidir",
        ],
        correctIndex: 1,
        explanation: "Kolektivist kültürde 'biz yaptık' demek çoğu zaman kibirden kaçınma normudur. Değerlendirici bunu katkısızlık saymamalı; standart derinleştirme sorusuyla ('Burada sizin aldığınız karar neydi?') bireysel davranışı açığa çıkarmalıdır.",
      },
      {
        id: "orta-q4",
        prompt: "Sanal (çevrimiçi) bir Vaka Analizi egzersizinde üretken yapay zekâ (GenAI) ile dış yardım alma riskini en etkili biçimde azaltan tasarım hangisidir?",
        options: [
          "Yalnızca yazılı PDF teslimi almak",
          "Vaka metnini 40 sayfaya çıkarmak",
          "Yazılı analizi mutlaka canlı, derinleştirici Soru-Cevap (Q&A) veya dinamik zaman baskılı E-Tray/Rol Oyunu ile doğrulamak",
          "Sadece kamera açtırmak ve başka önlem almamak",
        ],
        correctIndex: 2,
        explanation: "Evden hazırlanan yazılı çıktının GenAI ile üretilmiş olma riski, çıktıyı canlı ve derinleştirici Q&A ya da dinamik, etkileşimli egzersizlerle doğrulayarak azaltılır; böylece adayın analizi gerçekten kendisinin kurup kurmadığı görülür.",
      },
      {
        id: "orta-q5",
        prompt: "Bir rol oyununda rol oyuncusunun (role-player) temel görevi nedir?",
        options: [
          "Her adayın performansına göre doğaçlama zorluk derecesi değiştirmek",
          "Tüm adaylara aynı başlangıç profili, standart itiraz seti ve önceden tanımlı koşullu tepkileri tutarlı biçimde sunmak",
          "Aday takıldığında doğru cevaba yönlendirmek",
          "Mümkün olan en agresif tartışmayı yaratmak",
        ],
        correctIndex: 1,
        explanation: "Rol oyuncusu tüm adaylara aynı başlangıç profilini, aynı standart itiraz setini ve önceden tanımlı koşullu tepkileri sunar. Doğaçlama zorluk, yönlendirme veya aşırı agresiflik standartlaştırmayı bozar.",
      },
    ],
  },
  {
    id: "ileri",
    title: "İleri Düzey",
    subtitle: "DM Mimarisi, Psikometri, Hukuki Uyum ve HRO/Havacılık",
    audience: "Baş değerlendiriciler, İK liderleri, bağımsız danışmanlar, havacılık İK/emniyet yöneticileri",
    duration: "6–8 Saat",
    objectives: [
      "Güncel psikometrik bulguları (Sackett vd., 2022; Hoffman vd., 2011 karma model; Kuncel vd., 2013 mekanik vs. klinik bütünleştirme; Dean vd., 2008 ayırıcı etki) DM tasarım kararlarına çevirebilmek.",
      "ISO 10667:2020 (müşteri–hizmet sağlayıcı ayrımı), 6698 s. KVKK 2024 değişiklikleri (Md. 6 & Md. 9), 4857 s. İş Kanunu Md. 5 ve 6701 s. TİHEK gerekliliklerine uygun yönetişim kurabilmek.",
      "Havacılık ve HRO ortamlarında EASA CAT.GEN.MPA.175, SHGM SHT-MED, ICAO CBTA/TEM ve Adil Kültür (Just Culture) ilkelerini yönetsel DM mimarisine entegre edebilmek.",
      "Büyük ölçekli kurumlarda çok aşamalı eleme hunisi (multiple hurdles) ve iç değerlendirici havuzuyla maliyet-etkin, sürdürülebilir DM ekosistemi yönetebilmek.",
    ],
    articleSlugs: [
      "temel-kavramlar",
      "yetkinlik-kutuphanesi",
      "ornek-dokumanlar",
      "dikkat-edilmesi-gerekenler",
      "turkiye-baglami",
      "kaynakca",
    ],
    extraLinks: [
      {
        label: "Bu Pozisyon İçin DM Gerekli mi?",
        to: "/araclar/dm-gerekli-mi",
      },
      {
        label: "Hatalı DM Vakaları",
        to: "/vakalar",
      },
    ],
    quiz: [
      {
        id: "ileri-q1",
        prompt: "Sackett, Zhang, Berry ve Lievens (2022) çalışmasının Değerlendirme Merkezleri için.37 yerine.29 operasyonel geçerlik hesaplamasının temel nedeni nedir?",
        options: [
          "DM'lerin 2020'lerde artık işe yaramaması",
          "Önceki meta-analizlerde aralık daralması (range restriction) için sistematik aşırı düzeltme yapılmış olması",
          "Grup tartışmalarının geçerliğinin sıfırlanması",
          "Değerlendiricilerin artık eğitim almaması",
        ],
        correctIndex: 1,
        explanation: "Sackett vd. (2022), önceki meta-analizlerin aralık daralması düzeltmesinde sistematik aşırı düzeltme yaptığını gösterdi. DM'nin operasyonel geçerliği .37'den .29'a gerilese de göreli sıralaması büyük ölçüde korundu; yani DM'ler 'işe yaramaz' hale gelmedi.",
      },
      {
        id: "ileri-q2",
        prompt: "Yurt dışı bulut sunuculu bir E-Tray / sanal DM platformu kullanan Türk şirketi, 6698 sayılı KVKK'nın 2024 değişiklikleri (Md. 9) sonrasında hangi hukuki mekanizmaya öncelikle dikkat etmelidir?",
        options: [
          "Yalnızca genel bir \"açık rıza\" onay kutusu yeterlidir",
          "Yurt dışına veri aktarımı tamamen yasaklanmıştır",
          "Yeterlilik kararı yoksa Standart Sözleşme imzalayıp KVKK'ya bildirmek (veya Bağlayıcı Şirket Kuralları vb. uygun güvence tesis etmek) gerekir",
          "Yalnızca adayların T.C. kimlik numarasını silmek yeterlidir",
        ],
        correctIndex: 2,
        explanation: "2024 değişikliğinden sonra yurt dışı aktarımda tek başına genel açık rıza yeterli değildir. Yeterlilik kararı yoksa Standart Sözleşme (KVKK'ya bildirimle) veya Bağlayıcı Şirket Kuralları gibi uygun güvenceler tesis edilmelidir; aktarım yasak değildir.",
      },
      {
        id: "ileri-q3",
        prompt: "DM yapı geçerliği tartışmasındaki güncel \"Karma Model (Mixed-Model)\" (Hoffman vd., 2011; Melchers vd., 2012) neyi savunur?",
        options: [
          "DM'ler yalnızca saf kişilik özelliklerini ölçer",
          "Egzersiz varyansı tamamen ölçüm hatasıdır",
          "DM puanları geniş yetkinlik faktörleri, egzersize özgü durumsal faktörler ve genel performans faktörünün anlamlı birleşimini yansıtır",
          "Tek bir egzersiz tüm yetkinlikleri ölçmek için yeterlidir",
        ],
        correctIndex: 2,
        explanation: "Karma model, DM puanlarının geniş yetkinlik faktörlerini, egzersize özgü durumsal faktörleri ve genel performans faktörünü birlikte yansıttığını savunur. Egzersiz etkisi bu yüzden salt ölçüm hatası sayılmaz, gerçek işteki durumsal farklılığı da yansıtır.",
      },
      {
        id: "ileri-q4",
        prompt: "Dean, Roth ve Bobko (2008) meta-analizine göre Değerlendirme Merkezlerinde cinsiyet ve etnik alt grup farklarına ilişkin hangi ifade doğrudur?",
        options: [
          "DM'lerde hiçbir alt grup farkı yoktur (d = 0)",
          "Kadınlar erkeklere kıyasla küçük bir avantajla biraz daha yüksek puan almıştır (d = -0.19); etnik alt grup farkları ise bilişsel testlerden düşük olsa da sıfır değildir",
          "Erkekler tüm egzersizlerde belirgin üstündür",
          "DM'ler ayırıcı etki açısından bilişsel testlerden daha risklidir",
        ],
        correctIndex: 1,
        explanation: "Dean vd. (2008): cinsiyet farkı kadınlar lehine küçüktür (d = -0.19); etnik alt grup farkları bilişsel testlere göre genellikle daha düşüktür ancak sıfır değildir. Bu yüzden ayırıcı etki izlenmeli, egzersiz dili sade ve işle ilgili tutulmalıdır.",
      },
      {
        id: "ileri-q5",
        prompt: "Bir havayolu şirketinde İstasyon Müdürü terfisi için yapılan kurumsal AC ile pilotların hat öncesi zorunlu psikolojik değerlendirmesi (EASA CAT.GEN.MPA.175 / SHGM SHT-MED) arasındaki temel sınır nedir?",
        options: [
          "İkisi aynı İK uzmanı tarafından tek oturumda yapılmalıdır",
          "Kurumsal AC yönetsel ve operasyonel davranış yetkinliklerini ölçer; tıbbi/klinik ruh sağlığı ve uçuş uygunluğu yalnızca yetkili havacılık hekimi/psikoloğu yetkisindedir ve hukuken ayrıştırılmalıdır",
          "İstasyon müdürleri için emniyet kültürü yetkinliği ölçülmez",
          "Havacılıkta AC yerine yalnızca mülakat kullanılır",
        ],
        correctIndex: 1,
        explanation: "Kurumsal AC yönetsel/operasyonel davranış yetkinliklerini ölçer. Tıbbi/klinik uygunluk ve zorunlu hat öncesi psikolojik değerlendirme yalnızca yetkili havacılık hekimi/psikoloğunun alanındadır; kurumsal İK değerlendiricileri klinik tanı dili kullanamaz.",
      },
    ],
  },
];
