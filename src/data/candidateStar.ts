import type { StarImprovementQuestion, StarProbePattern, StarQuestion } from './types';

export const STAR_CHECKLIST_ITEMS: string[] = [
  'Soruya genel alışkanlık ("ben genelde şöyle yaparım") yerine doğrudan somut bir olayla girmek',
  'STAR yapısını eksiksiz kurmak: Durum (S), Görev (T), Eylem (A), Sonuç (R)',
  'Sonucu ölçülebilir rakamla vermek ve hikâyedeki tüm rakamları baştan sona tutarlı kurmak',
  'Hatayı veya eksikliği savunmaya geçmeden sahiplenmek ve çıkarılan dersi somut bir uygulamaya bağlamak',
  'Her cevabı yaklaşık 2 dakikada bitirmek ve gereksiz giriş detaylarında kaybolmamak',
  'Cevabın sonunda olayı şirket yetkinlik modelindeki ilgili bir yetkinliğe açıkça bağlamak',
  'Operasyon deneyimi yoksa bunu saklamamak, hızlı öğrenme ve sahaya adaptasyon örneğiyle desteklemek',
];

export const starQuestions: StarQuestion[] = [
  {
    id: 'star-01',
    dimensionId: 'hizmette',
    dimensionLabel: 'Hizmette Liderlik',
    competencyName: 'Hizmet ve Müşteri Tutkusu — Çözüm Odaklılık',
    linkedGeneralCompetencyId: 'musteri-hizmet-odaklilik',
    question:
      'Çok gergin veya memnuniyetsiz bir müşteri ya da dış paydaşın beklentisini, kurum kurallarını ve yetki sınırlarınızı aşmadan nasıl yönetip güveni yeniden kazandınız?',
    questionEn:
      'Tell me about a time you handled a highly frustrated customer or external stakeholder and rebuilt trust without crossing policy or authority limits.',
    whyAsked:
      'Baskı altında savunmaya geçmeden empati kurabilme, yetki sınırını koruma ve somut çözümle müşteri sadakatini kurtarma becerisini ölçer.',
    nonOpsTip:
      'Havacılık veya yolcu hizmetleri deneyiminiz yoksa bunu açıkça belirtip kurumsal etkinlik, perakende, çağrı merkezi, danışmanlık veya üniversite organizasyonu gibi yüz yüze hizmet örneği seçin; kural sınırını korurken hızla çözüm üretme kasınızı vurgulayın.',
    strongExample: {
      situation:
        'Geçen yıl 120 davetlinin katıldığı uluslararası bir müşteri zirvesinde, kayıt sistemindeki teknik aksaklık nedeniyle 18 VIP misafirin yaka kartı ve oturma eşleşmesi açılıştan 25 dakika önce kilitlendi; iki kurum temsilcisi salondan ayrılmak istedi.',
      task:
        'Etkinlik koordinasyon sorumlusu olarak, yetkim dışındaki indirim/telafi vaatlerine girmeden 20 dakika içinde 18 misafiri salona yerleştirmek ve marka güvenini korumak benim görevimdi.',
      action:
        'Önce gerilen iki temsilciyi kalabalıktan sakin bir köşeye alıp kesmeden dinledim, aksaklığı sahiplendim ve "15 dakika içinde çözüyorum" diyerek net zaman verdim. Ekip arkadaşımdan 18 VIP\'nin yedek Excel listesini çıkarmasını istedim, ben ise el yazısı geçici kart + protokol refakati düzenleyip misafirleri ikram alanında ağırladım; bu arada IT ekibinin ana listeyi düzeltmesini takip ettim.',
      result:
        '18 VIP misafirin tamamı açılıştan 6 dakika önce yerlerine oturdu; zirve sonu memnuniyet anketinde organizasyon 5 üzerinden 4,7 puan aldı ve tepki gösteren iki kurum yıllık sözleşmesini yeniledi.',
      competencyTie:
        'Bu deneyim, Hizmette Liderlik boyutundaki Hizmet ve Müşteri Tutkusu yetkinliğinde çözüm odaklılık ve güvene dayalı ilişki kurma yaklaşımımı yansıtıyor.',
    },
    weakTrap:
      'Genel ifadelerle "müşteri her zaman haklıdır" demek, aksaklığı IT ekibine atmak ya da yetki dışı ücretsiz telafi sözü vererek durumu kapattığını anlatmak.',
  },
  {
    id: 'star-02',
    dimensionId: 'hizmette',
    dimensionLabel: 'Hizmette Liderlik',
    competencyName: 'Hizmet ve Müşteri Tutkusu — Beklentiyi Aşan Hizmet',
    linkedGeneralCompetencyId: 'sonuc-odaklilik-hesap-verebilirlik',
    question:
      'Standart görev tanımınızın ötesine geçip bir müşterinin ya da iç paydaşın henüz dile getirmediği bir ihtiyacını fark ederek sorunu büyümeden çözdüğünüz bir olayı anlatın.',
    questionEn:
      'Describe a situation where you went beyond your standard duties to anticipate an unspoken customer or stakeholder need before it became a problem.',
    whyAsked:
      'Sadece talimat beklemek yerine proaktif sahiplenme, hizmet kalitesini sistemik iyileştirme ve hesap verebilirlik düzeyini değerlendirir.',
    nonOpsTip:
      'Operasyon dışından geliyorsanız bir raporlama, satış destek, proje teslimi veya tedarik sürecinde karşı tarafın sonradan takılacağı bir eksiği önceden görüp tek sayfalık ön kontrol veya özetle çözdüğünüz somut bir olayı kullanın.',
    strongExample: {
      situation:
        'Dış ticaret destek ekibindeyken 45 Avrupa tedarikçisiyle yürütülen sevkiyatlarda, farklı ülke tatil günleri yüzünden gümrük evraklarının ortalama 6 saat gecikmeye açık olduğunu fark ettim.',
      task:
        'Doğrudan görev tanımımda olmasa da, hem müşteri teslimatlarını hem gümrük ekibinin son dakika yükünü korumak için bu tekrarlayan riski önceden engellemek istedim.',
      action:
        'Son 3 ayın sevkiyat kayıtlarını inceleyip gecikmelerin %80\'inin 3 belge kontrol noktasından kaynaklandığını gördüm. Tedarikçiler için 1 sayfalık çift dilli ön kontrol şablonu ve sevkiyattan 48 saat önce giden otomatik hatırlatma takvimi hazırlayıp birim yöneticimin onayıyla devreye aldım.',
      result:
        'Sonraki 4 ayda 45 tedarikçinin yaptığı sevkiyatlarda evrak kaynaklı gecikme sıfıra indi ve zamanında teslimat oranı %91\'den %100\'e çıktı; şablon diğer iki bölge ekibine de yayıldı.',
      competencyTie:
        'Hizmet ve Müşteri Tutkusu yetkinliğindeki ihtiyaçları önceden anlama ve beklentiyi aşan hizmet sunma ilkesini somut bir standartla kalıcı hale getirdim.',
    },
    weakTrap:
      'Sadece "çok fazla mesai yaptım" diyerek kahramanlık anlatmak; tekrarlanan ihtiyacı çözen kalıcı bir adım ve ölçülebilir sonuç sunmamak.',
  },
  {
    id: 'star-03',
    dimensionId: 'isime',
    dimensionLabel: 'İşime Liderlik',
    competencyName: 'Karar Verme & Analitik Yaklaşım — Belirsizlikte Veri Temelli Karar',
    linkedGeneralCompetencyId: 'karar-verme-muhakeme',
    question:
      'Bilgilerin eksik olduğu ve zaman baskısının yüksek olduğu bir durumda, birden fazla alternatif arasından veriyle karar vermek zorunda kaldığınız bir anı anlatın.',
    questionEn:
      'Tell me about a time you had to make a high-stakes decision under time pressure with incomplete information, relying on data and trade-off analysis.',
    whyAsked:
      'Sezgiye kapılmadan objektif kriter belirleme, risk değerlendirme, alternatif üretme ve belirsizlikte karar sorumluluğu alma becerisini ölçer.',
    nonOpsTip:
      'Operasyon geçmişiniz yoksa bunu gizlemeyin; bütçe dağıtımı, tedarikçi seçimi, kampanya değişikliği veya proje kapsam daraltması gibi elinizdeki kısıtlı veriyi hızla düzenleyip 2–3 senaryoyu kıyasladığınız bir kararınızı anlatın.',
    strongExample: {
      situation:
        'Bölgesel dağıtım planlamasında çalışırken bir ana taşıyıcının greve gitmesiyle 240 siparişin ertesi gün 3 farklı şehre ulaşması risk altına girdi; elimizde yalnızca son 14 günlük teslimat verileri vardı ve karar için 2 saatimiz kalmıştı.',
      task:
        'Operasyon koordinasyonunda yer alan uzman olarak, teslimat taahhüdünü korurken bütçe aşımını sınırda tutacak en gerçekçi dağıtım planını seçip yönetime sunmam gerekiyordu.',
      action:
        '240 siparişi sözleşme cezası olan 90 kritik ve 150 standart sipariş olarak ikiye ayırdım. İki alternatif kurdum: tümünü ekspres kuryeyle gönderip maliyeti %15 artırmak ya da 90 kritik siparişi bölgesel yedek taşıyıcıya aktarıp 150 standart siparişe 24 saatlik proaktif bilgilendirme yapmak. 14 günlük gecikme toleransı verisiyle ikinci seçeneğin risk/maliyet dengesinin üstün olduğunu gösterip onay aldım.',
      result:
        '90 kritik siparişin tamamı (%100) zamanında teslim edildi, toplam 240 siparişte zamanında teslimat %96\'da tutuldu ve beklenmedik maliyet artışı öngörülen %15 yerine %4\'te kaldı.',
      competencyTie:
        'Bu karar, İşime Liderlik boyutundaki Karar Verme yetkinliğinin objektif bakış açısı, risk değerlendirme ve alternatif üretme adımlarını bire bir örneklendiriyor.',
    },
    weakTrap:
      'Kararı nasıl verdiğini değil sadece "yöneticiye sordum o karar verdi" demek veya eldeki veriyi ve vazgeçilen alternatifi açıklamamak.',
  },
  {
    id: 'star-04',
    dimensionId: 'isime',
    dimensionLabel: 'İşime Liderlik',
    competencyName: 'Teknolojiye Uyum ve Dijitalleşme — Dijital Araçlarla Süreç İyileştirme',
    linkedGeneralCompetencyId: 'analitik-dusunme',
    question:
      'Manuel, yavaş veya hataya açık yürüyen bir iş sürecini dijital bir araç ya da yeni bir veri akışıyla nasıl dönüştürdünüz ve ekibin uyumunu nasıl sağladınız?',
    questionEn:
      'Share an example of how you used a digital tool or data workflow to improve a manual, error-prone process and drove team adoption.',
    whyAsked:
      'Teknolojik okuryazarlık, güncel araçları iş problemine uyarlama ve dijital dönüşümde ekibi geride bırakmadan adapte etme gücünü test eder.',
    nonOpsTip:
      'Yazılımcı olmanız gerekmez; paylaşılan bir takip panosu, otomatik doğrulamalı tablo, form-akış otomasyonu veya mevcut ERP/CRM aracının kullanılmayan bir özelliğini devreye almanız çok güçlü bir örnektir.',
    strongExample: {
      situation:
        '8 kişilik proje destek ekibimizde haftalık vardiya ve görev raporları e-posta ekindeki dağınık Excel dosyalarıyla birleştiriliyordu; her hafta ortalama 6 saat manuel kopyalama yapılıyor ve veri aktarım hata oranı %9\'u buluyordu.',
      task:
        'Ekibin raporlama yükünü azaltmak, veri hatalarını aşağı çekmek ve dijital araca direnç gösteren arkadaşların da rahatça kullanacağı tek bir akış kurmak benim sorumluluğumdaydı.',
      action:
        'Ek maliyet çıkarmadan mevcut kurumsal bulut tablosu ve form arayüzüyle zorunlu alan doğrulamalı tek bir giriş ekranı kurdum. Kişisel verilerin paylaşılmaması için erişim yetkilerini rol bazlı kısıtladım. En kritik adım olarak, 8 ekip arkadaşımla 15\'er dakikalık uygulamalı deneme yapıp ilk 2 haftada gelen 4 geri bildirime göre arayüzü sadeleştirdim.',
      result:
        '3 hafta sonunda ekibin %100\'ü yeni sisteme geçti; haftalık manuel birleştirme süresi 6 saatten 1,5 saate (4,5 saat tasarruf) indi ve veri hata oranı %9\'dan %1,2\'ye düştü.',
      competencyTie:
        'İşime Liderlik boyutundaki Teknolojiye Uyum ve Dijitalleşme ile Analitik Yaklaşım yetkinliklerini, dijital güvenlik ve kullanıcı adaptasyonuyla birleştirerek uyguladım.',
    },
    weakTrap:
      'Sadece kullandığı aracın adını sayıp iş sonucunu söylememek ya da aracı tek başına kurup ekibin neden ve nasıl adapte olduğunu atlamak.',
  },
  {
    id: 'star-05',
    dimensionId: 'isime',
    dimensionLabel: 'İşime Liderlik',
    competencyName: 'Planlama & Süreç Odaklılık — Çoklu Görev ve Kaynak Yönetimi',
    linkedGeneralCompetencyId: 'planlama-onceliklendirme',
    question:
      'Aynı zaman dilimine yığılan çakışan işler ve beklenmedik bir kaynak/ekip kaybı karşısında önceliklendirmeyi nasıl yaptınız?',
    questionEn:
      'Describe a time when multiple urgent deadlines collided while your team lost key capacity. How did you reprioritize and allocate resources?',
    whyAsked:
      'Sabit saatleri ayırma, sayısal kaynak hesabı, doğru delegasyon ve tarihli erteleme becerisini (in-basket mantığının gerçek yaşam karşılığını) ölçer.',
    nonOpsTip:
      'Operasyon vardiya yönetimi yapmadıysanız sınav/proje teslim haftası, yoğun dönem kampanyası veya ekip arkadaşının hastalanmasıyla devraldığınız iş yükünü rakamlarla anlatın; neyi neden ertelediğinizi mutlaka söyleyin.',
    strongExample: {
      situation:
        '5 kişilik müşteri operasyonları ekibinde yoğun ay sonu kapanışından 48 saat önce 2 arkadaşımız ani sağlık raporu aldı ve elimizde 3 iş birikti: zorunlu uyum denetimi dosyası, büyük bir kurumsal müşteri sunumu ve 1 hafta sonu olan rutin iç bülten.',
      task:
        'Kalan 3 kişiyle iki kritik teslimatı eksiksiz yetiştirmek, ekip tükenmesini önlemek ve gerçek önceliği düşük işi kontrollü biçimde ertelemek benim görevimdi.',
      action:
        'Önce sabit saatleri masaya koydum: denetim dosyası 24 saat sonra, müşteri sunumu 40 saat sonraydı. "Acil" ibaresiyle gelen iç bültenin gerçek teslim tarihinin 5 gün sonra olduğunu teyit edip gönderene net tarih vererek 3 gün erteledim. Kalan 3 kişi arasında yetkinliğe göre net görev dağılımı yaptım: bir arkadaşa denetim tablolarını (yarın 11:00\'e kadar), diğerine müşteri sunumu taslağını (yarın 15:00\'e kadar) verdim; ben de kalite kontrol ve eksik veri tamamlamayı üstlendim.',
      result:
        'Her iki kritik teslimat %100 zamanında ve revizyonsuz tamamlandı; ertelenen iç bülten söz verilen tarihte teslim edildi ve kalan 3 kişi fazla mesaiyi 1 saatin altında tuttu.',
      competencyTie:
        'İşime Liderlik boyutundaki Planlama yetkinliğinde önceliklendirme, kaynak yönetimi ve alternatif plan oluşturma kasımı doğrudan sergiledim.',
    },
    weakTrap:
      '"Hepsini aynı anda kendim yapıp gece sabahladım" demek; bu cevap planlama ve delegasyon yerine kaynak yönetememe sinyali verir.',
  },
  {
    id: 'star-06',
    dimensionId: 'iliskilerime',
    dimensionLabel: 'İlişkilerime Liderlik',
    competencyName: 'Etkileme ve İkna Etme — Zor Paydaşı Kazan-Kazanla İkna',
    linkedGeneralCompetencyId: 'ikna-paydas-etkileme',
    question:
      'Başlangıçta önerinize veya yeni bir iş kuralına sert biçimde direnen kıdemli bir paydaşı ya da iş ortağını nasıl ikna ettiniz?',
    questionEn:
      'Tell me about a time you persuaded a skeptical or senior stakeholder who strongly resisted your proposal or a necessary process change.',
    whyAsked:
      'Makam gücüne dayanmadan dinleme, karşı tarafın gerçek kaygısını keşfetme, veriyle kazan-kazan zemini kurma ve etki bırakma gücünü değerlendirir.',
    nonOpsTip:
      'Hiyerarşik bir yöneticilik deneyiminiz yoksa özellikle güçlü bir fırsattır: yetki gücü olmadan bir tedarikçiyi, başka bir departmanı, öğretim üyesini veya kıdemli bir meslektaşı pilot önerisi ve veriyle ikna ettiğiniz olayı seçin.',
    strongExample: {
      situation:
        '15 yıllık kıdemli bir bölge distribütörümüz, yeni dijital iade kayıt sistemine geçmeyi "bize fazladan evrak çıkarıyor" diyerek reddediyordu; bu direnç yüzünden bölgedeki iade takibi ortalama 5 iş günü sürüyordu.',
      task:
        'Sözleşme yaptırımına başvurmadan iş ilişkisini koruyarak distribütörün yeni sisteme gönüllü katılımını sağlamam gerekiyordu.',
      action:
        'Önce telefon yerine yüz yüze 30 dakikalık bir görüşme talep edip savunmaya geçmeden endişelerini dinledim; asıl kaygısının depo ekibinin eğitim süresi ve olası hız kaybı olduğunu gördüm. Tüm bölgeye geçmek yerine yalnızca 30 günlük ve 1 depoluk pilot teklif ettim, ilk 3 gün sahada ekiplerine bizzat destek vereceğimi taahhüt ettim ve kazanımı ölçmek için iade kapanış süresini ortak metrik belirledik.',
      result:
        'Pilotun ilk 10 gününde iade işlem süresi 5 iş gününden 2 iş gününe indi, distribütörün bekleme kaynaklı stok yükü %18 azaldı. 30 gün dolmadan kendisi diğer 5 deposu için de geçiş talep etti ve toplam 6 bölgeye yayıldı.',
      competencyTie:
        'İlişkilerime Liderlik boyutundaki Etkileme ve İkna Etme yetkinliğinde dinleyerek direnç kaynağını bulma ve kazan-kazan yaklaşımıyla etki bırakma becerimi ortaya koydum.',
    },
    weakTrap:
      '"Üst yönetime şikâyet edip zorla yaptırdım" veya "uzun uzun ne kadar haklı olduğumu anlattım" demek ikna değil dayatma göstergesidir.',
  },
  {
    id: 'star-07',
    dimensionId: 'iliskilerime',
    dimensionLabel: 'İlişkilerime Liderlik',
    competencyName: 'Etkili İletişim ve İşbirliği — Kültürel Çeviklik ve Temsiliyet',
    linkedGeneralCompetencyId: 'etkili-iletisim',
    question:
      'Farklı kültürel alışkanlıklara, iletişim tarzlarına veya çalışma disiplinlerine sahip kişilerle yürütülen bir işte yanlış anlaşılmayı nasıl yönetip ortak zemin kurdunuz?',
    questionEn:
      'Give an example of working across different cultural backgrounds or communication styles where a misunderstanding arose, and how you built common ground.',
    whyAsked:
      'Yurt dışı istasyon ve uluslararası paydaş temsiliyeti için kritik olan kültürel çeviklik, yargılamadan aktif dinleme ve açık iletişim becerisini ölçer.',
    nonOpsTip:
      'Yurt dışında çalışmadıysanız farklı şehir/sektör kültürlerinden gelen paydaşlar, uluslararası değişim programı, yabancı müşteriler veya çok disiplinli (teknik vs. ticari) ekipler arasındaki iletişim tarzı farkını başarıyla yönettiğiniz olayı kullanın.',
    strongExample: {
      situation:
        '3 farklı ülkeden 9 kişilik karma bir proje ekibinde, iki farklı zaman dilimi ve iletişim tarzı (bir grubun çok doğrudan eleştirisi, diğer grubun dolaylı "evet" deyip çekinceyi söylememesi) yüzünden 2. haftada teslimat beklentileri karıştı ve toplantılarda gerginlik oluştu.',
      task:
        'Proje koordinasyon sorumlusu olarak iki tarafı da kırmadan kültürel tarz farkını görünür kılmak ve kalan 6 haftalık fazı tek standartta yürütmek benim görevimdi.',
      action:
        'Taraf tutmadan her iki alt grupla ayrı ayrı 15\'er dakikalık görüşmeler yapıp niyetlerin aynı ancak geri bildirim tarzlarının farklı olduğunu netleştirdim. Ekip onayına tek bir çalışma kuralı sundum: her toplantı sonunda 20 dakikalık net eylem özeti, yazılı "kim-ne-ne zaman" teyidi ve çekincelerin yazılı olarak da paylaşılabilmesi.',
      result:
        'Yanlış anlamadan doğan revizyonlar tamamen durdu; 9 kişilik ekip kalan 6 haftalık fazda tüm kilometre taşlarını 0 gecikmeyle teslim etti ve kapanış değerlendirmesinde iletişim puanı 3,2\'den 4,6\'ya yükseldi.',
      competencyTie:
        'İlişkilerime Liderlik boyutundaki Etkili İletişim ve İşbirliği yetkinliğinin kültürel çeviklik, aktif dinleme ve yapıcı yaklaşım unsurlarını somut bir çalışma standardına dönüştürdüm.',
    },
    weakTrap:
      'Farklı kültürü veya karşı tarafı "onlar zaten çok katı / çok yavaş" diye etiketlemek kültürel çeviklik açısından ciddi eksi puandır.',
  },
  {
    id: 'star-08',
    dimensionId: 'iliskilerime',
    dimensionLabel: 'İlişkilerime Liderlik',
    competencyName: 'Etkili İletişim ve İşbirliği — Ekip Geliştirme ve Güçlendirme',
    linkedGeneralCompetencyId: 'ekip-yonetimi-gelistirme',
    question:
      'Potansiyeli olan ancak deneyimi veya özgüveni henüz yeterli olmayan bir ekip arkadaşınızın sorumluluk alıp gelişmesini nasıl sağladınız?',
    questionEn:
      'Tell me about a time you coached or empowered a less experienced colleague so they could take ownership and grow into stronger performance.',
    whyAsked:
      'Mikro yönetim yerine kademeli delegasyon, yapıcı geri bildirim ve sorumluluğu karşı tarafta bırakma (ekip geliştirme) yaklaşımını ölçer.',
    nonOpsTip:
      'Resmi yöneticilik unvanınız yoksa yeni işe başlayan bir arkadaşa mentorluk, stajyer yönlendirme veya ekip içinde zorlanan bir meslektaşa kademeli bilgi aktarımı yaptığınız somut örneği kullanın; işin kontrolünü devretmeyi nasıl başardığınızı gösterin.',
    strongExample: {
      situation:
        'Ekibimize yeni katılan uzman yardımcısı arkadaşımız, hata yapma korkusuyla en küçük müşteri raporlarında bile sürekli onay istiyor, bu da hem kendi öğrenmesini yavaşlatıyor hem de ekibin iş akışını tıkıyordu.',
      task:
        'Onu kırıcı biçimde eleştirmeden ve işi elinden almadan 1 ay içinde standart raporları bağımsız yönetebilir hale getirmem gerekiyordu.',
      action:
        'Kendisiyle açık bir beklenti görüşmesi yapıp 4 haftalık kademeli bir gelişim planı kurduk: 1. hafta birlikte hazırlık, 2. hafta onun hazırlayıp benim sadece kritik 3 noktayı kontrol etmem, 3. ve 4. haftalarda bağımsız gönderim + her Cuma 15 dakikalık yapıcı geri bildirim. Her görüşmede önce kendi gözlemini sorup çözümü onun bulmasını teşvik ettim.',
      result:
        '4 haftanın sonunda standart haftalık raporları tek başına ve 0 revizyonla teslim etmeye başladı; 2. ay sonunda ekip raporlama kapasitemiz %25 arttı ve arkadaşımız yeni bir müşteri hesabının sorumluluğunu üstlendi.',
      competencyTie:
        'İlişkilerime Liderlik ve Gelişim Zihniyeti ekseninde gelişim odaklı geri bildirim ve sorumluluk devriyle sürdürülebilir ekip gücü oluşturdum.',
    },
    weakTrap:
      '"Hata yapmasın diye işin zor kısmını hep kendim yaptım" demek geliştirme değil mikro yönetim örneğidir.',
  },
  {
    id: 'star-09',
    dimensionId: 'kendime',
    dimensionLabel: 'Kendime Liderlik',
    competencyName: 'Gelişim Zihniyeti — Hata Sahiplenme ve Somut Uygulamaya Dönüştürme',
    linkedGeneralCompetencyId: 'degisim-yonetimi-uyum',
    question:
      'Sorumluluğunuzdaki bir işte önemli bir hata yaptığınızda bunu nasıl sahiplendiniz ve aynı hatanın tekrarlanmaması için hangi somut uygulamayı hayata geçirdiniz?',
    questionEn:
      'Tell me about a meaningful mistake you made in your work. How did you take ownership of it, and what concrete practice did you put in place to prevent it from happening again?',
    whyAsked:
      'Öz farkındalık, savunmasız hesap verebilirlik, deneyimlerden öğrenme ve hatayı yalnızca sözde değil kalıcı bir süreç iyileştirmesine dönüştürme kapasitesini ölçer.',
    nonOpsTip:
      '"Çok mükemmeliyetçiyim" gibi sahte zayıflıklar yerine gerçekten yaptığınız ama yönetilebilir bir hatayı seçin; tüm odak noktanızın %70\'i hatayı nasıl sahiplenip hangi somut kontrol mekanizmasını kurduğunuz olsun.',
    strongExample: {
      situation:
        '350 katılımcılı kurumsal bir eğitim duyurusunu yönetirken, son dakika yapılan saat değişikliğini takvim linkine güncellemeden e-postayı gönderdim; hata ilk kayıt yanıtlarıyla 12 dakika içinde ortaya çıktı.',
      task:
        'Katılımcı karmaşasını büyümeden durdurmak, yöneticime ve paydaşlara şeffaf bilgi vermek ve bu tür son dakika gönderim hatalarını sistemik olarak ortadan kaldırmak benim sorumluluğumdu.',
      action:
        'Hiç bahane üretmeden 5 dakika içinde yöneticime hatayı ve çözüm planımı bildirdim; 30 dakika içinde 350 kişiye açık, sade bir düzeltme ve doğru takvim bağlantısı gönderdim. Ertesi gün ekibimiz için 5 maddelik bir "çift göz ön kontrol listesi" (tarih, saat dilimi, link testi, test gönderimi, ikinci onay) oluşturup tüm toplu iletişimlerde zorunlu kıldık.',
      result:
        '350 katılımcının %97\'si doğru saatte oturuma katıldı, hiçbir şikâyet büyümedi ve 5 maddelik kontrol listesi sayesinde sonraki 14 etkinlikte gönderim hatası 0\'a düştü.',
      competencyTie:
        'Kendime Liderlik boyutundaki Gelişim Zihniyeti yetkinliğinde öz farkındalık ve deneyimden öğrenerek somut süreç iyileştirme yaklaşımımı yansıttım.',
    },
    weakTrap:
      'Hatayı "aslında ekip arkadaşım geç gönderdiği için oldu" diye başkasına yıkmak ya da "bir daha dikkatli olmaya karar verdim" gibi somut uygulaması olmayan bir dersle bitirmek.',
  },
  {
    id: 'star-10',
    dimensionId: 'kendime',
    dimensionLabel: 'Kendime Liderlik',
    competencyName: 'Duygusal Dayanıklılık — Krizde Soğukkanlılık ve Performansı Sürdürme',
    linkedGeneralCompetencyId: 'dayaniklilik-baski-performans',
    question:
      'Yüksek stres, ani bir sistem/operasyon krizi veya yoğun duygusal baskı altında soğukkanlılığınızı koruyup ekibi ve performansı nasıl ayakta tuttunuz?',
    questionEn:
      'Describe a high-pressure crisis or emotionally charged situation where you stayed composed and kept both yourself and the team effective.',
    whyAsked:
      'Stres yönetimi, duygularını yönetme ile soğukkanlılık dengesi ve belirsiz kriz anında panik yerine yapı kurabilme gücünü değerlendirir.',
    nonOpsTip:
      'Havalimanı krizi yaşamamış olmanız engel değil; yıl sonu kapanışı, sistem çökmesi, kritik bir sunum/teslimat aksaklığı veya yoğun müşteri akını sırasında nasıl sakin kalıp ritim kurduğunuzu anlatın.',
    strongExample: {
      situation:
        'Yıl sonu mali kapanış haftasının son gününde saat 13:30\'da merkezi işlem sistemimiz aniden çöktü ve 4 saat boyunca erişilemedi; 11 kişilik ekipte 68 kritik işlemin 18:00\'e kadar yetişmeyeceği paniği başladı ve iki birim arasında sesler yükseldi.',
      task:
        'Süreç koordinasyon sorumlusu olarak önce ekip içi tansiyonu düşürmek, ardından kesinti süresinde 68 kritik işlemin aksamadan yürümesini sağlayacak yedek akışı yönetmek görevimdi.',
      action:
        'Ekibi 5 dakikalığına masada topladım, ses tonumu sakin tutarak durumu netleştirdim ve suçlama tartışmasını durdurdum. 68 işlemi aciliyet sırasına göre 3 alt gruba böldüm, 11 kişiyi ikili takımlara ayırarak onaylı manuel yedek formlarla işlem almaya başlattım ve her 30 dakikada bir 2 dakikalık durum teyidi koydum.',
      result:
        'Sistem 17:30\'da açıldığında yedek kayıtların tamamı hazır olduğu için 68 kritik işlemin %100\'ü saat 18:00 kapanışından önce hatasız sisteme aktarıldı; ekip içi gerilim yerini güçlü işbirliğine bıraktı.',
      competencyTie:
        'Kendime Liderlik boyutundaki Duygusal Dayanıklılık ve Çeviklik/Adaptasyon yetkinliklerinde soğukkanlılık ve karmaşık durumda performansı sürdürme davranışını gösterdim.',
    },
    weakTrap:
      '"Ben hiç stres olmam" demek (gerçekçi değildir) ya da kendi iç dinginliğini korurken ekibi nasıl organize ettiğini anlatmamak.',
  },
  {
    id: 'star-11',
    dimensionId: 'havacilik',
    dimensionLabel: 'Havacılık Yetkinlikleri',
    competencyName: 'Görev Bilinci & Emniyet Kültürü — Hız Baskısında Standarttan Taviz Vermeme',
    linkedGeneralCompetencyId: 'emniyet-kulturu-adil-kultur',
    question:
      'Zaman baskısı veya hedef tutturma acelesiyle bir emniyet, iş güvenliği ya da kritik kalite kuralının esnetilmesi istendiğinde nasıl davrandınız?',
    questionEn:
      'Tell me about a time when time pressure or target demands pushed toward cutting a safety, compliance, or critical quality corner. What did you do?',
    whyAsked:
      'Havacılığın temel taşı olan emniyet kültürü, görev bilinci, baskıya rağmen "dur" diyebilme cesareti ve adil kültür yaklaşımını test eder.',
    nonOpsTip:
      'Havacılık dışı geçmişiniz varsa bunu açıkça söyleyin ve depo/üretim iş güvenliği, gıda/sağlık hijyeni, veri güvenliği, finansal uyum veya kritik kalite kontrol kuralından zaman baskısına rağmen taviz vermediğiniz bir olayı aktarın.',
    strongExample: {
      situation:
        'Büyük bir müşteriye gidecek 120 adet endüstriyel ekipmanın yüklenmesine 90 dakika kala, son kontrol testinde güvenlik sensörü uyarı verdi; satış ekibi sevkiyat gecikmesin diye "küçük sapma, gönderelim sonra bakarız" baskısı yaptı.',
      task:
        'Sevkiyat ve kalite koordinasyonunda görevli olarak hem sahadaki kullanıcı emniyetini hem de müşteri iletişimini riske atmadan doğru kararı uygulamak zorundaydım.',
      action:
        'Sevkiyatı derhal durdurdum ve kuralı gerekçesiyle açıkça anlattım: arızalı sensörün sahada yaralanma riski taşıdığını paylaştım. Teknik ekipten 2 teknisyeni yalnızca bu 120 ürünlük partinin hızlı taramasına yönlendirdim, eş zamanlı olarak müşteriye 35 dakikalık kontrollü gecikmeyi şeffaf biçimde bildirdim.',
      result:
        '35 dakikalık taramada 120 ürün içinde 4 hatalı sensörlü ünite ayrıldı; sağlam 116 ünite güvenle sevk edildi, 4 ünite aynı gün yenilendi ve müşteri şeffaf emniyet duruşumuz için teşekkür yazısı paylaştı.',
      competencyTie:
        'Havacılık yetkinliklerindeki Görev Bilinci ve emniyet kültürünü, hız baskısı altında dahi standarttan taviz vermeyen ve şeffaf iletişim kuran bir yaklaşımla uyguladım.',
    },
    weakTrap:
      '"Sadece bir defalık esnettik ama sonra düzelttik" demek veya durdurma kararı alırken karşı tarafla çatışıp çözüm/iletişim planı üretmemek.',
  },
  {
    id: 'star-12',
    dimensionId: 'havacilik',
    dimensionLabel: 'Havacılık Yetkinlikleri',
    competencyName: 'Durum Farkındalığı & İş Yükü Yönetimi — Erken Sinyal ve Kriz Önleme',
    linkedGeneralCompetencyId: 'durumsal-farkindalik-tem',
    question:
      'Başlangıçta küçük görünen bir operasyonel sinyali erken fark edip büyümeden önlem aldığınız ve ekibi koordine ettiğiniz bir durumu anlatın.',
    questionEn:
      'Share an example of spotting an early operational warning sign that others overlooked and coordinating preventive action before it escalated into a disruption.',
    whyAsked:
      'Havacılıkta kritik olan durum farkındalığı, tehdit-hata öngörüsü, proaktif kaynak kaydırma ve ekip içi iş yükü dengeleme becerisini ölçer.',
    nonOpsTip:
      'Operasyon deneyiminiz yoksa yoğun dönem öncesi talep artışı, tedarik gecikme sinyali, ekip yorgunluğu veya takvim çakışmasını 2–3 gün önceden görüp B planı hazırladığınız bir iş/okul/proje örneğini kullanın; erken öğrenme hızınızı vurgulayın.',
    strongExample: {
      situation:
        'Resmi tatil haftasından 3 gün önce müşteri destek kuyruğundaki ön başvuru kayıtlarının önceki aya göre %40 arttığını, ancak 6 kişilik vardiyanın normal yoğunluğa göre planlandığını fark ettim.',
      task:
        'Henüz kriz başlamadan bekleme sürelerinin patlamasını önleyecek bir kaynak ve süreç B planı oluşturup ekip onayına sunmak istedim.',
      action:
        'Son 48 saatin talep kategorilerini inceleyip çağrıların %65\'inin aynı 5 soruda toplandığını belirledim. Yöneticime iki öneriyle gittim: tatil haftasında 2 çapraz eğitimli destek personelini pik saatlere (10:00–14:00) kaydırmak ve bu 5 soru için tek tıkla paylaşılabilen hızlı yanıt şablonu hazırlamak. Onay sonrası 2 destek arkadaşımıza 30 dakikalık hızlı tazeleme eğitimi verdim.',
      result:
        'Tatil haftasında talep gerçekten %42 arttı; buna rağmen ortalama bekleme süresi öngörülen 11 dakika yerine 3,5 dakikada kaldı ve ilk temasta çözüm oranı %94 olarak gerçekleşti.',
      competencyTie:
        'Havacılık yetkinliklerindeki Durum Farkındalığı, Planlama ve Ekip Çalışması boyutlarını erken sinyal okuma ve B planıyla birleştirerek krizi doğmadan önledim.',
    },
    weakTrap:
      'Sadece "bir sorun olacağını hissettim" deyip hangi somut veriye/sinyale baktığını ve hangi önleyici B planını kurduğunu açıklamamak.',
  },
];

