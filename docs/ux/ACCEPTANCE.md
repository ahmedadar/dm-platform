# DM Atölye — Kabul Kriterleri

Sahip: Claude UX Tasarım. Uygulayan agent bitirdiği satırı `[ ]` → `[x]` yapar; test edemediğini `[~]` yapıp nedenini satır sonuna yazar.
Format: **G**iven (durum) · **W**hen (eylem) · **T**hen (beklenen). Ayrıntı ve gerekçe: `UX-SPEC.md` (§ numarası parantezde). Metinler: `MICROCOPY.md`.
Önek → sahip: `G` Shell · `HOME/LEARN/CASE` F2 · `LIB/COMP/EX/TPL/GLOS` F1 · `MX/DEC/ORCE/BARS/FB` F3 · `SRCH` Shell.

## G — Genel (her ekranda geçerli, §0)

- [ ] **G-01** G: herhangi bir ekran · W: sayfa açılır · T: görünür `primary` buton sayısı ≤1.
- [ ] **G-02** G: bir karar noktası · W: seçenekler listelenir · T: eşzamanlı karar seçeneği ≤4 (veri listeleri gruplu/süzgeçli; BARS 1–5 tek ölçek istisnası).
- [ ] **G-03** G: doğru/yanlış/uyarı/hata/durum göstergesi · W: renkler kaldırılır (gri tonlama) · T: her gösterge ikon + metinle hâlâ ayırt edilir.
- [ ] **G-04** G: klavye · W: yalnızca Tab/Shift+Tab/Enter/Space/Esc/ok tuşları kullanılır · T: her akış tamamlanır, odak halkası her an görünür, odak hiç kaybolmaz.
- [ ] **G-05** G: 375px genişlik · W: her rota açılır · T: yatay kaydırma yok, dokunma hedefleri ≥44×44 px.
- [ ] **G-06** G: bir girdi/yanıt yapıldı · W: sayfa yenilenir · T: durum aynen geri gelir (kayıt butonu yok).
- [ ] **G-07** G: `prefers-reduced-motion: reduce` · W: bar dolumu/panel açılışı/yazıyor göstergesi tetiklenir · T: animasyon yok, durum anında değişir.
- [ ] **G-08** G: sonuç/geri bildirim paneli açılır · W: ekran okuyucu · T: içerik `aria-live` ile okunur ve odak panel başlığına taşınır.
- [ ] **G-09** G: `localStorage` yazılamıyor · W: sayfa açılır ve eylem yapılır · T: akış çalışır, üstte kapatılabilir uyarı bandı çıkar.
- [ ] **G-10** G: yıkıcı eylem (sıfırla/temizle/sil) · W: tetiklenir · T: 8 sn "Geri al" toast'ı ya da onay penceresi (Vazgeç odaklı) gösterilir.
- [ ] **G-11** G: emoji/unicode ikon taraması · W: kaynak aranır · T: yalnızca `lucide-react` ikonu kullanılır.
- [ ] **G-12** G: kullanıcıya görünen tüm metin · W: `MICROCOPY.md` ile karşılaştırılır · T: "sen" dili, düğmeler fiil, hata mesajları sorun + çıkış yolu içerir; ilk terim geçişi `Türkçe (English)`.
- [ ] **G-13** G: üst menü · W: render · T: tam 5 ana öğe (Ana Sayfa, Öğren, Kütüphane, Pratik, Araçlar) + Ara + Sözlük; aktif öğe `aria-current="page"`; bölüm içi sekme çubuğu ≤4 öğe (§0.1).
- [ ] **G-14** G: bilinmeyen rota/`:id` · W: açılır · T: ilgili EmptyState + dönüş bağlantısı; çökme yok.
- [ ] **G-15** G: footer · W: "İlerlememi sıfırla" → onay → "Her şeyi sil" · T: tüm `dm:` anahtarları silinir, Ana sayfa ilk kullanıcı görünümüne döner.
- [ ] **G-16** G: yasak kalıplar · W: UI incelenir · T: hero-metrik şablonu, aynı boy 3'lü kart ızgarası, iç içe kart, eyebrow, anlamsız bölüm numarası yok.

## SRCH — Global arama (§1)

- [ ] **SRCH-01** G: herhangi bir sayfa, girdi dışı · W: Ctrl+K (Mac Cmd+K) veya `/` · T: palet açılır, odak girdide.
- [ ] **SRCH-02** G: palet açık · W: Esc / dış tık · T: kapanır, odak açan öğeye döner.
- [ ] **SRCH-03** G: "ogren" yazılır · W: sonuçlar · T: "Öğren" bulunur (Türkçe karakter duyarsız, `İ/ı` doğru).
- [ ] **SRCH-04** G: sorgu birden çok gruba uyar · W: sonuçlar · T: sabit grup sırası, boş gruplar gizli, grup başına ≤4 + "{n} sonucun tamamını göster".
- [ ] **SRCH-05** G: sonuç listesi · W: ↑/↓ · T: gruplar arası geçiş dahil seçili öğe değişir; Enter rotaya gider ve palet kapanır.
- [ ] **SRCH-06** G: sonuç yok · W: "zzzx" yazılır · T: "“zzzx” için sonuç yok…" mesajı + Sözlük ve Kütüphane bağlantıları; girdi silinmez.
- [ ] **SRCH-07** G: boş sorgu · W: palet açılır · T: "Sayfalar" (4) + varsa "Son açtıkların" (≤4).
- [ ] **SRCH-08** G: 375px · W: Ara'ya dokunulur · T: tam ekran sayfa, kapat düğmesi etiketli.
- [ ] **SRCH-09** G: palet açık · W: Tab · T: odak palet içinde döner (hapis), arkadaki sayfa tıklanamaz.

