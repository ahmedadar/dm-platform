# `ikdegerlendirme` → `dm-platform` Kapsamlı İnceleme ve Geri Bildirim Odaklı Entegrasyon Analizi

> **İnceleme kapsamı:** `C:\Users\Ahmed Adar\Desktop\ai\ikdegerlendirme` altındaki iki bağımsız hazırlık sisteminin (**Sistem A:** `index.html`; **Sistem B:** `taurus-ac/`) salt-okunur mühendislik + öğrenme tasarımı analizi ve `dm-platform` (mevcut değerlendirici/İK çekirdeği + `src/data/types.ts` sözleşmesindeki 5 modüllü **Aday Hazırlık** bölümü) ile entegrasyon mimarisi.  
> **İlke:** Local-first, sıfır backend, sıfır API maliyeti, doğrulanabilir veri, gizlilik ve telif güvenliği.

---

## 1. Yönetici Özeti ve Entegrasyon Kararı

`ikdegerlendirme` klasörü tek bir proje değil, iki farklı evrim aşamasını temsil eden **iki bağımsız web uygulamasıdır**:

1. **Sistem A (`ikdegerlendirme/index.html`, 48,9 KB):** Psikometrik ön eleme (kişilik, motivasyon, sayısal/sözel akıl yürütme, dikkat, SJT) ile hafif değerlendirme merkezi tanıtımını (8 e-postalık basit gelen kutusu, 4 kısa koçluk kartı) tek HTML dosyasında birleştiren giriş düzeyi atölye.
2. **Sistem B (`ikdegerlendirme/taurus-ac/`, ~760 KB derlenmiş paket + 829 KB araştırma ham çıktısı):** 30 dk yetkinlik mülakatı + 20+20 dk ekip üyesi etkileşimi + 15+10 dk planlama çalışması + **Yurt Dışı İstasyon Şefi** ilanına özel çok yoğun içerik bankası (122 mülakat sorusu, 26 rol oyunu, 10 çok adımlı kriz simülasyonu, 18 gün planlama senaryosu, 50 soruluk havacılık quizi, 7 sesli AI prompt şablonu) içeren ileri düzey aday hazırlık odası.

### Entegrasyon Karar Özeti (Modül Bazında)

`dm-platform` hâlihazırda güçlü bir değerlendirici/İK çekirdeğine (8 makale, 15 BARS yetkinliği, 7 egzersiz, 7 şablon, 36 terim, 3 hatalı DM vakası, 4 rol vakası, 6 turlu role-play, ORCE/BARS/SBI simülatörleri, Matris/Karar araçları) ve `src/data/types.ts` içinde tanımlanmış 5 modüllü **Aday Hazırlık** mimarisine sahiptir. Bu nedenle iki sistemin ham hâlde kopyalanması yerine **seçici, anonimleştirilmiş ve geri bildirim motoruyla güçlendirilmiş** entegrasyon önerilir:

| Kaynak Sistem / Alt Modül | Mevcut Hacim | `dm-platform` ile Örtüşme | Entegrasyon Oranı | Karar |
| :--- | :--- | :--- | :---: | :--- |
| **Sistem A — Kişilik & Tutarlılık Simülatörü** (`pers`) | 60 madde (6 boyut, 6 tutarlılık çifti, sosyal beğenirlik analizi) | **Yok** (benzersiz) | **%100 (uyarlanarak)** | **Al** — Marka nötrleştirilerek "Psikometrik Tutarlılık Atölyesi" olarak ekle |
| **Sistem A — Durumsal Yargı (SJT)** (`sjt`) | 10 senaryo (en etkili + en az etkili çift seçim, 8 puan/soru) | **Yok** (benzersiz format) | **%90** | **Al** — Geri bildirim gerekçelerini soru bazlı zenginleştirerek ekle |
| **Sistem A — Motivasyon, Akıl Yürütme, Dikkat** (`mot`, `reason`, `att`) | 24 motivasyon + dinamik sayısal + 12 sözel + 55 dikkat çifti | **Yok** | **%40 (opsiyonel)** | **Ertele / Faz C** — DM çekirdeğinin dışında; yalnız "Ön Eleme Testleri" sekmesi istenirse al |
| **Sistem A — Gelen Kutusu, Koçluk, Bulgular, Yetkinlikler** | 8 e-posta, 4 kısa koçluk, 36 Nartio yetkinliği, vendor notları | **Yüksek** (`dm-platform` çok daha derin) | **%10 (yalnız 4 regex fikri)** | **Alma** — `dm-platform` In-Basket ve Role-Play çok üstün; vendor adlarını taşıma |
| **Sistem B — Mülakat + Sıkıştırma (Probing) + "Neyi Geliştirdin?" + Hikâye Bankası** | 52 genel + 70 ilan sorusu, 36 iyileştirme sorusu, 31 probe kalıbı, 17 kavram→hikâye eşlemesi, 6 yuvalı STAR+I bankası | **Kısmi** (`StarQuestion` mevcut ama probe/iyileştirme/hikâye bankası yok) | **%80** | **Kesinlikle Al** — Seçilmiş çekirdek soru seti + probe/iyileştirme kütüphanesi + **yerel STAR+I denetleyicisi** |
| **Sistem B — Ekip Üyesi Rol Oyunu (Genel + Havacılık)** | 12 genel + 14 havacılık = 26 senaryo (gizli bilgiler + 4 tepki kuralı + mevzuat notu) | **Kısmi** (`CandidateRpScenario` şeması birebir uyumlu!) | **%65** | **Seçerek Al** — En güçlü 8–10 senaryoyu (vardiya ültimatomu, emniyet baskısı, SGHA/GHA, kültür çatışması) `CandidateRpScenario` şemasına aktar |
| **Sistem B — Çok Adımlı Kriz Simülatörü** (`job.roleplay.crisis`) | 10 vaka × 4 adım = 40 karar noktası (1–4 puan, sonuç, iyi uygulama, iletişim şablonu) | **Düşük** (turlu RP var ama zaman akışlı `T+0..T+90` kriz motoru yok) | **%85** | **Kesinlikle Al** — En yüksek net yeni değerlerden biri; 4–6 vaka ile başla |
| **Sistem B — Gün Planlama + Kural Motoru** (`plCheck`) | 8 genel + 10 istasyon = 18 senaryo (202 temel + 41 sürpriz iş) + `plCheck()` otomatik kural denetimi | **Orta** (`InbasketScenario` daha zengin ama otomatik kontrol mantığı eklenmeli) | **%70** | **Al + Yükselt** — `plCheck()` motorunu `InbasketScenario` emniyet/yetki/sahte-acil kurallarıyla birleştir; 4–6 seçme senaryo aktar |
| **Sistem B — Havacılık Bilgi, Mevzuat, Süreç, Rötar, Quiz** (`job.knowledge`) | 17 kavram, 19 mevzuat, 14 süreç, 82 terim, 32 rötar kodu, 50 soruluk quiz | **Düşük** (`dm-platform`'da yalnız genel DM sözlüğü var) | **%55 (doğrulama kapısıyla)** | **Seçerek Al** — 50 soruluk quiz ve süreç/sözlük yüksek değerli; **mevzuat maddeleri elle doğrulanmadan** "doğrulanmış" etiketiyle taşınmamalı |
| **Sistem B — Sesli Prompt Üretici** (`VP`) | 7 dinamik rol/mülakat/kriz/planlama prompt şablonu | **Kısmi** (`CandidateRpScenario` içinde `aiPromptTr/En` var) | **%95 (Katman 2'ye evrim)** | **Kesinlikle Al + Genişlet** — Kullanıcının yerel deneme yanıtlarını gömen **Yapılandırılmış AI Geri Bildirim Köprüsü**ne dönüştür |
| **Sistem B — Araştırma Raporları & `research/` Ham Dosyaları** | `reports.js` (A, B, C) + `job.reports` (J1–J4) + 829 KB `.out.md` | **Çakışma/Risk** (`dm-platform` 8 makalesi akademik ve temiz) | **%0** | **Alma** — 43 adet kırılmaya açık `vertexaisearch` URL'si, doğrulanmamış AI öz-etiketleri, forum anekdotları ve kurum/vendor izleri içeriyor |

> **Özet Karar:** Sistem A'nın yaklaşık **%25–30'u** (psikometrik tutarlılık + SJT + regex fikri), Sistem B'nin ise **mimari fikirlerinin %85'i ve küratörlü veri hacminin %55–65'i** `dm-platform`'a entegre edilmeye değerdir. Ham dosya kopyalaması (özellikle 468 KB `job.js` ve `reports.js` yığını) yapılmamalıdır.

---

## 2. Sistem A (`ikdegerlendirme/index.html`) Envanteri

Tek dosyalı (`48.971 B`, `333` satır), harici bağımlılıksız, hash-tabanlı (`window.onhashchange`) bir vanilla JS uygulamasıdır. Tüm kalıcı veriler `localStorage`'da `dm_` önekiyle (`dm_plan`, `dm_comp`, `dm_log`) ve bellek içi yedek `mem` nesnesiyle tutulur.

### 2.1 Sekme ve Veri Envanteri (12 Sekme)

| Sekme ID | Başlık | İçerik / Veri Hacmi | Zamanlayıcı | Mevcut Skorlama / Geri Bildirim |
| :--- | :--- | :--- | :---: | :--- |
| `home` | Başlangıç | Süreç özeti + dürüstlük uyarısı (özgün alıştırma maddeleri notu) | Yok | Yok |
| `found` | Bulgular | Nartio/Psylabs + Taurus/DDI açık kaynak tarama özeti + 8 dış URL | Yok | Yok |
| `plan` | Çalışma Planı | 9 adımlı 7 günlük checklist + kişilik/DM strateji listesi | Yok | Checkbox ilerleme (`dm_plan`) |
| `pers` | Nartio: Kişilik | **60 madde** (6 boyut `E,C,S,A,O,H` × 10 madde), ters kodlama (`r=1`), **6 tutarlılık çifti** (`e1,c1,s1,a1,o1,h1`), 5'li Likert | 5 dk (opsiyonel) | Boyut ortalaması (/5) + **çift tutarsızlık sayısı** (`|a0-a1| >= 3`) + uç yanıt % + "Tamamen katılıyorum" sosyal beğenirlik uyarısı (`> %40`) |
| `mot` | Motivasyon | **24 madde** (6 değer boyutu × 4 madde), 1–5 Likert | Yok | Boyut ortalaması sıralaması + kısa mülakat yorum ipucu |
| `reason` | Akıl Yürütme | **Sayısal:** 4 şablonla dinamik üretilen 10 soru (`genNum()`); **Sözel:** 3 metin × 4 = **12 ifade** (`D`/`Y`/`?`) | Sayısal: 4 dk | Sayısal: toplam `x/10`; Sözel: ifade bazında anlık Doğru/Yanlış + genel kural hatırlatması |
| `att` | Dikkat | **55 çift** (`genPair()`, 6–9 karakter alfanümerik, 1 karakter farkı) | 7 dk | Doğru/yanıtlanan oranı + `%90` altı hız uyarısı |
| `sjt` | Durumsal Yargı | **10 yönetsel senaryo** (10 ayrı yetkinlik), her soruda 4 seçenek (etkililik 1–4) | Yok | Çift seçimli puanlama: `best + (5 - worst)` = **8 puan/soru**, en etkili seçenek gösterimi + yetkinlik bazlı çubuk grafik |
| `inbox` | Gelen Kutusu | **8 e-posta** (`MAILS`), 3 öncelik düzeyi (`PRI`), 5 eylem (`ACT`) + 1 isteğe bağlı yazılı yanıt | 15 dk | `16` puan (öncelik+eylem eşleşmesi), e-posta bazlı gerekçe tablosu + **4 regex kuralıyla otomatik yazılı yanıt kontrolü** |
| `coach` | Koçluk Rol Oyunu | **4 kısa senaryo** (`ROLES`) + 7 adımlı genel koçluk checklisti (`STEPS`) | 8 dk | Öz-değerlendirme skoru (`n/7`) + `<5` uyarısı |
| `comp` | Yetkinlikler | **36 Nartio yetkinliği** (4 grup × 9) + 12 DDI etiketi | Yok | 1–5 öz-puanlama + otomatik **en zayıf 5 yetkinlik** listesi |
| `prog` | İlerleme | `dm_log` kayıtları | Yok | Modül bazında deneme sayısı, son skor, en iyi skor çubuğu |

### 2.2 Güçlü Yönler ve Sınırlılıklar

* **Güçlü Yönler:**
  * **Tutarlılık ve Sosyal Beğenirlik Motoru (`persFinish()`, satır 208–224):** Psikometrik envanterlerde "doğru cevap" yerine **iç tutarlılık** (ters kodlu eşli maddeler arası fark `>= 3`) ve **sosyal beğenirlik sapması** (`5` yanıtı `> %40`) ölçmesi çok değerli ve pedagojik olarak dürüst bir tasarım.
  * **Çift Seçimli SJT (`sjtCheck()`, satır 276–278):** "En etkili" + "En az etkili" birlikte puanlanıyor; gerçek değerlendirme merkezlerindeki SJT formatını doğru yansıtıyor.
  * **Kaba Metin Denetimi Tohumu (`ibCheck()`, satır 294–295):** E-posta yanıtını 4 regex ile (`Karar/eylem net`, `Zaman taahhüdü`, `Gerekçe/destek`, `Kibar/profesyonel ton`) yerel olarak taraması, API'siz geri bildirim fikrinin çalışan ilk prototipi.
* **Sınırlılıklar:**
  * **Sığ geri bildirim:** `sjtCheck()` her soru için aynı genel metni basıyor (seçenek bazlı gerekçe yok); `numEnd()` yanlış yapılan soruların çözümünü göstermiyor; `coachDone()` tamamen öz-beyana dayanıyor.
  * **Doğrudan marka/vendor bağımlılığı:** Başlık, `found` ve `comp` sekmeleri Nartio/Psylabs (16 geçiş) ve Taurus/TAG/DDI (33 geçiş) etrafında kurgulanmış.
  * **Hafif DM egzersizleri:** 8 e-postalık gelen kutusunda zaman çakışması matematiği, yetki sınırı, sahte acil tuzağı veya kadro hesabı yok.

---

## 3. Sistem B (`ikdegerlendirme/taurus-ac/`) Envanteri

### 3.1 Mimari ve Derleme Hattı

Sistem B, veri-kod ayrımı olan daha olgun bir yapıya sahiptir:
* **`index.html` (4,5 KB):** İskelet + CSS + 5 adet `<script src="data/*.js">` + `app.js`.
* **`app.js` (49,8 KB, 338 satır):** `window.DATA` üzerinden genel veriler (`interview`, `roleplay`, `planning`, `reports`) ile ilana özel verileri (`job.*`) birleştirir (`INT`, `RP`, `PL`, `REP`), `tac_` önekli `localStorage` kullanır. 8 üst sekme: `Program Akışı`, `1 · Mülakat`, `2 · Ekip Üyesi Rol Oyunu`, `3 · Planlama`, `★ İlan: İstasyon Şefi` (8 alt sekme), `Sesli Prompt Üretici`, `Araştırma Raporları`, `Günlük`.
* **`build-data.js` (3,2 KB):** `research/A..C.out.md` ve `research/job/J1..J4.out.md` dosyalarının son ```` ```json ```` bloklarını ayırarak `data/*.js` dosyalarını ve tüm JS'leri gömerek **`taurus-ac.html` (760,6 KB)** tek dosya dağıtımını üretir.

### 3.2 `data/*.js` Dosya Envanteri ve Somut Hacimler

| Dosya | Boyut | İçerik Yapısı ve Doğrulanmış Sayılar |
| :--- | :---: | :--- |
| `data/interview.js` | 57,9 KB | **13 genel yetkinlik × 4 = 52 soru** (her soruda `probes[]`, `lookFor`, `strongAnswerOutline {S,T,A,R}`), **16** "Neyi geliştirdin?" sorusu (`improvementQuestions`), **16** sıkıştırma kalıbı (`probePatterns`: kalıp + amaç + aday ipucu), **10** sık hata (`commonMistakes`). |
| `data/roleplay.js` | 48,9 KB | Etkileşim çerçevesi (`DDI Interaction Essentials`, 5 adım, 5 zaman bütçesi, 8 puanlanan davranış), **7** hazırlık şablonu sorusu (`prepTemplate`), **12 senaryo (`SC-01..SC-12`)**: 1 liman/konteyner terminali, **4 part-time vardiya / ayrılma tehdidi**, perakende, çağrı merkezi, üretim İSG/etik, otel motivasyon, hastane değişim, ofis yetki aşımı, soğuk zincir. Her senaryoda **3 gizli bilgi**, **4 yaklaşım tepkisi** (`ifEmpathetic`, `ifDirective`, `ifVague`, `ifPromisesTooMuch`), **4 iyi sonuç**, **4 tuzak**. |
| `data/planning.js` | 75,5 KB | Yöntem (`5` adım, `6` önceliklendirme kuralı, `4` erteleme gerekçe kalıbı, `6` tuzak, `6` bölümlü 10 dk sunum iskeleti, `6` değerlendirici takip sorusu + iyi cevap), **8 kademeli senaryo (`SC-01..SC-08`, Kolay → Çok Zor)**: toplam **92 temel iş + 19 sürpriz/ek iş**, sabit randevular, kısıtlar, `modelPlan`, `deferred` (telafi planlı), `delegated` (kime+nasıl). |
| `data/reports.js` | 55,7 KB | 3 araştırma raporu: `A` (Mülakat, 23,4 KB — **43 adet `vertexaisearch.cloud.google.com` yönlendirme URL'si**), `B` (Rol oyunu, 14,1 KB, 38 URL), `C` (Planlama, 14,1 KB, 24 URL). Güven etiketleri: toplam 80 `DOĞRULANMIŞ`, 26 `ADAY ANEKDOTU`, 62 `TAHMİN/GENEL UYGULAMA`. |
| `data/job.js` | **468,5 KB** | **Sistem B verisinin %66'sı.** 5 alt alan: <br>• `knowledge`: **17 kavram**, **19 mevzuat/standart** (AB 261, SHY-Yolcu, Montreal, AB 1107, ICAO Annex 9/17/18/19, IATA AHM/IGOM/IOSA/ISAGO/WASG/Res.753, Eurocontrol ATFM/CTOT, EASA (EU) 2025/20–23, SHY-22, GDPR/PNR, yerel iş hukuku), **14 operasyon süreci**, **82 terimlik sözlük**, **32 IATA rötar kodu**, **50 soruluk 6 konulu quiz**.<br>• `interview`: **14 istasyon yetkinliği × 5 = 70 soru**, **20** iyileştirme sorusu, **15** probe kalıbı, **10** sık hata, **8** tanışma sorusu (`icebreakers`), **17** `concept2Story` eşlemesi.<br>• `roleplay`: **14 havacılık rol oyunu (`IR-01..IR-14`)** (her biri `regulatoryNote` + 3–4 gizli bilgi + 4 tepki kuralı; 4'ü part-time vardiya, 2'si emniyet/IGOM/DGR, 1'i GHA/SGHA, 1'i merkez-çevre, 1'i kültür çatışması vb.) + **10 çok adımlı kriz simülatörü (`KR-01..KR-10`, 40 karar adımı)**.<br>• `planning`: `stationSpecific` yöntem eki + **10 istasyon gün planlama senaryosu (`IP-01..IP-10`)** (**110 temel iş + 22 sürpriz iş**).<br>• `reports`: `J1–J4` (~29,4 KB; **0 kaynak URL'si**). |

### 3.3 `research/` Klasörünün Durumu

* 7 araştırma çıktısı (`A/B/C-*.out.md` ve `job/J1..J4-*.out.md`, toplam ~829 KB), 7 `.err.txt` dosyası (hepsinde yalnızca Windows sandbox uyarısı: `--mode auto is not available`) ve 12 üretim promptu (`prompts/` + `job/prompts/`) bulunur.
* **Kritik Doğrulama Bulgusu:** `app.js` satır 264 ve 295'te dürüstçe belirtildiği gibi, bu araştırma çıktıları Gemini agent'ı tarafından üretilmiş ve **yalnızca 2 mevzuat maddesi** (SHY-Yolcu 10 Aralık 2024 değişikliği ve (EU) 2025/20–23 ayrımı) elle doğrulanmıştır. `job.knowledge.regulations` içinde 17 madde `DOĞRULANMIŞ` etiketi taşısa da `job.reports` içinde sıfır URL vardır; bu nedenle doğrudan "kanıtlı bilgi tabanı" olarak taşınmaları `dm-platform`'un kanıt rozeti disiplinini bozar.

### 3.4 Mevcut Geri Bildirim, Skorlama, Zamanlayıcı ve Prompt Mekanizmaları

| Mekanizma | `app.js` Fonksiyonu | Nasıl Çalışıyor? | Eksik / Geliştirilecek Yön |
| :--- | :--- | :--- | :--- |
| **Planlama Kural Denetleyici** | `plCalc()` (176), `plCheck()` (179–194) | Canlı dakika toplamı + 6 otomatik kural: (1) kararsız iş, (2) boş süre aşımı, (3) `önem>=4 && aciliyet>=4` erteleme uyarısı, (4) `<=2 && <=2` bugün yapma uyarısı, (5) ertele/delege/netleştir için boş gerekçe, (6) `canDelegate===false` ihlali. | Puan (0–100) üretmiyor; saat çakışması, yetki aşımı, emniyet önceliği ve sahte "ACİL" tuzağı kontrolü yok. |
| **Çok Adımlı Kriz Simülatörü** | `csStart()`, `csDraw()`, `csPick()` (320–331) | Her adımda gerekçe metin alanı + 4 seçenek (karıştırılmış), seçim sonrası `quality` (`1..4`) puanı, `consequence` (sonuç) ve `bestPracticeNote`; sonda toplam skor (`x/16`) + mevzuat + model yaklaşım + iletişim şablonu. | Kullanıcının yazdığı gerekçeyi (`#cswhy`) değerlendirmiyor; yalnızca geçmiş özetinde basıyor. |
| **Havacılık Bilgi Quizi** | `qzStart()`, `qzAns()`, `logr()` (309–315) | Konu filtresi + 10 soruluk rastgele set, anlık doğru/yanlış + açıklama + sonda yalnız yanlışların tekrar listesi. | Zamanlayıcı yok; konu bazlı ustalık/zayıflık dağılımı saklanmıyor. |
| **Rol Oyunu Etkileşimi** | `rpPrep()`, `rpPlay()`, `rpMove()`, `rpFact()`, `rpEnd()` (121–147) | 20 dk hazırlık notları + 20 dk sayaç + 4 yaklaşım düğmesine göre statik tepki + gizli bilgi açma düğmeleri + 5 adımlık öz-değerlendirme checklisti. | Kullanıcının gerçekten hangi yaklaşım oranıyla oynadığını, gizli bilgilerin kaçını açtığını veya tuzaklara düşüp düşmediğini otomatik hesaplamıyor. |
| **Mülakat + Sıkıştırma + Hikâye Bankası** | `mockStart()`, `mockProbe()`, `storyBank()` (84–101) | 30 dk sayaç, 5 yetkinlik + 1 iyileştirme sorusu, rastgele "Sıkıştır" (probe) düğmesi, 6 yuvalı STAR+I metin alanı. | STAR+I metinlerine hiç kural/rubrik analizi yapılmıyor (rakam var mı, "biz" dili baskın mı, iyileştirme kalıcı mı?). |
| **Sesli AI Prompt Üretici** | `VP` nesnesi + `vpBuild()` (205–260) | 7 senaryo/mod (`coach`, `jobint`, `jobcrisis`, `jobquiz`, `int`, `rp`, `plan`) için kopyalanabilir, rolden çıkmayan ve sonunda yapılandırılmış geri bildirim isteyen Türkçe prompt üretir. | Kullanıcının yerel provada doldurduğu STAR hikâyelerini, planlama kararlarını veya rol oyunu hamlelerini prompta **enjekte etmiyor**; sıfırdan sohbet başlatıyor. |

---

## 4. Örtüşme ve Net Yeni Değer Matrisi (`dm-platform` vs. Sistem A vs. Sistem B)

> Not: Karşılaştırma `dm-platform`'un mevcut modüllerine ek olarak `src/data/types.ts` (satır 242–427) içinde tanımlı **5 yeni Aday Hazırlık modülünü** (`CorpDimension/Competency`, `CandidateRpScenario`, `InbasketScenario`, `StarQuestion`, `DmDayStage`) kapsar.

| Alan / Yetenek | `dm-platform` (Mevcut + 5 Yeni Aday Modülü) | Sistem A (`index.html`) | Sistem B (`taurus-ac/`) | Karar ve Gerekçe |
| :--- | :--- | :--- | :--- | :--- |
| **Akademik DM Bilgi Tabanı & Kanıt Rozetleri** | 8 makale, 15 BARS yetkinliği, 7 egzersiz, 7 şablon, 36 terim | Yalnız `found` özet kartı | 7 AI raporu (doğrulanmamış) | **`dm-platform` çok üstün.** Sistem A/B raporlarını taşıma. |
| **Değerlendirici Simülatörleri (ORCE/BARS/SBI/Matris)** | 20 ORCE, 6 BARS, 9 SBI düğümü, Matris + Karar aracı | Yok | Yok | **`dm-platform` benzersiz.** Dokunma. |
| **Psikometrik Kişilik + Tutarlılık + Sosyal Beğenirlik** | **Yok** | **60 madde, 6 tutarlılık çifti, uç yanıt analizi** | Yok | **Benzersiz yeni değer (Sistem A).** Marka nötrleştirerek al. |
| **Durumsal Yargı Testi (SJT — En Etkili / En Az Etkili)** | **Yok** | **10 senaryo, çift seçim 8 puan/soru** | Yok | **Benzersiz yeni değer (Sistem A).** Seçenek bazlı gerekçe ekleyerek al. |
| **Sayısal / Sözel Akıl Yürütme & Dikkat Testi** | **Yok** | 10 dinamik sayısal + 12 sözel + 55 dikkat | Yok | **Düşük öncelikli ek değer.** DM çekirdeğinin dışında; Faz C opsiyonel. |
| **Yetkinlik Mülakatı, STAR Bankası & Sıkıştırma (Probing)** | `StarQuestion` tipi tanımlı (soru + güçlü örnek + nonOpsTip + weakTrap) | Yok | **122 soru, 36 iyileştirme sorusu, 31 probe kalıbı, 17 kavram→hikâye, 6 yuvalı STAR+I editörü** | **Yüksek tamamlayıcı değer (Sistem B).** Probe kütüphanesi, "Neyi geliştirdin?" ailesi ve STAR+I denetleyicisi kesin alınmalı. |
| **Gizli Bilgili Ekip Üyesi Rol Oyunu** | 6 turlu RP (`roleplays.ts`) + yeni `CandidateRpScenario` şeması (gizli bilgi + 4 tepki + AI prompt) | 4 kısa kart (çok basit) | **26 senaryo (12 genel + 14 havacılık)**, hepsi gizli bilgili + 4 tepki + mevzuat notu | **Şema birebir uyumlu (Sistem B).** En iyi 8–10 senaryoyu (özellikle part-time vardiya, GHA/SGHA, emniyet/DGR, kültür çatışması) `CandidateRpScenario` içine aktar. |
| **Çok Adımlı Zaman Akışlı Kriz Simülatörü (`T+0..T+90`)** | 2 statik istasyon vaka analizi (`roleCases.ts`) | Yok | **10 vaka × 4 adım = 40 karar noktası**, 1–4 puan, sonuç, iyi uygulama, iletişim şablonu | **En yüksek net yeni değer (Sistem B).** Doğrudan yeni etkileşimli simülatör olarak eklenmeli. |
| **In-Basket / Gün Planlama ve Otomatik Kural Kontrolü** | Yeni `InbasketScenario` (emniyet/yetki/sahte acil/kadro matematiği alanlarıyla çok zengin) | 8 basit e-posta + 4 regex yanıt kontrolü | **18 senaryo (202 temel + 41 sürpriz iş)** + **`plCheck()` otomatik kural motoru** + 10 dk sunum + değerlendirici takip soruları | **Güçlü sinerji.** `InbasketScenario` modelini koru; Sistem B'nin `plCheck()` + sürpriz iş + 10 dk sunum provası + 4–6 seçme senaryosunu entegre et. |
| **Havacılık Operasyon Sözlüğü, Rötar Kodları, Mevzuat & Quiz** | 2 istasyon vakası + 3 istasyon RP'si (sözlük/quiz yok) | Yok | **82 terim, 32 rötar kodu, 14 süreç, 19 mevzuat, 50 soruluk quiz** | **Yüksek alan değeri — ama doğrulama şart.** Quiz + süreç + sözlük seçilerek alınabilir; mevzuat kartları `sinirli`/`uygulayici` veya tek tek teyit edilmiş rozetle yayımlanmalı. |
| **AI Sesli/Metin Prova & Geri Bildirim Prompt Köprüsü** | `CandidateRpScenario` içinde `aiPromptTr/En` | Yok | **7 farklı mod için dinamik prompt üretici (`VP`)** | **Yüksek değer (Sistem B → Katman 2).** Sadece statik prompt değil, kullanıcının yerel verilerini içeren değerlendirme paketi üretimine yükseltilmeli. |

### Gizlilik, Marka, Telif ve Hacim Riskleri (Dışarıda Bırakılacaklar / Anonimleştirilecekler)

1. **Vendor / Danışmanlık Markaları:** Sistem A ve B içinde `Taurus` (15+ geçiş), `TAG` (39+ geçiş), `DDI` (96+ geçiş), `Nartio` (13 geçiş), `Psylabs` (3 geçiş) adları yoğun geçer. `dm-platform` açık/genel bir öğrenme platformuysa (GitHub Pages üzerinde yayında), bunlar metodolojik karşılıklarıyla anonimleştirilmelidir (örn. "Taurus/DDI Etkileşim Çerçevesi" → **"Yapılandırılmış 5 Adımlı Etkileşim Çerçevesi (DDI literatür referanslı)"**, "Nartio Kişilik" → **"Psikometrik Kişilik ve Tutarlılık Simülatörü"**).
2. **Kişisel Süreç / Kurum İzleri:** `app.js` satır 68 ve 280'de yer alan *"Şirket içi süreç; İngilizce ve İK mülakatı tamam, son aşama değerlendirme merkezi"* gibi adaya özel süreç durumları, `reports.js`'deki `THY` (1 geçiş), `Palermo` liman anekdotu (4 geçiş) ve forum/Ekşi Sözlük anekdotları **kesinlikle dışarıda bırakılmalıdır**.
3. **Doğrulanmamış AI Araştırma Çıktıları ve Kırık URL'ler:** `reports.js` içindeki Report A'da **43 adet `vertexaisearch.cloud.google.com`** geçici yönlendirme linki vardır; `job.reports` (J1–J4) ise sıfır kaynak URL'si içerir. Bu raporlar `dm-platform` kütüphanesine alınmamalı; alınacak havacılık mevzuat maddeleri (SHY-Yolcu, AB 261/2004, EASA (EU) 2025/20, Montreal Konvansiyonu vb.) resmi mevzuat metinleriyle teyit edilip mevcut `EvidenceBadge` sistemiyle etiketlenmelidir.
4. **Bundle Hacim Riski:** `job.js` tek başına **468,5 KB**'dır. `dm-platform` Vite + lazy route kullandığından, aktarılacak her yeni veri seti ayrı lazy-loaded modül (`src/data/candidate/...`) olarak bölünmeli ve her kategoriden **en yüksek kaliteli, tekrarsız çekirdek set** seçilmelidir (ör. 26 rol oyunu yerine 8–10, 122 soru yerine 35–45, 18 planlama yerine 4–6).

---

## 5. Geri Bildirim Odaklı Entegrasyon Tasarımı (Local-First)

Kullanıcının temel sorusu: *"Geri bildirim verecek şekilde tasarlayarak bu sistemin içine ne kadar entegre edebiliriz?"*

Backend ve LLM API maliyeti olmadan (local-first) gerçek, ikna edici ve davranış değiştiren geri bildirim üretmek için **iki katmanlı hibrit geri bildirim mimarisi** önerilir:

### Katman 1 — Kural ve Rubrik Tabanlı Anlık Yerel Geri Bildirim Motoru (Sıfır API, %100 Tarayıcı İçi)

`src/lib/feedbackEngine/` altında saf TypeScript fonksiyonları (ve Vitest birim testleri) olarak tasarlanır. Her modül yalnızca "doğru/yanlış" değil, **davranışsal koçluk tanısı + 0–100 hazırlık puanı + eksik kanıt uyarısı** üretir:

#### A. STAR + İyileştirme (STAR+I) Yanıt Denetleyicisi (`analyzeStarAnswer`)
Kullanıcının mülakat/hikâye bankasına yazdığı S, T, A, R, I alanlarını anlık tarar:
1. **"Ben" vs. "Biz" Dili Oranı:** Türkçe 1. tekil (`yaptım|kurdum|analiz ettim|önerdim|yönettim|ikna ettim|tasarladım|çözdüm`) ve 1. çoğul (`yaptık|ettik|karar verdik|çözdük|biz`) fiil/zamir oranı hesaplanır. `A` (Eylem) alanında "biz" oranı `%40` üzerindeyse: *"Eylem bölümünde 'biz' dili baskın; değerlendirici 'Tam olarak SEN ne yaptın?' diye sıkıştıracaktır."*
2. **Ölçülebilir Sonuç (R) Kontrolü:** Rakam/yüzde/süre/maliyet regex'i (`%\s*\d+|\d+\s*(%|dk|dakika|saat|gün|hafta|ay|tl|eur|usd|kişi|uçuş|rapor|kat)`). Yoksa *"Sonuç ölçülebilir değil — öncesi/sonrası metrik veya somut gözlenen değişim ekle."*
3. **Eylem Fiili ve Yapısal Denge:** Her bölümün kelime sayısı ve toplam okuma süresi tahmini (`kelime / 130 * 60 sn` → hedef **120–210 sn / 2–3,5 dk**). `S+T` toplamı cevabın `%45`'ini geçiyorsa *"Bağlamı fazla uzattın, Eylem (A) payını %50+ seviyesine çıkar."*
4. **Kalıcılık / Öğrenme (I) Denetimi:** "Neyi geliştirdin?" sorularında kalıcılık belirteçleri (`kalıcı|standart|kontrol listesi|prosedür|devam ediyor|ekip benimsedi|farklı yapardım`) kontrol edilir.
5. **Otomatik Sıkıştırma (Probe) Tetikleyici:** Eksik kalan her boyuta göre Sistem B'nin `probePatterns` havuzundan **hedefli sıkıştırma sorusu** üretir (örn. rakam eksikse → *"Bu iyileşmenin işe yaradığını tam olarak hangi göstergeyle ölçtün?"*).

#### B. In-Basket / Gün Planlama Çok Boyutlu Skorlama Motoru (`evaluateInbasketPlan`)
Sistem B'nin `plCheck()` kuralları + Sistem A'nın 4 regex yazılı yanıt kontrolü + `dm-platform`'un `InbasketScenario` alanları tek motorda birleştirilir (100 puanlık ağırlıklı rubrik):
1. **Emniyet ve Yasal Uyum Kapısı (`30 puan`, kırmızı çizgi):** `modelTier === 'emniyet'` olan herhangi bir iş ertelenir veya gözden kaçırılırsa **kritik emniyet ihlali** bayrağı yanar ve tavan puan düşürülür.
2. **Sahte "ACİL" Tuzağı ve Öncelik Disiplini (`20 puan`):** `urgentBadge === true` olup gerçek son tarihi uzak/düşük öncelikli işleri `dogrudan` hemen yapan kullanıcıya *"Sahte ACİL tuzağına düştün: göndericinin baskısı yerine gerçek etki ve son tarihe bak"* uyarısı verilir; yüksek önem/aciliyet ertelemesi yakalanır.
3. **Yetki Sınırı Kontrolü (`15 puan`):** `inAuthority === false` olan işte `dogrudan` karar veren kullanıcıya **yetki aşımı** uyarısı (`ilet-ust-birim` bekleniyordu); `canDelegate === false` işte `delege` seçilene **devredilemez iş** uyarısı.
4. **Zaman ve Kadro Açığı Matematiği (`20 puan`):** Seçilen işlerin dakika toplamı mevcut boş süreyi (`dayEnd - dayStart - fixedAppointments`) aşıyorsa net aşım dakikası gösterilir; vardiya/kadro açığı içeren senaryolarda minimum personel kısıtı kontrol edilir.
5. **Gerekçe ve Yazılı Yanıt Kalitesi (`15 puan`):** Erteleme/delegasyon kararlarında boş gerekçe tespiti + Sistem A'nın genişletilmiş 5 kural regex denetimi (`net karar`, `somut saat/tarih`, `kime/destek`, `telafi/takip planı`, `profesyonel ton`).

#### C. Gizli Bilgili Rol Oyunu Geri Bildirim Motoru (`evaluateRolePlaySession`)
Sistem B'deki statik `rpMove`/`rpFact` akışını ölçülebilir hâle getirir:
1. **Gizli Bilgi Keşif Oranı:** Kullanıcının açtığı (`tam` / `kismen` / `acilmadi`) `hiddenFacts` oranı hesaplanır (örn. `2/3 — %67`); açılmayan her gizli bilgi için *"Şu soruyu sorsaydın açılacaktı"* (`unlockQuestionTip`) gösterilir.
2. **Yaklaşım Dengesi Analizi:** Kullanıcının tur boyunca seçtiği hamle dağılımı (`empatik`, `direktif`, `belirsiz`, `fazla-soz`) profil grafiğine dökülür. `fazla-soz` ≥ 1 ise **yetki/emsal tuzağı** uyarısı; ilk 2 turda `direktif` seçildiyse *"Keşfetmeden çözüm dayattın — savunma duvarı yükseldi"* geri bildirimi verilir.
3. **Etkileşim Adımı & Tuzak Matrisi:** Sistem B'nin 5 etkileşim adımı + senaryonun `goodOutcomes` / `traps` listesi üzerinden **BARS 1–5 tahmini bandı** ve 1 öncelikli gelişim aksiyonu üretilir.

#### D. Kriz Simülatörü + Psikometrik Tutarlılık + SJT İyileştirmeleri
* **Kriz Simülatörü (`evaluateCrisisRun`):** Sistem B'nin 4 adımlı `quality (1–4)` puanına ek olarak, her adımın gerekçe kutusunda (`#cswhy`) **kriz öncelik sırası** anahtar kavram kontrolü (`emniyet/güvenlik`, `yolcu/insan`, `AOC/merkez iletişim`, `mevzuat/kayıt`) yapılır; 4 boyutlu radar/bar özeti çıkarılır.
* **Psikometrik Tutarlılık (`evaluatePersonality`):** Sistem A'nın `persFinish()` algoritması doğrudan alınır; ek olarak **madde başına ortalama yanıt süresi** (aşırı yavaş = aşırı düşünme, `<2 sn` = okumadan geçme) ve **kararsızım (`3`) yığılma oranı** (`> %35`) uyarısı eklenir.
* **SJT (`evaluateSjt`):** Sistem A'nın `best + (5 - worst)` puanlamasına her seçenek için **özel 1 cümlelik neden-sonuç geri bildirimi** eklenir.

---

### Katman 2 — Yapılandırılmış AI Geri Bildirim Köprüsü (Sıfır API, Tek Tıkla Dış LLM Değerlendirmesi)

Yerel kural motoru yapısal eksikleri (rakam, yetki, süre, "biz" dili, gizli bilgi oranı) kusursuz yakalar; ancak **ikna kalitesi, ton inceliği, stratejik muhakeme ve sözlü akıcılık** için büyük dil modellerinin semantik değerlendirmesi gerekir.

Sistem B'deki `VP` (Sesli Prompt Üretici) fikri bir üst seviyeye taşınarak **çift modlu "AI Değerlendirme Köprüsü"** (`src/lib/aiBridge.ts`) kurulur:

1. **Mod 1 — Canlı Prova Promptu (Sistem B'den geliştirilmiş):** Kullanıcının seçtiği mülakat / gizli bilgili rol oyunu / kriz / planlama senaryosunu tek tıkla kopyalanabilir (Markdown) **rol-yapma + kapanış geri bildirim promptu** olarak üretir (ChatGPT, Claude veya Gemini'nin sesli veya yazılı modunda kullanılmak üzere).
2. **Mod 2 — Yerel Deneme Değerlendirme Paketi (Net Yeni Özellik):** Kullanıcı `dm-platform` içinde bir STAR yanıtı yazdığında, bir In-Basket planını tamamladığında veya bir kriz vakasında gerekçelerini girdiğinde **"AI Geri Bildirim Paketi Kopyala"** düğmesine basar. Sistem şu standart yapıyı panoya kopyalar (veya `.md` / `.json` indirir):
   * **Rol & Rubrik:** İlgili egzersizin BARS 1–5 değerlendirme kriterleri ve senaryo kısıtları (mevzuat, yetki sınırı, gizli bilgiler).
   * **Adayın Gerçek Yanıtı:** Kullanıcının yerel olarak yazdığı metinler, seçtiği kararlar, zamanlama tablosu ve süre bilgisi.
   * **Katman 1 Yerel Ön Tanısı:** Yerel motorun zaten bulduğu metrikler (örn. `"biz" dili %55, emniyet ihlali: 0, süre aşımı: +15 dk, gizli bilgi: 2/3`) — böylece LLM basit sayımlarla vakit kaybetmeden doğrudan derin davranışsal koçluğa odaklanır.
   * **Kesin Çıktı Şeması İstemi:** LLM'den (1) BARS 1–5 tahmini ve kanıt alıntısı, (2) 2 güçlü davranış, (3) 3 somut iyileştirme + yeniden yazılmış örnek cümle, (4) bir sonraki tur için 2 zorlayıcı takip sorusu üretmesi istenir.

Bu sayede **sıfır API anahtarı, sıfır backend, sıfır veri sızıntısı** ilkesi korunurken kullanıcı isterse kendi ChatGPT / Claude / Gemini oturumundan uzman düzeyinde kişiselleştirilmiş geri bildirim alabilir.

---

## 6. Önerilen Fazlı Entegrasyon Yol Haritası

Tüm adımlar `dm-platform` mimari sözleşmesine (Vite + React 18 + TypeScript strict, HashRouter, CSS tokens, `lucide-react`, `dm:` localStorage öneki, Vitest + `tsc --noEmit`) tam uyumludur.

### Faz A — Yerel Geri Bildirim Motoru + Aday Hazırlık Çekirdek Zenginleştirmesi (Öncelik 1, Yüksek Etki / Düşük Risk)

* **Hedef:** Yeni 5 modüllü **Aday Hazırlık** bölümünü pasif içerik + öz-beyan olmaktan çıkarıp anlık geri bildirim veren etkileşimli atölyeye dönüştürmek.
* **Eklenecek / Güncellenecek Dosyalar (`dm-platform`):**
  * `src/lib/feedbackEngine/starAnalyzer.ts` + `__tests__/starAnalyzer.test.ts` (STAR+I metin analizi, "ben/biz" oranı, rakam/süre kontrolü, hedefli probe üretimi)
  * `src/lib/feedbackEngine/inbasketEvaluator.ts` + `__tests__/inbasketEvaluator.test.ts` (`plCheck` + emniyet/sahte-acil/yetki/kadro/regex 100 puanlık rubrik motoru)
  * `src/lib/feedbackEngine/roleplayEvaluator.ts` + `__tests__/roleplayEvaluator.test.ts` (gizli bilgi keşif oranı, yaklaşım dengesi, tuzak kontrolü)
  * `src/lib/aiBridge.ts` (Katman 2: yerel deneme verisini + BARS rubriğini tek tıkla kopyalanabilir AI geri bildirim paketine çeviren modül)
  * Aday Hazırlık veri dosyalarına Sistem B'den **küratörlü ve anonimleştirilmiş** eklemeler: 15–20 "Neyi geliştirdin?" sorusu, 15 probe kalıbı, 4–6 seçme gizli bilgili rol oyunu (part-time vardiya + emniyet + GHA/SGHA), 2–3 ek planlama senaryosu (sürpriz işli + 10 dk sunum iskeleti).
* **Efor:** Orta (~2–3 çalışma oturumu).
* **Risk & Gizlilik:** Düşük. Tüm vendor (Taurus/TAG/DDI/Nartio) ve kişisel süreç ifadeleri temizlenir; `dm:` progress yapısına (`src/lib/progress.ts`) uyumlu yeni skor anahtarları eklenir.

### Faz B — Çok Adımlı Kriz Simülatörü + Psikometrik Tutarlılık & SJT Modülü (Öncelik 2, Yüksek Yeni Değer)

* **Hedef:** `dm-platform`'da hiç bulunmayan ve aday hazırlığını uçtan uca tamamlayan 3 benzersiz etkileşimli egzersizi eklemek.
* **Eklenecek Dosyalar (`dm-platform`):**
  * `src/data/crisisScenarios.ts` (Sistem B `KR-01..KR-10` içinden seçilmiş ve mevzuat doğrulamasından geçmiş **5–6 vaka**, 4 adım, iletişim şablonu + gerekçe anahtar kavram kontrolü) ve `src/features/candidate/CrisisSimPage.tsx`.
  * `src/data/psychometric.ts` (Sistem A'dan marka-nötr **60 maddelik tutarlılık envanteri** + **10–12 çift seçimli SJT** — seçenek bazlı geri bildirimle zenginleştirilmiş) ve `src/features/candidate/PsychometricPage.tsx`.
  * `src/lib/feedbackEngine/crisisEvaluator.ts` ve `src/lib/feedbackEngine/psychometricEvaluator.ts` (+ Vitest testleri).
* **Efor:** Orta-Yüksek (~3–4 çalışma oturumu).
* **Risk & Gizlilik:** Orta. Kriz vakalarındaki havacılık mevzuat referansları (AB 261/2004, SHY-Yolcu, Montreal Konvansiyonu, ICAO Annex 17/18, EASA 2025/20) entegrasyon öncesi resmi kaynaklarla tek tek doğrulanmalı; doğrulanamayan ayrıntılar `EvidenceBadge` (`uygulayici` / `sinirli`) ile açıkça işaretlenmelidir.

### Faz C — Alan Bilgisi Quizi, Havacılık Sözlüğü ve Opsiyonel Bilişsel Hız Alıştırmaları (Öncelik 3, Modüler Genişleme)

* **Hedef:** İstasyon Şefi / havacılık rolüne hazırlanan adaylar için doğrulanmış alan bilgisi pekiştirme katmanı (lazy-loaded).
* **Eklenecek Dosyalar (`dm-platform`):**
  * `src/data/aviationQuiz.ts` (Sistem B'deki 50 soruluk quizin doğrulanmış **30–40 soruluk** çekirdeği + seçme 40–50 havacılık terimi ve 15–20 temel IATA rötar kodu — şirket politikası uyarısıyla).
  * `src/features/candidate/AviationQuizPage.tsx` (konu bazlı ustalık dağılımı + yanlış soru tekrar kuyruğu + `dm:progress` entegrasyonu).
  * *(Opsiyonel)* Sistem A'daki sayısal/sözel/dikkat alıştırmaları yalnızca kullanıcı "Ön Eleme Hız Testleri" isterse ayrı lazy rota olarak eklenir.
* **Efor:** Düşük-Orta (~1–2 çalışma oturumu).
* **Risk & Gizlilik:** Orta (içerik doğruluk riski). `job.knowledge.regulations` ham hâlde kopyalanmamalı; yalnız resmi mevzuat teyidi yapılmış özet kartlar alınmalıdır.

---

### Uygulama Öncesi Net "Yap / Yapma" Özeti

* **YAP:** Katman 1 yerel geri bildirim motorunu (`STAR+I`, `In-Basket`, `Role-Play`, `Kriz`, `Tutarlılık/SJT`) saf TypeScript + Vitest olarak kur; Katman 2 AI Geri Bildirim Köprüsü ile kullanıcının yerel cevaplarını tek tıkla harici LLM'e gönderilebilir yap; Sistem B'den yalnız yüksek kaliteli, anonimleştirilmiş, lazy-loaded çekirdek senaryoları seç.
* **YAPMA:** `taurus-ac/data/job.js` (468 KB) veya `reports.js` dosyalarını ham hâlde taşıma; `vertexaisearch` yönlendirme URL'lerini, doğrulanmamış AI güven etiketlerini, forum anekdotlarını, vendor/kurum adlarını (Taurus/TAG/Nartio/THY/Palermo) veya adaya özel süreç durumlarını `dm-platform` deposuna sokma.