export function buildStarAiPrompt(question: StarQuestion, lang: 'tr' | 'en'): string {
  if (lang === 'en') {
    return [
      'You are an experienced Aviation Assessment Center interviewer conducting a Competency-Based Interview (STAR format).',
      '',
      `Target Dimension & Competency: ${question.dimensionLabel} — ${question.competencyName}`,
      `Interview Question: "${question.questionEn}"`,
      `Why this is asked: ${question.whyAsked}`,
      `Common weak trap to watch for: ${question.weakTrap}`,
      '',
      'YOUR ROLE & RULES:',
      '1. Ask me ONLY this interview question first and wait for my answer. Do not show any model answer yet.',
      '2. After I reply, ask 2 realistic, probing follow-up questions (testing personal ownership, numbers, trade-offs, or lessons learned) one at a time, OR if I say "evaluate now", go straight to feedback.',
      '3. When evaluating my answer, audit these 6 criteria strictly:',
      '   - Pacing & 2-Minute Limit: Estimate spoken length (~220–280 words is ideal for 2 minutes). Flag rambling intros.',
      '   - Concrete Event & STAR Completeness: Did I jump straight into a real event (not general habits) with clear Situation, Task, Action, and Result?',
      '   - Numerical Consistency: Are all numbers (team size, time, percentages, counts) logically consistent from S through R?',
      '   - "I" vs "We" Language: Did I clearly own my individual actions rather than hiding behind "we"?',
      '   - Competency Tie & Honesty: Did I tie the outcome back to the target competency, and if non-ops, did I own it honestly with fast-learning evidence?',
      '   - Trap Check: Did I fall into the common weak trap above?',
      '4. Finish with: (a) Score out of 5 with clear justification, (b) 3 concrete fixes, and (c) a tighter, ~2-minute rewritten version of MY own story (never invent fake numbers).',
    ].join('\n');
  }

  return [
    'Sen deneyimli bir Havacılık Değerlendirme Merkezi (DM) yetkinlik bazlı mülakat değerlendiricisisin.',
    '',
    `Hedef Boyut ve Yetkinlik: ${question.dimensionLabel} — ${question.competencyName}`,
    `Mülakat Sorusu: "${question.question}"`,
    `Neden soruluyor: ${question.whyAsked}`,
    `Dikkat edilecek zayıf cevap tuzağı: ${question.weakTrap}`,
    '',
    'GÖREVİN VE KURALLARIN:',
    '1. Önce bana YALNIZCA yukarıdaki mülakat sorusunu sor ve cevabımı bekle; örnek cevap verme.',
    '2. Cevabımı verdikten sonra, gerçekçi 2 derinleştirici takip sorusu (kişisel rol, rakam tutarlılığı, alternatif karar veya çıkarılan ders üzerine) sor; eğer "şimdi değerlendir" dersem doğrudan geri bildirime geç.',
    '3. Cevabımı şu 6 ölçüt üzerinden acımasız ama yapıcı biçimde denetle:',
    '   - 2 Dakika Süre Kontrolü: Konuşma uzunluğunu tahmin et (~220–280 kelime ideal 2 dakika). Gereksiz giriş veya uzayan kısımları işaretle.',
    '   - Somut Olay & STAR Bütünlüğü: Genel alışkanlık ("ben genelde...") yerine doğrudan somut bir olayla mı girdim? Durum (S), Görev (T), Eylem (A) ve Sonuç (R) eksiksiz mi?',
    '   - Rakam Tutarlılığı: Başta verdiğim ekip sayısı, süre, adet ve yüzdeler sonuçtaki rakamlarla baştan sona tutarlı mı?',
    '   - "Ben" vs "Biz" Dili: Kendi kişisel eylemlerimi "biz yaptık" arkasına saklanmadan net biçimde "ben" diliyle anlattım mı?',
    '   - Yetkinlik Bağlantısı & Şeffaflık: Cevabın sonunda hedef şirket yetkinliğine bağladım mı? Operasyon dışı örnekse bunu saklamadan hızlı öğrenme kanıtıyla mı sundum?',
    '   - Tuzak Kontrolü: Yukarıdaki zayıf cevap tuzağına düştüm mü?',
    '4. Kapanışta şunları ver: (a) 5 üzerinden puan ve gerekçe, (b) 3 somut düzeltme önerisi, (c) BENİM anlattığım hikâyenin uydurma rakam eklemeden sıkılaştırılmış 2 dakikalık revize metni.',
  ].join('\n');
}