## HOME — Ana sayfa (§2)

- [ ] **HOME-01** G: hiç `dm:` kaydı yok · W: `/` açılır · T: tek birincil "Seviye 1'e başla" (→ `/ogren/baslangic`), metin bağlantısı "Kütüphaneye göz at", devam kartı yok.
- [ ] **HOME-02** G: birden çok yarım iş var · W: `/` açılır · T: yalnızca `updatedAt` en yeni olan devam kartında; kartta tek "Devam et" birincil.
- [ ] **HOME-03** G: iki yarım işin `updatedAt` değeri eşit · W: açılır · T: A (test) > C (simülasyon) > B (makale) > D (vaka) > E (araç) sırası uygulanır.
- [ ] **HOME-04** G: makalede `pct`=4 veya 96 · W: açılır · T: makale devam adayı sayılmaz (yalnızca 5–95).
- [ ] **HOME-05** G: test oturumu 3 soru işaretli · W: "Devam et" · T: `/ogren/<id>?test=1` açılır, 4. soruda başlar.
- [ ] **HOME-06** G: yarım iş yok, Seviye 1 denenmiş, Seviye 2 denenmemiş · W: açılır · T: kart başlığı "Sıradaki adın", öneri "Seviye 2" (N1).
- [ ] **HOME-07** G: tüm seviyeler denenmiş, Seviye 2 en iyi 3/5 · W: açılır · T: öneri "Seviye 2: yanlışları tekrar et" (N2).
- [ ] **HOME-08** G: her şey tamam · W: açılır · T: "Her şeyi tamamladın…" + en eski simülasyon önerisi (N5).
- [ ] **HOME-09** G: yarım iş yaşı ≥60 gün · W: açılır · T: kartta "{n} ay önce" görünür, kart yine de gösterilir.
- [ ] **HOME-10** G: yarım iş + farklı bir "Sıradaki öneri" · W: açılır · T: sağ altta tek satır metin bağlantısı; ikisi aynıysa gizli.
- [ ] **HOME-11** G: 4 giriş satırı · W: render · T: ayraçlı liste satırları (kart ızgarası değil), her biri ilerleme metnini sözcükle verir (büyük sayı/halka yok).
- [ ] **HOME-12** G: 375px · W: açılır · T: devam bloğu tam genişlik, düğme tam genişlik, giriş satırları tek sütun.
- [ ] **HOME-13** G: localStorage okunamıyor · W: açılır · T: ilk kullanıcı görünümü + depolama bandı.

## LEARN — Öğrenme yolu ve test (§3)

- [ ] **LEARN-01** G: `/ogren` · W: açılır · T: 3 seviye satırı sırayla, önerilen satır öne çıkar ("Önerilen" + tek birincil), hiçbiri kilitli değil.
- [ ] **LEARN-02** G: Seviye 1 testi çözülmemiş · W: Seviye 2 satırına tıklanır · T: açılır; satırda "Önce Seviye 1 önerilir" notu vardır, engel yoktur.
- [ ] **LEARN-03** G: hiçbir modül okunmamış, test yok · W: `/ogren/orta` · T: birincil "İlk modülü oku: …", ikincil "Testi şimdi çöz".
- [ ] **LEARN-04** G: test yarım (3 soru) · W: seviye sayfası · T: birincil "Teste devam et (4. soru)", ikincil "Baştan başla".
- [ ] **LEARN-05** G: test başladı · W: soru ekranı · T: 4 seçenek tek seçimli `radiogroup`; seçim yokken "Kontrol et" aria-disabled ve "Bir seçenek seç." ipucu.
- [ ] **LEARN-06** G: seçenek seçili · W: "Kontrol et" · T: seçenekler kilitlenir; doğruysa `CheckCircle2` + "Doğru", yanlışsa `XCircle` + "Yanlış — doğru cevap: {harf}"; açıklama görünür; seçenekler "Senin cevabın"/"Doğru cevap" metni taşır.
- [ ] **LEARN-07** G: kontrol edildi · W: Enter · T: sonraki soruya geçer; son soruda düğme "Sonucu gör".
- [ ] **LEARN-08** G: soru ekranı · W: klavye 1–4 / A–D · T: ilgili seçenek seçilir; Enter kontrol eder/sonrakine geçer; Esc testi kapatmaz.
- [ ] **LEARN-09** G: 2. soru yanıtlanmış · W: sayfa yenilenir · T: aynı soru açılır, yanıtlanan sorular kilitli, segmentler doğru ikonlu.
- [ ] **LEARN-10** G: test bitti, 4/5 · W: sonuç ekranı · T: "5 sorudan 4'ünü doğru yanıtladın." cümlesi (dev sayı yok), 5 satır soru listesi (✓/✗), birincil "Yanlışları tekrar et (1)".
- [ ] **LEARN-11** G: önceki en iyi 4/5, yeni deneme 3/5 · W: sonuç · T: "En iyi skorun 4/5 olarak kaldı."; saklanan en iyi 4 kalır.
- [ ] **LEARN-12** G: önceki en iyi 3/5, yeni deneme 5/5 · W: sonuç · T: "Yeni en iyi skorun: 5/5."; saklanan en iyi 5 olur.
- [ ] **LEARN-13** G: "Yanlışları tekrar et" · W: akış · T: yalnızca son denemenin yanlışları sorulur; bitişte "{n} yanlıştan {m}'ini düzelttin."; en iyi skor değişmez; `lastWrongIds` güncellenir.
- [ ] **LEARN-14** G: 5/5 yapıldı · W: sonuç · T: birincil "Sıradaki seviyeye geç", "Yanlışları tekrar et" yok.
- [ ] **LEARN-15** G: `/ogren/yok` · W: açılır · T: "Bu seviye bulunamadı." + `/ogren` bağlantısı.
- [ ] **LEARN-16** G: seviye `quiz.length≠5` · W: test açılır · T: veri hatası EmptyState, çökme yok.
- [ ] **LEARN-17** G: 375px · W: soru ekranı · T: seçenekler tam genişlik, "Kontrol et/Sonraki" sticky altta.
- [ ] **LEARN-18** G: test açıkken tarayıcı Geri · W: basılır · T: seviye sayfasına döner, oturum kayıtlı.

## LIB — Kütüphane (§4)

- [ ] **LIB-01** G: `/kutuphane` · W: açılır · T: 8 satır (no, başlık, 2 satır özet, dk, durum ikon+metin); birincil "Sıradaki bölümü oku: …" (yarımsa "Devam et · %{pct}").
- [ ] **LIB-02** G: okuyucu, masaüstü · W: açılır · T: içerik 65–75ch ölçüsünde; içindekiler (TOC) sağda yapışkan, `h2` görünür.
- [ ] **LIB-03** G: TOC · W: bir `h2` aktif olur · T: yalnızca aktif `h2`'nin `h3`'leri açılır; aktif öğe `aria-current="location"`.
- [ ] **LIB-04** G: TOC bağlantısı · W: tıklanır/Enter · T: bölüme kayar (sticky başlık altında kalmaz) ve odak o başlığa taşınır.
- [ ] **LIB-05** G: kaydırma · W: sayfa aşağı kayar · T: üstte `role="progressbar"` ilerleme çubuğu ve TOC'ta "%{pct}" güncellenir; `pct` 1 sn throttle ile kaydedilir.
- [ ] **LIB-06** G: `pct`=42, okunmamış · W: bölüm açılır · T: "Kaldığın yerden devam et (%42)" bağlantısı; tık o noktaya kaydırır; otomatik "okundu" **yapılmaz**.
- [ ] **LIB-07** G: bölüm sonu · W: "Okundu işaretle" · T: durum "Okundu" olur, düğme `aria-pressed=true` "Okundu · Geri al"; birincil "Sonraki bölüm"e döner; liste ve Ana sayfa güncellenir.
- [ ] **LIB-08** G: Bölüm 1 / Bölüm 8 · W: alt gezinme · T: Bölüm 1'de "Önceki" yok; Bölüm 8'de "Sonraki" yerine "Kütüphaneye dön".
- [ ] **LIB-09** G: metinde `[Güçlü Kanıt]` · W: rozete Tab ile odak/hover · T: tooltip (etiket + tek cümle + "Kanıt matrisi (Bölüm 8.3)" bağlantısı); Esc kapatır; 4 rozet türünün tamamı tanımlı.
- [ ] **LIB-10** G: mobil rozet · W: dokunma · T: tooltip açılır, tekrar dokunma/dış dokunma kapatır.
- [ ] **LIB-11** G: 375px okuyucu · W: açılır · T: sticky "İçindekiler" düğmesi alt sayfayı açar; bölüm seçimi sayfayı kapatır; tablolar kendi kapsayıcısında kayar (sayfa taşmaz).
- [ ] **LIB-12** G: `/kutuphane/yok` · W: açılır · T: "Bu bölüm bulunamadı." + liste bağlantısı.
- [ ] **LIB-13** G: "İçeriğe geç" bağlantısı · W: ilk Tab · T: görünür olur ve içeriğe atlar.

## COMP — Yetkinlikler (§5)