export const starProbePatterns: StarProbePattern[] = [
  {
    id: 'SP-01',
    pattern: 'Tam olarak sen ne yaptın? Ekip bağlamından ayırırsak senin bireysel katkın neydi?',
    purpose:
      '"Biz" dilini (We STAR) kırıp ekip başarısının içinden adayın bizzat üstlendiği karar ve eylem kanıtını ayrıştırmak.',
    candidateTip:
      'Ekip bağlamını tek cümlede bırakın; fiilleri hemen "Ben analiz ettim, ben taslağı hazırladım, ben paydaşı ikna ettim" şeklinde bireysel sahiplenmeye çevirin.',
  },
  {
    id: 'SP-02',
    pattern: 'Verdiğin rakamları biraz açar mısın; öncesinde durum tam olarak kaçtı, sonrası nasıl ölçüldü?',
    purpose:
      'Rakam doğrulama yapmak, baştan sona sayısal tutarlılığı test etmek ve etkinin tahmin değil gerçek ölçüm olduğunu doğrulamak.',
    candidateTip:
      'Başlangıç değeri, örneklem büyüklüğü, süre ve bitiş sonucunu tutarlı verin; kesin hatırlamadığınız bir yüzdeyi uydurmak yerine bildiğiniz net veriyi paylaşın.',
  },
  {
    id: 'SP-03',
    pattern: 'Karşı taraf veya ekipten biri önerine itiraz ettiğinde tam olarak ne söyledi ve sen nasıl yanıt verdin?',
    purpose:
      'Karşıt görüş ve itiraz anındaki gerçek diyalogu görmek; adayın savunmaya mı geçtiğini yoksa yapıcı iletişim mi kurduğunu ölçmek.',
    candidateTip:
      '"Yapıcı yaklaştım" gibi sıfatlar yerine somut akışı aktarın: gelen temel itirazı, sorduğunuz soruyu ve sunduğunuz ortak çözüm cümlesini özetleyin.',
  },
  {
    id: 'SP-04',
    pattern: 'Neden özellikle o yolu seçtin? Masadaki diğer seçenekler neydi ve onları hangi gerekçeyle eledin?',
    purpose:
      'Alternatifleri eleme gerekçesini, karar verme kalitesini ve analitik muhakeme derinliğini test etmek.',
    candidateTip:
      'Değerlendirdiğiniz en az iki gerçekçi alternatifi ve seçtiğiniz yolun zaman, risk, maliyet veya kalite açısından üstünlüğünü net kıyaslayın.',
  },
  {
    id: 'SP-05',
    pattern: 'Bu süreçte kendi hatan, geç fark ettiğin bir nokta veya eksik kaldığın bir karar oldu mu?',
    purpose:
      'Başarısızlık ve hata sahiplenme olgunluğunu, savunmacılık düzeyini ve hesap verebilirliği değerlendirmek.',
    candidateTip:
      '"Hiç hatam olmadı" veya suçu dış koşullara atma tuzağına düşmeyin; yönetilebilir bir eksiğinizi bahanesiz kabul edip bundan çıkardığınız kalıcı uygulamayı ekleyin.',
  },
  {
    id: 'SP-06',
    pattern: 'Süre yetmediğinde neyden vazgeçtin? Zaman baskısında hangi ödünleşimi (trade-off) yaptın?',
    purpose:
      'Zaman baskısında önceliklendirme kriterlerini, kritik olanı koruyup düşük etkili işleri erteleme becerisini ölçmek.',
    candidateTip:
      'Her şeyi aynı anda kusursuz yaptığınızı iddia etmeyin; emniyet/kalite gibi taviz verilmez kriterleri koruyup hangi ikincil kapsamı veya toplantıyı ertelediğinizi açıklayın.',
  },
  {
    id: 'SP-07',
    pattern: 'Bu adımı atarken kendi yetki sınırında mıydın, yoksa kimin onayını ne zaman aldın?',
    purpose:
      'Yetki sınırı bilincini, prosedürlere saygıyı ve inisiyatif ile kontrolsüz karar arasındaki dengeyi test etmek.',
    candidateTip:
      'Kendi yetkinizde hızla aldığınız aksiyonlarla üst onay/eskalasyon gerektiren kararları net ayırın; onay alırken sadece sorun değil öneri götürdüğünüzü belirtin.',
  },
  {
    id: 'SP-08',
    pattern: 'En çok direnen paydaş ilk seferde ikna olmasaydı B planın neydi, direnci tam olarak nasıl aştın?',
    purpose:
      'İkna direncini aşma stratejisini, karşı tarafın kaygısını okuma becerisini ve esnek müzakere hazırlığını görmek.',
    candidateTip:
      'Israr etmek yerine direncin arkasındaki kaygıyı nasıl dinlediğinizi ve pilot deneme, kademeli geçiş ya da veri kanıtı gibi düşük riskli adımlarla nasıl güven kurduğunuzu anlatın.',
  },
  {
    id: 'SP-09',
    pattern: 'Aldığın zor geri bildirimden sonra çalışma alışkanlığında somut olarak neyi değiştirdin ve işe yaradığını nasıl anladın?',
    purpose:
      'Geri bildirim sonrası davranış değişikliğinin sözde kalıp kalmadığını ve dış gözlemle doğrulanıp doğrulanmadığını ölçmek.',
    candidateTip:
      '"Daha dikkatli olmaya başladım" yerine koyduğunuz somut kuralı (ör. toplantı başında önce ekibi dinleme) ve birkaç hafta sonra geri bildirimi veren kişiden aldığınız teyidi paylaşın.',
  },
  {
    id: 'SP-10',
    pattern: 'Hedefi tutturmak için kuralı bir defalık esnetmen istenseydi ne yapardın; hız ile emniyet/kalite çakıştığında sınırı nereye koydun?',
    purpose:
      'Emniyet ve kritik standartlar ile operasyonel hız arasındaki ikilemde adayın kırmızı çizgisini ve çözüm üretme kapasitesini test etmek.',
    candidateTip:
      'Standarttan asla taviz vermediğinizi net ifade edin; ancak sadece "hayır" deyip durmadığınızı, hızlı tarama/alternatif plan ve şeffaf paydaş iletişimiyle süreci nasıl yönettiğinizi gösterin.',
  },
  {
    id: 'SP-11',
    pattern: 'Farklı kuşaktan, deneyim düzeyinden veya çalışma kültüründen kişiler bu durumda nasıl tepki verdi; ortak dili nasıl kurdun?',
    purpose:
      'Kültürel ve kuşak farkı yönetimini, kapsayıcı liderliği ve farklı çalışma tarzlarını ortak hedefe hizalama becerisini ölçmek.',
    candidateTip:
      'Genelleme yapmadan somut tarz farkını (ör. hızlı dijital iletişim vs. detaylı yüz yüze teyit) tanımlayın; tarafları etiketlemeden ortak çalışma kuralı ve rol dengesi kurduğunuzu anlatın.',
  },
  {
    id: 'SP-12',
    pattern: 'O anlık sorunu çözmek dışında, aynı kök nedenin bir ay sonra tekrar etmemesi için hangi kalıcı önlemi aldın?',
    purpose:
      'Tekrarlanan kök neden önleme yaklaşımını; yangın söndürme ile sistemik problem çözme arasındaki farkı ayırt etmek.',
    candidateTip:
      'Anlık kurtarmayı kısa tutun; kök nedeni hangi veriyle doğruladığınızı ve tekrarı önleyen kontrol listesi, doğrulama kuralı veya süreç değişikliğini öne çıkarın.',
  },
  {
    id: 'SP-13',
    pattern: 'Karar anında hangi veriler eksikti? Belirsizliği yönetmek için hangi varsayımları kurdun ve riski nasıl sınırladın?',
    purpose:
      'Belirsiz veride karar alma cesaretini, analiz felcine düşmeden en kritik göstergelere odaklanma ve risk sınırlandırma yetkinliğini ölçmek.',
    candidateTip:
      'Hangi verinin eksik olduğunu şeffafça söyleyin; karar için baktığınız en kritik 2–3 veriyi, hızlı doğrulama kaynağınızı ve olası yan etkiyi sınırlayan geri dönüş planınızı belirtin.',
  },
  {
    id: 'SP-14',
    pattern: 'Kurduğun bu iyileştirme veya yeni düzen senden sonra da yaşamaya devam etti mi, ekip bunu nasıl sahiplendi?',
    purpose:
      'Süreç iyileştirmenin kalıcılığını, kişiye bağımlı kalmadan standartlaşma ve kurumsal sahiplenme düzeyini test etmek.',
    candidateTip:
      'Çözümü yazılı şablona, kısa rehbere, eğitim/oryantasyon adımına veya düzenli takip ritmine nasıl bağladığınızı ve sonraki aylardaki kullanım oranını paylaşın.',
  },
  {
    id: 'SP-15',
    pattern: 'Ortamın en gergin olduğu o dakikada senin sakin kaldığını ekiptekiler veya müşteri hangi davranışından anladı?',
    purpose:
      'Krizde soğukkanlılık kanıtını soyut iddiadan ("sakindim") çıkarıp gözlemlenebilir davranışa ve ekip üzerindeki etkiye indirgemek.',
    candidateTip:
      '"Ben hiç stres olmam" demeyin; ses tonunuzu düşürmek, kısa bir mola/toplanma almak, suçlamayı kesip görevleri 3 net adıma bölmek gibi gözlemlenebilir davranışları anlatın.',
  },
  {
    id: 'SP-16',
    pattern: 'Aynı olayla bugün tekrar karşılaşsan, elindeki bugünkü deneyimle hangi adımı farklı yapardın?',
    purpose:
      'Öz farkındalığı, deneyimi yeni bağlama aktarma (öğrenme çevikliği) kapasitesini ve sürekli gelişim zihniyetini ölçmek.',
    candidateTip:
      '"Hiçbir şeyi farklı yapmazdım" demeyin; daha erken paydaş hizalaması veya ön pilot gibi gerçekçi bir geliştirme noktası söyleyip bunu sonraki bir işte nasıl uyguladığınızı ekleyin.',
  },
];