- [ ] **COMP-01** G: `/yetkinlikler` · W: açılır · T: 15 satır (kart değil), 3 süzgeç sekmesi ("Tümü (15)", "Genel (12)", "Havacılık/HRO (3)"); süzgeç sayıları doğru.
- [ ] **COMP-02** G: detay · W: açılır · T: BARS merdiveni **5 üstte, 1 altta**, her basamakta sayı + etiket + metin; 3. basamakta "Rol standardı".
- [ ] **COMP-03** G: masaüstü detay · W: render · T: pozitif ve negatif göstergeler yan yana; başlıkları ikon + metin.
- [ ] **COMP-04** G: 375px detay · W: açılır · T: pozitif/negatif `Tabs` (varsayılan Pozitif), ok tuşlarıyla geçilir, iki içerik aynı anda görünmez.
- [ ] **COMP-05** G: `exercises[]` · W: detay · T: "Birincil" ve "İkincil" iki grup; her egzersiz `/egzersizler/:id` bağlantısı; boş grup gizli.
- [ ] **COMP-06** G: `barsCases` bu yetkinliği içerir · W: detay · T: birincil "Bu yetkinlikle BARS'ta pratik yap" (`?yetkinlik=<id>`); içermiyorsa birincil yok.
- [ ] **COMP-07** G: "Matrise ekle" · W: tık · T: `/araclar/matris?y=<id>` açılır, yetkinlik seçili gelir.
- [ ] **COMP-08** G: `/yetkinlikler/yok` · W: açılır · T: "Yetkinlik bulunamadı." + liste bağlantısı.

## EX / TPL / GLOS — Referans sayfaları (§6)

- [ ] **EX-01** G: `/egzersizler` · W: açılır · T: 7 satır (ad, süre, oran, sanal uygunluk).
- [ ] **EX-02** G: egzersiz detayı · W: açılır · T: 4 sekme (Genel, Adımlar, Hatalar, Uygunluk) ok tuşlarıyla gezilir; Adımlar numaralı.
- [ ] **TPL-01** G: şablon detayı · W: "Metni kopyala" · T: metin panoya gider, düğme 2 sn "Kopyalandı" (`Check`) olur ve `aria-live` ile okunur.
- [ ] **TPL-02** G: pano erişilemiyor · W: kopyala · T: "Panoya erişilemedi. Metni elle seçip kopyala." ve metin seçili olur.
- [ ] **TPL-03** G: "İndir (.md)" · W: tık · T: dosya iner; içerik UTF-8, Türkçe karakterler bozulmaz.
- [ ] **TPL-04** G: `legalNote` var · W: detay · T: Callout içinde gösterilir; yoksa görünmez.
- [ ] **GLOS-01** G: `/sozluk` · W: açılır · T: arama girdisine otomatik odak; "36 terim" sayacı.
- [ ] **GLOS-02** G: "halo" yazılır · W: filtre · T: anında süzülür (TR + EN + tanım, Türkçe duyarlı); sayaç `aria-live` ile güncellenir; `?q=halo` URL'ye yazılır.
- [ ] **GLOS-03** G: "zzz" · W: filtre · T: "“zzz” bulunamadı…" + "Aramayı temizle" düğmesi.

## CASE — Vakalar (§7)

- [ ] **CASE-01** G: `/vakalar` · W: açılır · T: 3 satır; durum "Başlamadın / Notların var / Uzman teşhisi açıldı · {k}/{n} buldun" ikon+metin.
- [ ] **CASE-02** G: vaka detayı · W: açılır · T: senaryo + "Tespitlerin" textarea + birincil "Uzman teşhisini göster"; uzman içeriği DOM'da **görünmez ve ekran okuyucuya açık değil**.
- [ ] **CASE-03** G: textarea · W: yazılır (3 satır) · T: "3 tespit" sayacı, 500 ms sonra "Kaydedildi"; yenilemede metin korunur.
- [ ] **CASE-04** G: textarea boş · W: "Uzman teşhisini göster" · T: satır içi onay ("Henüz tespit yazmadın…"); "Yazmaya dön" birincil, "Yine de göster" ikincil.
- [ ] **CASE-05** G: dolu notlar · W: "Uzman teşhisini göster" · T: teşhis açılır (kalıcı); hatalar + düzeltmeler gösterilir; notlar yan yana (masaüstü).
- [ ] **CASE-06** G: teşhis açık · W: "Bunu ben de bulmuştum" işaretlenir · T: "{k}/{n} hatayı buldun" güncellenir, yenilemede korunur.
- [ ] **CASE-07** G: 375px teşhis açık · W: render · T: iki sütun yok; "Senin notların" / "Uzman teşhisi" sekmeleri.
- [ ] **CASE-08** G: "Notlarımı sil" · W: onay · T: notlar silinir, uzman teşhisi açık kalır.
- [ ] **CASE-09** G: Ctrl+Enter · W: textarea odaklı · T: "Uzman teşhisini göster" tetiklenir.
- [ ] **CASE-10** G: `/vakalar/yok` · W: açılır · T: "Vaka bulunamadı." + liste bağlantısı.

## MX — Matris Oluşturucu (§8)

- [ ] **MX-01** G: 0 seçim · W: açılır · T: matris alanında EmptyState "Matris için yetkinlik seç" + iki hazır set düğmesi; "Markdown indir" aria-disabled + "İndirmek için 5–7 yetkinlik seç…".
- [ ] **MX-02** G: 15 yetkinlik · W: render · T: "Genel (12)" / "Havacılık/HRO (3)" sekmeleri; 4'ten fazla yetkinlik aynı anda tek karar olarak sunulmaz (gruplu liste).
- [ ] **MX-03** G: 3 seçim · W: sayaç · T: "3 yetkinlik seçildi · hedef 5–7" + `Info` "2 yetkinlik daha seç."; matris yine görünür.
- [ ] **MX-04** G: 5–7 seçim · W: sayaç · T: `CheckCircle2` "Uygun aralık."
- [ ] **MX-05** G: 7 seçim · W: 8. yetkinlik tıklanır/Space/Enter · T: **seçilmez**; "En fazla 7 yetkinlik seçebilirsin. Önce birini kaldır." `role="status"` ile okunur; seçilmemiş kutular `aria-disabled="true"` ve odaklanabilir (`disabled` değil).
- [ ] **MX-06** G: 7 seçili, biri kaldırılır · W: tekrar bir yetkinlik seçilir · T: seçim kabul edilir.
- [ ] **MX-07** G: "Genel yönetici" hazır seti · W: tık · T: #1,2,4,5,6,10 seçilir; mevcut seçim varsa önce "Mevcut seçimin değişecek." bildirimi + Geri al.
- [ ] **MX-08** G: "Havacılık operasyon müdürü" seti · W: tık · T: #1,5,6,13,14,15 seçilir.
- [ ] **MX-09** G: `?y=a,b,c,d,e,f,g,h` (8 id) · W: açılır · T: yalnızca ilk 7 seçilir, fazlası yok sayılır.
- [ ] **MX-10** G: varsayılan egzersizler · W: açılır · T: E-Tray, Grup Tartışması, Rol Oyunu, Vaka Analizi sütunları açık; diğer 3 kapalı.
- [ ] **MX-11** G: egzersiz sütunu kapatılır/açılır · W: onay kutusu · T: matris ve yük/kapsam anında güncellenir.
- [ ] **MX-12** G: yalnızca 1 egzersiz açık · W: render · T: `AlertTriangle` "En az 2 egzersiz aç…" uyarısı, dışa aktarma kapalı.
- [ ] **MX-13** G: hücreler · W: render · T: Birincil = dolu çift nokta + "B", İkincil = boş nokta + "İ", yok = "—"; lejant matris üstünde sabit; veriler `competency.exercises` ile birebir.
- [ ] **MX-14** G: birincil hücre · W: tık/Space · T: `aria-pressed` değişir ("puanlanıyor/puanlanmıyor"), kapsam ve yük yeniden hesaplanır; ikincil/yok hücreler etkileşimsiz.
- [ ] **MX-15** G: bir yetkinlik açık egzersizlerde 2 puanlanan birincile sahip · W: satır durumu · T: `CheckCircle2` "2/2 Yeterli".
- [ ] **MX-16** G: 1 birincil · W: satır durumu · T: `AlertTriangle` "1/2 Eksik" + kapalı egzersizlerden birincil olan ilkini öneren "{egzersiz} ekle" düğmesi; tık egzersizi açar ve durum "2/2" olur.
- [ ] **MX-17** G: 0 birincil · W: satır durumu · T: `XCircle` "0/2 Kapsanmıyor".
- [ ] **MX-18** G: egzersizde puanlanan birincil ≤3 / =4 / ≥5 · W: yük satırı · T: sırasıyla "Uygun" (`CheckCircle2`) / "Sınırda" (`Info`) / "Fazla yük — önerilen ≤4 yetkinlik" (`AlertTriangle`) ve çözüm önerisi.
- [ ] **MX-19** G: "Genel yönetici" seti + varsayılan egzersizler · W: yük satırı · T: E-Tray yükü 5 → uyarı görünür; bir birincil hücre kapatılınca uyarı kalkar.
- [ ] **MX-20** G: uyarı var · W: "Uyarılar ({n})" · T: ilk 4 uyarı + "Tümü"; her uyarı ilgili hücreye odak bağlantısıdır; uyarı yoksa "Uyarı yok. Matrisin dengeli görünüyor."
- [ ] **MX-21** G: geçerli matris · W: "Markdown indir" · T: `dm-matris-YYYY-AA-GG.md` iner; içerik: yetkinlikler, matris tablosu, kapsam tablosu, egzersiz yükü, uyarılar, kaynak notu; Türkçe karakterler doğru.
- [ ] **MX-22** G: geçerli matris · W: "CSV indir" · T: `.csv`, UTF-8 **BOM**, ayraç `;`, başlık satırı + son satır "Yük"; Türkçe Excel'de sütunlar doğru ayrılır.
- [ ] **MX-23** G: uyarı varken · W: dışa aktar · T: indirme çalışır, dosyada "Uyarılar" bölümü vardır ve kullanıcıya "Uyarıların dosyaya yazılacak." notu gösterilir.
- [ ] **MX-24** G: "Panoya kopyala" · W: tık · T: Markdown panoya gider, "Kopyalandı" bildirimi.
- [ ] **MX-25** G: "Matrisi temizle" · W: tık · T: seçimler silinir, "Geri al" toast'ı ile geri alınabilir.
- [ ] **MX-26** G: taslak · W: sayfa yenilenir · T: seçimler, açık egzersizler ve kapatılmış hücreler korunur.
- [ ] **MX-27** G: matris `role="grid"` · W: klavye · T: ok tuşları hücre gezer, Space aç/kapa; hücre etiketi "{y} × {e}: birincil, puanlanıyor".
- [ ] **MX-28** G: 375px · W: açılır · T: matris, yetkinlik başına liste satırı + etiketli hücre çipleri; yatay kaydırma yok; üstte sticky özet; "Seç" / "Matris" sekmeleri.