export const starImprovementQuestions: StarImprovementQuestion[] = [
  {
    id: 'SI-01',
    question: 'Mevcut işinde veya önceki rolünde verimsiz olduğunu fark edip iyileştirdiğin en önemli süreç hangisiydi?',
    probes: [
      'Verimsizliği tam olarak hangi somut veri veya gözlemle tespit ettin?',
      'İyileştirme öncesi ve sonrası arasındaki ölçülebilir fark ne oldu?',
    ],
    lookFor:
      'Talimat beklemeden verimsizliği fark etme, veriyle kanıtlama, net bireysel eylem ve öncesi/sonrası ölçülebilir sonuç.',
  },
  {
    id: 'SI-02',
    question: 'Herkesin "zaten hep böyle yapılır" dediği bir alışkanlığı sorgulayıp değiştirdiğin bir durumu anlatır mısın?',
    probes: [
      'Statükoyu değiştirmeye çalışırken kimlerden ve hangi gerekçeyle direnç gördün?',
      'Yeni uygulamanın eski alışkanlığa dönmeden kalıcı olmasını nasıl sağladın?',
    ],
    lookFor:
      'Statükoyu yapıcı biçimde sorgulama cesareti, direnci veri ve empatiyle aşma, değişikliği standartlaştırma.',
  },
  {
    id: 'SI-03',
    question: 'Maliyet veya zaman tasarrufu sağlayan somut bir süreç iyileştirmeni anlatır mısın?',
    probes: [
      'Elde ettiğin zaman veya maliyet tasarrufunu tam olarak nasıl hesapladın?',
      'Bu hızlanma veya tasarruf, kalite ya da emniyet standardını nasıl etkiledi?',
    ],
    lookFor:
      'Operasyonel ve ticari farkındalık, doğrulanabilir hesaplama mantığı ve verimlilik-kalite dengesini koruma.',
  },
  {
    id: 'SI-04',
    question: 'Hata oranını veya tekrar iş (rework) miktarını kalıcı olarak düşürdüğün bir çalışmanı paylaşır mısın?',
    probes: [
      'Önceki geçici çözümler neden işe yaramamıştı ve gerçek kök nedeni nasıl buldun?',
      'Değişiklikten sonraki aylarda hata oranının kalıcı düştüğünü nasıl doğruladın?',
    ],
    lookFor:
      'Semptom yerine kök nedene inme, tek seferlik düzeltme yerine kalıcı ön kontrol mekanizması kurma ve takip ölçümü.',
  },
  {
    id: 'SI-05',
    question: 'Manuel yürütülen bir işi standartlaştırdığın, dijitalleştirdiğin veya otomatikleştirdiğin bir örneği anlat.',
    probes: [
      'Çözümü tasarlarken hangi alternatif araç veya yöntemleri değerlendirip eledin?',
      'Ekibin yeni şablona veya dijital araca geçişini ve kullanımını nasıl yönettin?',
    ],
    lookFor:
      'Pratik dijital/araç okuryazarlığı, karmaşık olmayan uygulanabilir çözüm seçimi ve ekip adaptasyonunu yönetme.',
  },
  {
    id: 'SI-06',
    question: 'İç veya dış müşteri bekleme süresini ya da memnuniyetsizliğini azalttığın bir süreç geliştirmesini anlatır mısın?',
    probes: [
      'Müşteri yolculuğundaki en büyük darboğaz hangi adımdı ve bunu nasıl doğruladın?',
      'Değişiklik sonrası müşteriden veya ilgili birimden nasıl bir geri bildirim aldın?',
    ],
    lookFor:
      'Müşteri perspektifinden süreç haritalama, kök darboğazı kaldırma ve doğrudan deneyim puanı/bekleme süresi iyileşmesi.',
  },
  {
    id: 'SI-07',
    question: 'Başka bir departmanla ortak yürütülen ve aksayan bir iş akışını nasıl iyileştirdin?',
    probes: [
      'Diğer birimin kendi önceliklerini anlayıp onları değişikliğe nasıl ikna ettin?',
      'Yeni iş akışında teslim noktaları ve sorumluluk sınırlarını nasıl netleştirdin?',
    ],
    lookFor:
      'Siloları aşan çapraz fonksiyonlu iş birliği, ortak hedef dili kurma ve net rol/teslim sınırı tanımlama.',
  },
  {
    id: 'SI-08',
    question: 'Küçük ama yüksek etkili (hızlı kazanım / quick win) bir iyileştirme örneği verebilir misin?',
    probes: [
      'Diğerlerinin gözden kaçırdığı bu hızlı kazanım fırsatını nasıl fark ettin?',
      'Uygulamaya alma süresi ne kadardı ve kısa vadede hangi somut etkiyi yarattı?',
    ],
    lookFor:
      'Sürekli iyileştirme refleksi, pratiklik ve düşük efor/sıfır bürokrasi ile yüksek operasyonel değer üretme.',
  },
  {
    id: 'SI-09',
    question: 'Önerdiğin ama ilk seferde onay almayan veya başarısız olan bir iyileştirme fikrini anlatır mısın?',
    probes: [
      'Fikrin ilk aşamada neden kabul görmedi veya sahada neden beklendiği gibi çalışmadı?',
      'Bu deneyimden sonra yaklaşımını nasıl revize ettin ya da hangi somut dersi çıkardın?',
    ],
    lookFor:
      'Duygusal dayanıklılık, eleştiriyi kişisel algılamadan veriye/pilota dönüştürme ve ikinci denemede öğrenme transferi.',
  },
  {
    id: 'SI-10',
    question: 'Mevcut veya önceki rolünde bugüne kadar yaptığın en büyük iş geliştirme ya da kalıcı yenilik nedir?',
    probes: [
      'Bu çalışmada ekip desteği dışında doğrudan senin bireysel sahipliğin ve kritik kararın neydi?',
      'Senden sonra da aynı kalitede işlemesi için hangi dokümantasyon veya takip ritmini bıraktın?',
    ],
    lookFor:
      'Yüksek etki alanı, abartısız ve net bireysel katkı kanıtı ile kurumsal sürdürülebilirlik odağı.',
  },
  {
    id: 'SI-11',
    question: 'Raporlama, takip veya erken uyarı mekanizmalarında yaptığın bir iyileştirmeyi anlatır mısın?',
    probes: [
      'Eski takip düzeninde hangi kritik bilgi eksikti veya geç görülüyordu?',
      'Kurduğun yeni mekanizma hangi operasyonel kararın daha erken ve doğru alınmasını sağladı?',
    ],
    lookFor:
      'Veri odaklı yönetim alışkanlığı, gürültü yerine kritik göstergelere odaklanma ve karar kalitesine somut katkı.',
  },
  {
    id: 'SI-12',
    question: 'Ekibin günlük rutininde zaman kaybettiren bir darboğazı nasıl tespit edip çözdün?',
    probes: [
      'Ekip arkadaşlarının saha görüşünü ve itirazlarını çözüm tasarımına nasıl dahil ettin?',
      'Çözüm sonrası haftalık veya aylık kaç saatlik kapasite kazanımı elde ettiniz?',
    ],
    lookFor:
      'Katılımcı problem çözme, masabaşı varsayım yerine saha gözlemi ve ekibe dönen ölçülebilir kapasite artışı.',
  },
  {
    id: 'SI-13',
    question: 'Bir emniyet, iş güvenliği, kalite veya uyum (compliance) riskini azaltmak için değiştirdiğin bir süreci anlat.',
    probes: [
      'Risk henüz bir olaya dönüşmeden sinyali ilk nasıl fark ettin?',
      'Eklediğin yeni kontrol adımının günlük operasyonu gereksiz yere yavaşlatmamasını nasıl sağladın?',
    ],
    lookFor:
      'Proaktif emniyet ve risk bilinci, önleyici kontrol tasarımı ile operasyonel akışkanlık arasında dengeli çözüm.',
  },
  {
    id: 'SI-14',
    question: 'Kısıtlı bütçe veya sıfır ek maliyetle gerçekleştirdiğin bir süreç iyileştirmesi var mı?',
    probes: [
      'Ek kaynak veya yeni yazılım olmadan mevcut araç ve yetkinlikleri nasıl farklı değerlendirdin?',
      'Elde ettiğin sonuç başlangıçtaki beklentini karşıladı mı, hangi kısıtlarla kaldın?',
    ],
    lookFor:
      'Kaynak verimliliği, mazeret üretmek yerine eldeki imkânlarla yaratıcı çözüm geliştirme ve gerçekçi sonuç değerlendirmesi.',
  },
  {
    id: 'SI-15',
    question: 'Şu anki işinde yarın yetkin olsa ilk değiştireceğin süreç ne olurdu ve bugüne kadar bunun için ne yaptın?',
    probes: [
      'Bu sürecin bugüne kadar iyileştirilmesinin önündeki gerçek operasyonel veya yapısal engel nedir?',
      'Tam yetkin olmasa bile şimdiye kadar attığın somut bir ön adım veya hazırladığın bir öneri oldu mu?',
    ],
    lookFor:
      'Mevcut işe eleştirel ve yapıcı bakış, gerçekçi kısıt analizi ve sadece teorik konuşmak yerine somut ön inisiyatif kanıtı.',
  },
  {
    id: 'SI-16',
    question: 'Yaptığın bir iyileştirmenin diğer ekiplere veya farklı lokasyonlara yayıldığı bir örnek oldu mu?',
    probes: [
      'Geliştirdiğin çözümü başka ekiplerin de kolayca uygulayabileceği kadar ölçeklenebilir kılan neydi?',
      'Yayılım ve adaptasyon sürecinde diğer ekiplere nasıl destek oldun?',
    ],
    lookFor:
      'Ölçeklenebilir sistem düşüncesi, sade dokümantasyon/eğitim aktarımı ve kendi ekibinin ötesinde kurumsal etki yaratma.',
  },
];