## DEC — DM Gerekli mi? (§9)

- [ ] **DEC-01** G: `/araclar/dm-gerekli-mi` · W: açılır · T: giriş metni + "Başla"; tek birincil.
- [ ] **DEC-02** G: adım 1–6 · W: render · T: her adımda tek soru, "Soru {k}/6" + ilerleme çubuğu, ≤4 seçenek.
- [ ] **DEC-03** G: seçim yok · W: "İleri" · T: ilerlemez; "Bir seçenek seç." gösterilir (aria-disabled).
- [ ] **DEC-04** G: seçim yapıldı · W: seçilir · T: **otomatik ilerlemez**; "İleri" ile geçilir.
- [ ] **DEC-05** G: adım 3 · W: "Geri" · T: adım 2 açılır, önceki yanıt seçili gelir; hiçbir yanıt kaybolmaz.
- [ ] **DEC-06** G: tamamlanan adım göstergesi · W: tıklanır · T: o adıma atlar.
- [ ] **DEC-07** G: 6. adım · W: düğme · T: etiketi "Sonucu gör"; sonuç ekranı açılır.
- [ ] **DEC-08** G: sonuç · W: render · T: öneri başlığı + `description`, "Neden bu öneri?" ile destekleyen ilk 3 yanıt, `nextSteps` (≤4).
- [ ] **DEC-09** G: skorlar eşit ya da fark ≤2 · W: sonuç · T: `AlertTriangle` "Sonuç sınırda: {ikinci} de uygun olabilir."
- [ ] **DEC-10** G: sonuç AC/DC/Alternatif · W: "Ne zaman kullanılmamalı?" · T: bölüme göre 3 uyarı görünür (AC: 3,4,5 · DC: 6,3,5 · Alternatif: 1,2,3), "Tüm durumlar (6)" 6'sını açar; satırlar `AlertTriangle` + metin.
- [ ] **DEC-11** G: sonuç AC/DC · W: aksiyonlar · T: birincil "Matris Oluşturucu'ya geç"; Alternatif ise "Bölüm 1.2'yi oku".
- [ ] **DEC-12** G: sonuç açık · W: sayfa yenilenir · T: aynı sonuç gelir; yanıtlar korunur.
- [ ] **DEC-13** G: "Baştan başla" · W: tık · T: yanıtlar temizlenir ve "Geri al" toast'ı görünür.
- [ ] **DEC-14** G: klavye · W: 1–4, Enter, Alt+← · T: seçim, ileri, geri çalışır.
- [ ] **DEC-15** G: 375px · W: adım ekranı · T: "Geri" ve "İleri" sticky altta, "İleri" sağda ve birincil.

## ORCE — ORCE Stüdyosu (§10)

- [ ] **ORCE-01** G: oturum yok · W: açılır · T: kısa açıklama + "Oturumu başlat (10 not)"; yarım oturum varsa "Devam et ({k}/10)" birincil + "Yeni oturum".
- [ ] **ORCE-02** G: not ekranı · W: render · T: not alıntı olarak gösterilir, "Not {k}/10", adım 1 iki seçenek ("Gözlem", "Yorum") ve ipuçları.
- [ ] **ORCE-03** G: adım 1 · W: seçenek seçilir · T: **anında** geri bildirim (ikon + "Doğru/Yanlış: bu bir {tür}" + `why`); yanıt değiştirilemez.
- [ ] **ORCE-04** G: not `kind='gozlem'` · W: adım 1 geri bildirimi sonrası (doğru ya da yanlış) · T: adım 2 "Hangi yetkinliğin kanıtı?" açılır, 4 seçenek.
- [ ] **ORCE-05** G: not `kind='yorum'` · W: adım 1 sonrası · T: adım 2 **yok**; "Yorumlar yetkinliğe atanmaz. Ham davranışa çevir." notu; "Sonraki not" etkin.
- [ ] **ORCE-06** G: adım 2 seçenekleri · W: aynı not iki kez açılır (yenileme) · T: seçenekler ve sıra aynı (tohumlu); biri doğru yetkinlik, 3 çeldirici tekrarsız.
- [ ] **ORCE-07** G: adım 2 seçimi · W: seçilir · T: anında geri bildirim + doğru yetkinlik adı + "Yetkinliği incele" (`/yetkinlikler/<id>`).
- [ ] **ORCE-08** G: klavye · W: G/Y veya 1/2 (adım 1), 1–4 (adım 2), Enter · T: seçim ve "Sonraki not" çalışır.
- [ ] **ORCE-09** G: oturum yenilenir · W: not 4'te · T: aynı not, daha önce cevaplananlar kilitli, sıra aynı.
- [ ] **ORCE-10** G: oturum bitti · W: özet · T: "{n} nottan {k}'ini doğru sınıfladın."; "Gözlem/yorum ayrımı: a/10" ve "Yetkinlik ataması: b/m" ayrı; ikon+metin.
- [ ] **ORCE-11** G: 3 kez yorumu gözlem sandı, 1 kez tersi · W: özet · T: "En çok karıştırdığın" altında "Yorumu gözlem sandın: 3 kez" öne çıkar (≥2 eşiği); örnek not alıntısı + `why` gösterilir.
- [ ] **ORCE-12** G: aynı yetkinlik çifti ≥2 kez karıştırıldı, yön hatası <2 · W: özet · T: "Çoğunlukla {y1} yerine {y2} seçtin: {n} kez" gösterilir.
- [ ] **ORCE-13** G: hiçbir karışıklık ≥2 değil · W: özet · T: "Belirgin bir karışıklık örüntün yok."; hata 0 ise "Hatasız oturum."
- [ ] **ORCE-14** G: özet · W: aksiyonlar · T: birincil "Yanlışları tekrar et ({n})" (yanlış yoksa "Yeni oturum"), ikincil "BARS Arenası'na geç".
- [ ] **ORCE-15** G: `orceItems`<10 (ya da 5'ten az gözlem/yorum) · W: başlat · T: "Bu oturum için yeterli not yok." EmptyState.
- [ ] **ORCE-17** G: 20 notluk havuz · W: oturum başlar · T: 10 not çekilir (5 gözlem + 5 yorum), karışık sırada; yenilemede aynı 10 not ve sıra.
- [ ] **ORCE-16** G: 375px · W: not ekranı · T: seçenekler tam genişlik, "Sonraki not" sticky altta.

## BARS — BARS Arenası (§11)

- [ ] **BARS-01** G: oturum yok · W: açılır · T: kısa açıklama + "Başla (6 vaka)"; yarım oturumda "Devam et ({k}/6)".
- [ ] **BARS-02** G: vaka ekranı · W: render · T: üstte "Vaka {k}/6 · {aday} · {yetkinlik} · {egzersiz}", bağlam + numaralı kanıt satırları ve puan seçimi aynı ekranda (masaüstü iki sütun, mobil tek sütun).
- [ ] **BARS-03** G: uzman puanı · W: karşılaştırmadan önce · T: uzman puanı/gerekçesi/tuzak metni DOM'da yok (ekran okuyucuya da kapalı).
- [ ] **BARS-04** G: puan alanı · W: render · T: 1–5 tek `radiogroup`; her seçenek "{puan} {etiket}"; "Uzmanla karşılaştır" puan seçilene dek aria-disabled.
- [ ] **BARS-05** G: çıpalar · W: "Çıpaları gizle" · T: seçenekler yalnızca etiket gösterir; tercih `dm:pref.anchors` ile yenilemede korunur; varsayılan görünür; çıpa metni `competency.bars` ile birebir.
- [ ] **BARS-06** G: puan seçildi · W: "Uzmanla karşılaştır" · T: puan kilitlenir (değiştirilemez); "Senin puanın / Uzman puanı", fark rozeti, gerekçe açılır; odak başlığa taşınır.
- [ ] **BARS-07** G: fark 0 · W: rozet · T: `CheckCircle2` + "Uzmanla aynı puan".
- [ ] **BARS-08** G: fark 1 (sen 3, uzman 4) · W: rozet · T: `AlertTriangle` + "1 puan fark" + "Uzmandan 1 puan daha düşük verdin."
- [ ] **BARS-09** G: fark ≥2 · W: rozet · T: `OctagonX` + "{n} puan fark" + yön cümlesi.
- [ ] **BARS-10** G: rozetler gri tonlama · W: görsel · T: üç durum ikon ve metinle ayırt edilir (G-03).
- [ ] **BARS-11** G: vakada `trapBias` var · W: karşılaştırma sonrası · T: "Bu vakadaki tuzak: …" görünür; yoksa bu blok hiç render edilmez.
- [ ] **BARS-12** G: son vaka · W: karşılaştırma sonrası · T: birincil "Profilimi gör".
- [ ] **BARS-13** G: sapmalar +1,+1,0,+1,+1,0 (`d̄`≈+0,67) · W: profil · T: "hoşgörü eğilimi" (ikon `ArrowUp`), cümle "Uzmandan ortalama 0,7 puan yüksek verdin…".
- [ ] **BARS-14** G: `d̄`=−0,5 · W: profil · T: "katılık eğilimi" (sınır dahil); `d̄`=+0,4 → "Dengeli".
- [ ] **BARS-15** G: profil · W: render · T: 6 satırlık tablo (vaka, sen, uzman, fark rozeti), "Birebir aynı puan: {k}/6", "Ortalama mutlak fark: {x}", "6 vaka kesin hüküm değil, bir işarettir."
- [ ] **BARS-16** G: 6 puanın ≥4'ü 3 · W: profil · T: "Çoğu puanın 3…" merkezi eğilim satırı çıkar; aksi halde çıkmaz.
- [ ] **BARS-17** G: `trapBias`lı vakada fark ≥1 · W: profil · T: "Bu tuzaklara düşmüş olabilirsin" listesinde (ilk 4) o vaka yer alır.
- [ ] **BARS-18** G: 3. vakada çıkılır · W: profil istenir · T: "Geçici profil (3/6 vaka)" etiketi; yenilemede 3. vakadan devam.
- [ ] **BARS-19** G: `?yetkinlik=<id>` · W: oturum başlar · T: o yetkinliğin vakaları önce gelir; toplam hâlâ 6.
- [ ] **BARS-20** G: `barsCases`<6 · W: başlat · T: "Bu arena için yeterli vaka yok." EmptyState.
- [ ] **BARS-21** G: klavye · W: 1–5, Enter, C · T: puan, karşılaştır/sonraki, çıpa anahtarı çalışır.
- [ ] **BARS-22** G: 375px · W: vaka ekranı · T: kanıt → puan sırası, "Uzmanla karşılaştır" sticky altta, taşma yok.

## FB — Geri Bildirim simülasyonu (§12)

- [ ] **FB-01** G: giriş · W: açılır · T: kısa açıklama + "Görüşmeyi başlat"; yarım görüşmede "Devam et".
- [ ] **FB-02** G: görüşme · W: başlar · T: ilk düğüm = `feedbackStartId`; katılımcı mesajı solda, kişi ikonu + "Katılımcı"; sohbet `role="log"`.
- [ ] **FB-03** G: düğüm · W: render · T: 2–4 seçenek `radiogroup` + birincil "Söyle"; seçim yokken "Söyle" aria-disabled.
- [ ] **FB-04** G: seçim · W: "Söyle" · T: kullanıcı balonu sağda eklenir, bar güncellenir, delta etiketi ikon+metin ("Açıklık +1", `ArrowUp`), ~600 ms sonra yeni katılımcı mesajı gelir (reduced-motion: anında, "yazıyor" yok).
- [ ] **FB-05** G: açıklık hesabı · W: Σdelta=+3 · T: değer 80 → kademe "Açık"; Σdelta=−4 → 10 → "Savunmada"; sınırlar 0–100'e kırpılır; kademe sınırları 29/30 ve 69/70.
- [ ] **FB-06** G: bar · W: ekran okuyucu · T: `role="meter"`, `aria-valuenow` ve `aria-valuetext="Açıklık: Temkinli"`; kademe metni bar yanında görünür.
- [ ] **FB-07** G: koç notu · W: ilk görünüm · T: kapalı ("Koç notu", `aria-expanded=false`); tıklanınca `option.note` açılır; "Koç notlarını açık tut" tercihi yenilemede korunur.
- [ ] **FB-08** G: yeni seçenekler geldi · W: render · T: odak ilk seçeneğe taşınır, sohbet otomatik alta iner ama odağı çalmaz.
- [ ] **FB-09** G: "Son seçimi geri al" · W: tık · T: son kullanıcı balonu ve sonrasındaki katılımcı satırı kalkar, bar ve tur sayacı geri gelir; tur 1'de pasif.
- [ ] **FB-10** G: `option.next=null` · W: seçilir · T: "Görüşme bitti." + özet açılır.
- [ ] **FB-11** G: seçenekler `criteria` taşıyor · W: özet · T: SBI / Empati / IDP üç satır, her biri ikon+metin: Gösterdin (`CheckCircle2`) / Kısmen (`CircleDashed`) / Gösteremedin (`XCircle`) / Bu yolda fırsat çıkmadı (`Minus`); kural §12'ye uygun.
- [ ] **FB-12** G: veride `criteria` yok · W: özet · T: rubrik bölümü render edilmez (boş kutu yok); açıklık ve yol özeti gösterilir.
- [ ] **FB-13** G: özet · W: "Seçtiğin yol" · T: her tur için yanıt + delta + koç notu; ilk 4 görünür, "Tümü" açar.
- [ ] **FB-14** G: özet · W: aksiyonlar · T: birincil "Farklı bir yol dene" (yeni oturum, tercihler korunur), ikincil "Geri bildirim rehberini aç (Şablon 6)".
- [ ] **FB-15** G: görüşme sürerken · W: yenileme · T: aynı yol animasyonsuz yeniden oynatılır, bar aynı değerde.
- [ ] **FB-16** G: `next` var olmayan düğüme işaret eder · W: seçilir · T: "Görüşme yüklenemedi. Baştan başla; ilerlemen korunur." EmptyState, çökme yok.
- [ ] **FB-17** G: klavye · W: 1–4, Enter · T: seçenek seçilir, Söyle tetiklenir.
- [ ] **FB-18** G: 375px · W: görüşme · T: yanıt alanı ve "Söyle" ekran altında sabit, sohbet üstte kayar, taşma yok.
