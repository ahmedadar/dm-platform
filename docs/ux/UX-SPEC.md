# DM Atölye — UX Spesifikasyonu

Sahip: Claude UX Tasarım. Görsel sistem (renk, font, token) AGY Tasarım'ındır; bu belge akış, bilgi mimarisi, davranış, durum ve metin kararlarını verir.
Kaynaklar: `ARCHITECTURE.md`, `src/data/types.ts`, bilgi tabanı 01 (§1.2), 02 (§2.1, §2.4), 04 (Şablon 3–6), 07. Kurallar: ui-craft `critique-rubric.md` + `craft-floor.md`.
Metinler: `MICROCOPY.md`. Test edilebilir kriterler: `ACCEPTANCE.md`. Kriter kimlikleri (`HOME-03` gibi) bu belgedeki ekranlarla eşleşir.

---

## 0. Ortak kurallar (tüm ekranlar için bağlayıcı)

| # | Kural |
| :-- | :-- |
| K1 | **Tek birincil aksiyon.** Her ekranda yalnızca bir `primary` buton. İkincil ≤2, gerisi metin bağlantısı. |
| K2 | **≤4 görünür seçenek** (karar noktasında). Yorum: kural *eylem/karar* sayısına uygulanır. Veri listeleri (15 yetkinlik, 8 makale, 36 terim) gruplanır/aranır/süzülür; tek seferde 4'ten fazla *karar* istenmez. İstisna: tek bir sıralı ölçek (BARS 1–5) tek karardır. |
| K3 | **Renk tek başına anlam taşımaz.** Her durum = ikon (lucide) + metin. Doğru/yanlış/uyarı/hata için ikon adı belirtilmiştir. |
| K4 | **Her veri ekranı 5 durum tanımlar:** boş, yükleniyor, hata, kısmi (devam ediyor), tamamlandı. İçerik statik/bundle'lı olduğundan "yükleniyor" çoğu ekranda yoktur ("—" yazılmıştır). |
| K5 | **Otomatik kayıt.** Kullanıcı girdisi (yanıt, not, taslak) her değişimde `localStorage`'a yazılır; "Kaydet" butonu yoktur. Sayfa yenilense, sekme kapansa kaldığı yerden döner. |
| K6 | **Geri alınabilirlik.** Yıkıcı eylemler (sıfırla, notu sil) 8 sn'lik "Geri al" toast'ı ile yapılır; geri alınamayanlar onay ister. |
| K7 | **Klavye:** her akış Tab/Shift+Tab, Enter/Space, Esc ile yapılır; ek kısayollar yalnızca hızlandırıcıdır ve ekranda ipucu olarak yazılır. Odak halkası her zaman görünür. Girdi alanındayken tek tuşlu kısayollar devre dışıdır. |
| K8 | **Mobil 375px:** tek sütun, yatay kaydırma yok (matris dahil), dokunma hedefi ≥44×44 px, birincil buton ekranın altında (başparmak bölgesi, `sticky bottom`). |
| K9 | **Duyuru:** geri bildirim/sonuç değişimleri `aria-live="polite"` bölgesinde okunur; odak, yeni içeriğin başlığına (`tabIndex=-1`) taşınır, kaybolmaz. |
| K10 | **Hareket:** `prefers-reduced-motion` açıkken animasyon yok (anında geçiş). Hareket yalnızca durum değişimini açıklamak için (bar dolumu, panel açılışı). |
| K11 | **Dil:** "sen" dili. Terim ilk geçişte `Türkçe (English)`, sonra kısaltma. Ayrıntı `MICROCOPY.md`. |
| K12 | **Modal yalnızca** odak hapsi gereken yerde: Ctrl+K paleti, mobil menü/içindekiler sayfası, onay penceresi. Diğer her şey sayfa içi (inline). |
| K13 | **Yasaklar (craft-floor):** hero-metrik şablonu, aynı boy 3'lü kart ızgarası, iç içe kart, eyebrow/kicker, anlamsız numaralandırma, emoji/unicode ikon. Sıra bilgi taşıyorsa numara serbest (öğrenme seviyeleri, adım sayacı). |
| K14 | **Depolama yoksa** (gizli mod/kota): kalıcı olmayan bellek moduna düş; sayfa üstünde tek satır uyarı bandı. Akış kesilmez. |

### 0.1 Bilgi mimarisi ve gezinme (Shell uygular)

Üst menü (5): **Ana Sayfa · Öğren · Kütüphane · Pratik · Araçlar**. Sağda yardımcı: **Ara** (Ctrl+K), **Sözlük**.
Yeni rota gerekmez: her ana öğe varsayılan rotasına gider; bölüm içinde **ikincil sekme çubuğu** (≤4) kardeşleri gösterir.

| Ana öğe | Varsayılan | İkincil çubuk (aynı bölümdeki sayfalar) |
| :-- | :-- | :-- |
| Öğren | `/ogren` | Öğrenme yolu · Vakalar (`/vakalar`) |
| Kütüphane | `/kutuphane` | Makaleler · Yetkinlikler · Egzersizler · Şablonlar |
| Pratik | `/pratik/orce` | ORCE Stüdyosu · BARS Arenası · Geri Bildirim |
| Araçlar | `/araclar/matris` | Matris Oluşturucu · DM Gerekli mi? |

- Sözlük (`/sozluk`) ve Ctrl+K başlıkta yardımcı bağlantıdır; sözlük ikincil çubukta yer almaz.
- Aktif öğe `aria-current="page"`; detay sayfalarında breadcrumb: `Kütüphane › Yetkinlikler › Analitik Düşünme`.
- Mobil: menü düğmesi (etiketli "Menü") → tam ekran sayfa; 5 öğe + alt bağlantıları açık listelenir. Ara düğmesi ayrı, başlıkta.
- Footer: "İlerlememi sıfırla" (onaylı), "Verilerin yalnızca bu tarayıcıda saklanır" notu.

### 0.2 İlerleme verisi sözleşmesi (öneri → Shell `progress.ts`)

Tüm anahtarlar `dm:` önekli; her kayıtta `updatedAt` (ISO) bulunur. Ana sayfa "kaldığın yerden devam" kararı bu zaman damgalarını okur.

| Anahtar | Şekil (özet) |
| :-- | :-- |
| `dm:quiz:<levelId>` | `{ best, last, attempts, lastWrongIds[], session?: { mode:'full'\|'wrong', qids[], answers{qid→index}, checked[], idx } }` |
| `dm:read:<slug>` | `{ read, pct, readAt? }` |
| `dm:case:<id>` | `{ notes, revealed, found[] }` (found = "ben de bulmuştum" işaretli hata indeksleri) |
| `dm:orce` | `{ session?: { order[], answers{id→{kind, comp?}}, idx }, last?: {...özet} }` |
| `dm:bars` | `{ session?: { order[], scores{caseId→1..5}, idx }, last?: { meanSigned, meanAbs, exact } }` |
| `dm:feedback` | `{ session?: { path[{nodeId, optionIdx}] }, last?: { openness, rubric } }` |
| `dm:matrix` | `{ competencyIds[], exerciseIds[], off[] ("<compId>:<exId>") }` |
| `dm:decision` | `{ answers[6] (index\|null), completedAt? }` |
| `dm:pref` | `{ anchors:boolean, coachOpen:boolean }` |

### 0.3 Veri/Shell istekleri (types.ts dokunulmaz; yöneticiye iletilir)

1. **`FeedbackOption.criteria?: ('sbi'|'empati'|'idp')[]`** — bitiş rubriği için gerekli (bkz. §12). Gelene kadar rubrik gizlenir, yalnızca açıklık özeti gösterilir.
2. **Geri bildirim başlangıç düğümü:** `feedbackStartId` (mevcut, `fb-01`) kullanılır; ağaç `feedbackTree`.
3. **DecisionQuestion.options ≤4** olmalı (K2).
4. **Veri sayıları (doğrulandı):** `barsCases` = 6; `orceItems` = 20 (10 gözlem + 10 yorum) → ORCE oturumu havuzdan **10 not** çeker (5 gözlem + 5 yorum, oturum tohumlu); `decisionQuestions` = 6. Havuz <10 ise oturum hata EmptyState'i gösterir.
5. **`progress.ts`** §0.2 şemasını ve `getResumeCandidate()` / `getNextStep()` yardımcılarını (§2.2) sağlamalı.
6. **Matris dışa aktarma:** `lib/download.ts` UTF-8 (CSV'de BOM) desteklemeli.

### 0.4 Sapma/varsayım kaydı

- BARS fark eşikleri: bilgi tabanı 07 (±0.5/±1.0/≥1.5) kullanıcı puanları tam sayı olduğundan **brief'teki ±0 / ±1 / ≥2** olarak uygulanır.
- Matris "puanlanıyor" anahtarı (hücre aç/kapa) bilgi tabanında yoktur; "egzersiz başına yük" ölçütünü anlamlı kılmak için eklenmiş UX kararıdır (§8).

---

## 1. Kabuk: Global arama (Ctrl+K)

- **Amaç:** Herhangi bir içeriğe tek hamlede git. **Birincil aksiyon:** seçili sonucu aç (Enter).
- **Açılış:** Ctrl+K / Cmd+K, `/` (girdi dışındayken), başlıktaki "Ara" düğmesi. Esc veya dışarı tık kapatır; odak açan öğeye döner.
- **Wireframe**
```
┌ Ara ─────────────────────────────────────┐
│ [ ara…                              Esc ]│
│ Yetkinlikler                             │
│   Analitik Düşünme ve Problem Çözme      │
│   Karar Verme ve Muhakeme                │
│ Sözlük                                   │
│   Halo / Boynuz Etkisi (Halo / Horn…)    │
│ Makaleler · Egzersizler · Şablonlar …    │
│ ↑↓ gezin · Enter aç · Esc kapat          │
└──────────────────────────────────────────┘
```
- **Sonuç grupları** (sabit sıra, boş olan gizlenir): Sayfalar & Araçlar · Yetkinlikler · Egzersizler · Sözlük · Makaleler · Şablonlar · Vakalar. Grup başına ilk **4** sonuç; 4'ten fazlaysa "{n} sonucun tamamı" satırı (Enter ile grubu genişletir).
- **Eşleştirme:** Türkçe duyarlı (`İ/ı`, `ş`, `ğ`, `ü`, `ö`, `ç` ayrımsız; "ogren" → "Öğren"), başlık+TR+EN terim+kısa tanım. Başlık eşleşmesi tanım eşleşmesinden önce.
- **Boş sorgu:** "Son açtıkların" (≤4, `dm:pref` dışı oturum listesi) + "Sayfalar" (4 giriş). İlk kullanımda yalnızca Sayfalar.
- **Boş sonuç:** "“{q}” için sonuç yok. Yazımı kontrol et ya da Sözlük'te ve Kütüphane'de ara." + iki bağlantı. Girdi silinmez.
- **Klavye:** ↑/↓ sonuç (gruplar arası da), Home/End ilk/son, Enter aç, Esc kapat, Tab odağı hapseder (girdi ↔ liste). Sonuç listesi `role="listbox"`, girdi `aria-activedescendant`.
- **Mobil:** tam ekran sayfa, girdi üstte, klavye açıkken liste kaydırılır; kapat düğmesi etiketli.
- **İlerleme:** yok. Sonuç satırında okunmuş makale için "Okundu" ikon+metin.

---

## 2. `/` Ana sayfa

**Amaç:** Geri dönen kullanıcı bıraktığı yerden bir tıkla devam eder; ilk kez gelen tek net yola girer.
**Birincil aksiyon:** *Devam kartındaki tek buton* (geri dönen) / "Seviye 1'e başla" (ilk kez).
**Görünür seçenek:** 1 birincil + 1 metin bağlantısı + 4 giriş satırı (giriş satırları gezinmedir, karar değil).
**Yasak:** hero-metrik, aynı boy kart ızgarası. Giriş satırları kart değil, ayraçlı liste satırıdır; ilerleme sözcükle yazılır.

### 2.1 Wireframe (geri dönen)
```
DM Atölye
Kaldığın yerden devam et
┌──────────────────────────────────────────────┐
│ BARS Arenası · 3. vaka                       │  ← en güncel yarım iş
│ 2 vaka tamamlandı, dün bıraktın.             │
│ [ Devam et ]                  Sıradaki öneri: Seviye 2 testi → │
└──────────────────────────────────────────────┘
Başka bir yerden başla
Öğren          Öğrenme yolu, vakalar · 1/3 seviye tamamlandı
Kütüphane      Makaleler, yetkinlikler, egzersizler, şablonlar · 3/8 makale okundu
Pratik         ORCE, BARS, geri bildirim · 1/3 simülasyon denendi
Araçlar        Matris oluşturucu, DM gerekli mi? · matris taslağın var
```
### 2.2 "Kaldığın yerden devam" karar kuralı

**Adım 1 — Yarım kalan iş var mı?** Aşağıdaki adaylardan koşulu sağlayanların içinden **`updatedAt` en yeni olan** seçilir. Eşitlikte sıra: A > C > B > D > E.

| | Aday | Koşul | Kart metni | Hedef |
| :-- | :-- | :-- | :-- | :-- |
| A | Test oturumu | `quiz.session` var ve 1–4 soru işaretli | "Seviye {n} testi · {k}. sorudan" | `/ogren/<id>?test=1` |
| B | Makale | `read=false` ve `pct` 5–95 | "{Bölüm başlığı} · %{pct} okundu" | `/kutuphane/<slug>` (kaldığı yere kaydırır) |
| C | Simülasyon | `orce/bars/feedback.session` bitmemiş | "BARS Arenası · {k}/6 vaka" vb. | ilgili `/pratik/*` |
| D | Vaka | `notes` dolu, `revealed=false` | "Vaka: {başlık} · notların hazır" | `/vakalar/<id>` |
| E | Araç taslağı | matris ≥1 yetkinlik seçili ve dışa aktarılmamış **ya da** karar aracı 1–5 adım yanıtlı | "Matris taslağı · {n} yetkinlik" / "DM gerekli mi? · {k}/6" | ilgili `/araclar/*` |

- Seçilen işin yaşı ≥60 gün ise kart metnine "{n} ay önce" eklenir; yine de gösterilir.
- Kart ikinci satırı: göreli zaman ("dün bıraktın", "3 saat önce").

**Adım 2 — Yarım iş yoksa "Sıradaki adım" (kart başlığı "Sıradaki adın"):** ilk eşleşen kural kazanır.

| Sıra | Koşul | Öneri |
| :-- | :-- | :-- |
| N1 | `baslangic → orta → ileri` sırasında henüz denenmemiş (`attempts=0`) ilk seviye | "Seviye {n}: {başlık}" → `/ogren/<id>` |
| N2 | `best < 4/5` olan en düşük seviye | "Seviye {n}: yanlışları tekrar et" → `/ogren/<id>?test=1` |
| N3 | ORCE → BARS → Geri bildirim sırasında hiç tamamlanmamış ilk simülasyon | `/pratik/*` |
| N4 | Okunmamış ilk makale (no sırasıyla) | `/kutuphane/<slug>` |
| N5 | Hepsi tamam | "Her şeyi tamamladın. Pratiği tazele:" → en eski tamamlanan simülasyon |

- Yarım iş varken sağ altta tek satır metin bağlantısı "Sıradaki öneri: …" gösterilir (N kuralından; yarım işle aynıysa gizlenir).

### 2.3 İlk kez gelen
Hiç `dm:` kaydı yok ⇒ devam kartı yerine **tek yol**:
```
DM Atölye
Değerlendirme ve Gelişim Merkezi (DM) uygulamasını yaparak öğren.
[ Seviye 1'e başla ]   ← /ogren/baslangic
Bu alanda deneyimlisin? Kütüphaneye göz at →
Başka bir yerden başla  (4 giriş, ilerleme metni yok → kısa açıklama)
```
- Giriş satırı alt metni: Öğren "3 seviye, her biri 5 soruluk test", Kütüphane "8 bölümlük bilgi tabanı", Pratik "Gözlem, puanlama ve geri bildirim alıştırmaları", Araçlar "Matris kur, DM gerekli mi karar ver".
- Alt not: "İlerlemen yalnızca bu tarayıcıda saklanır." (Info ikonu).

### 2.4 Durumlar / klavye / mobil
- **Boş:** §2.3. **Yükleniyor:** yok (yerel). **Hata:** depolama okunamadı ⇒ §2.3 gösterilir + K14 bandı. **Tamamlandı:** N5.
- **Klavye:** tek Tab sırası: devam düğmesi → metin bağlantısı → 4 giriş. Enter devam düğmesini tetikler.
- **Mobil:** devam bloğu tam genişlik, düğme bloğun altında tam genişlik; giriş satırları tek sütun, alt metin 2 satıra kırılır.
- **İlerleme:** giriş satırlarında sözcüklü özet (örn. "1/3 seviye tamamlandı"); büyük sayı/ilerleme halkası yok.

---

## 3. `/ogren` ve `/ogren/:levelId` — Öğrenme yolu ve test

### 3.1 `/ogren` (yol listesi)
- **Amaç:** Hangi seviyeden devam edeceğini bil. **Birincil:** önerilen seviyenin düğmesi ("Seviye 2'ye devam et"). Kilit yok; hepsi açık.
- **Hiyerarşi:** başlık → 3 seviye **liste satırı** (sıra numarası anlamlı: önerilen sıra). Önerilen satır (Ana sayfa N1/N2 kuralı) büyütülmüş + "Önerilen" etiketi + düğme; diğerleri metin bağlantılı satırlar. Satır: seviye no, başlık, alt başlık, süre, hedef kitle (muted), durum.
- **Durum metni:** "Başlanmadı" · "Okuma: 2/4 modül" · "Test: en iyi 4/5" · "Test: yanlışlarını tekrar edebilirsin".
- **Önerilen sıra notu (kilit yok):** Seviye 2/3 açılırken önceki seviyenin testi çözülmediyse satırda "Önce Seviye 1 önerilir" ikon+metin; tıklama engellenmez.
- **Durumlar:** boş — yok (3 seviye sabit); hata — veri yok ⇒ EmptyState "Öğrenme yolu yüklenemedi" + "Ana sayfaya dön".
- **Klavye/mobil:** satırlar Tab ile; mobil tek sütun, önerilen satır üstte.

### 3.2 `/ogren/:levelId` (seviye sayfası)
- **Amaç:** Hedefleri gör, ilgili bölümleri oku, testi çöz. **Birincil (duruma bağlı, tek):**

| Durum | Birincil | İkincil |
| :-- | :-- | :-- |
| Hiçbir modül okunmadı, test yok | "İlk modülü oku: {başlık}" | "Testi şimdi çöz" |
| Okuma başladı/bitti, test yok | "Testi başlat" | — |
| Test yarım | "Teste devam et ({k}. soru)" | "Baştan başla" |
| Test bitti, yanlış var | "Yanlışları tekrar et ({n})" | "Testi yeniden çöz" |
| Test bitti, hepsi doğru | "Sıradaki seviye: {başlık}" | "Testi yeniden çöz" |

- **Hiyerarşi:** `PageHeader` (başlık, alt başlık, süre, hedef kitle) → Hedefler (4 madde) → Modüller (`articleSlugs` → satır listesi: bölüm adı, dk, okundu/okunuyor) → İlgili pratik (`extraLinks`, ≤4) → Test bloğu (durum + birincil düğme).
- **Mobil:** hedefler `details` (kapalı, ilk seviye açık); test bloğu sayfa sonunda; birincil düğme sticky alt.

### 3.3 Test (aynı rota, `?test=1`; `?test=wrong` yanlış tekrarı)
URL parametresi sayfa yenilemede ve geri düğmesinde modu korur; Geri düğmesi testi kapatır (oturum kayıtlı).

```
Seviye 2 testi                       Testten çık
Soru 3/5   ✓ ✗ ● ○ ○                     ← ikonlu segmentler
Bütünleştirme toplantısında ... hangisi doğrudur?
 ( ) A  ...
 (•) B  ...
 ( ) C  ...
 ( ) D  ...
[ Kontrol et ]
```
- **Soru başına tek seçim:** `radiogroup`, 4 seçenek (A–D). Seçim yapılmadan "Kontrol et" `aria-disabled` + ipucu "Bir seçenek seç."
- **Kontrol et →** seçenekler kilitlenir; panel açılır (odak panel başlığına): doğruysa `CheckCircle2` "Doğru", yanlışsa `XCircle` "Yanlış — doğru cevap: {harf}" + `explanation`. Seçeneklerde etiket: "Senin cevabın" / "Doğru cevap" (renk dışı metin+ikon). Düğme "Sonraki soru"; son soruda "Sonucu gör".
- **Segmentler:** `○` bekliyor, `●` şu an, `CheckCircle2` doğru, `XCircle` yanlış; her biri `aria-label` ("Soru 2: yanlış").
- **Klavye:** 1–4 / A–D seçer, Enter kontrol/sonraki. ↑↓ radio standardı. Esc testten çıkarmaz.
- **Zaman sınırı yok. Karıştırma yok** (`correctIndex` sabit, devam tutarlı).
- **Sonuç ekranı:**
  - Başlık cümlesi (dev sayı yok): "5 sorudan 4'ünü doğru yanıtladın."
  - Skor satırı: "Yeni en iyi skorun." / "En iyi skorun 4/5 olarak kaldı." (**en iyi skor yalnızca tam 5 soruluk denemeyle güncellenir**, yalnızca artar).
  - 5 satırlık soru listesi (✓/✗ + prompt 1 satır); satır açılınca doğru cevap + açıklama.
  - Aksiyonlar: birincil "Yanlışları tekrar et ({n})" (yanlış varsa) / "Sıradaki seviyeye geç"; ikincil "Testi yeniden çöz"; metin "Seviyeye dön".
- **Yanlışları tekrar et:** yalnızca son denemedeki yanlış sorular, aynı akış. Bitişte: "{n} yanlıştan {m}'ini düzelttin." En iyi skoru değiştirmez; `lastWrongIds` güncellenir (düzeltilenler çıkar).
- **Durumlar:** boş — seviye `quiz.length≠5` ise EmptyState (veri hatası); hata — bilinmeyen `levelId` ⇒ "Bu seviye bulunamadı" + `/ogren` bağlantısı; kısmi — yenilemede aynı soruya döner, işaretli yanıtlar kilitli; tamamlandı — sonuç ekranı kalıcı (yeniden açınca seviye sayfasında özet).
- **Mobil:** seçenekler tam genişlik (≥44px yükseklik), "Kontrol et/Sonraki" sticky alt.
- **İlerleme:** seviye satırında "Test: en iyi 4/5"; Ana sayfa A kuralı.

---

## 4. `/kutuphane` ve `/kutuphane/:slug`

### 4.1 Liste
- **Amaç:** Bir bölümü seç. **Birincil:** "Sıradaki bölümü oku: {başlık}" (ilk okunmamış; yarımsa "Devam et · %{pct}").
- **Hiyerarşi:** `PageHeader` + birincil → 8 bölüm **liste satırı** (no, başlık, özet 2 satır, dk, durum). Durum: "Okunmadı" (boş daire) / "Okunuyor %{pct}" (`BookOpen`) / "Okundu" (`CheckCircle2`).
- **Satır sayısı 8** → veri listesi (K2): gruplama gerekmez, sıralı numara anlamlı.
- **Durumlar:** hata — bundle'da md yok ⇒ EmptyState "Bu bölümün metni yüklenemedi" + yeniden dene; tamamlandı — "Tüm bölümleri okudun" satırı listenin üstünde.
- **Mobil:** satır tek sütun, özet 2 satır kırpılır.

### 4.2 Okuyucu
```
Kütüphane › Bölüm 2                                  ▮▮▮▯▯ %42 (üst ince çubuk)
Yetkinlik Kütüphanesi ve Matris       18 dk · Okunuyor        [ Okundu işaretle ]
┌──────────────────────────────┐ ┌ İçindekiler ┐
│ metin (65–75ch)  [Güçlü Kanıt]│ │ 2.1 Tasarım ilkeleri │ ← yapışkan
│ …                            │ │ ▸ 2.2 Genel Çekirdek │    sağda
└──────────────────────────────┘ └──────────────────────┘
Önceki: Bölüm 1 …                         Sonraki: Bölüm 3 …
```
- **Birincil:** "Okundu işaretle" (bölüm sonunda ve başlıkta aynı durum). İşaretlenince düğme "Okundu · Geri al" (`aria-pressed=true`) olur ve **birincil "Sonraki bölüm" olur**.
- **İçindekiler (TOC):** `h2` seviyesi görünür; aktif `h2`'nin `h3`'leri açılır (progressive disclosure). Masaüstü: **sağda yapışkan** (içerik solda). Aktif öğe `aria-current="location"` (IntersectionObserver). Tık → bölüme kaydır + odak başlığa (`scroll-margin-top` başlık yüksekliği kadar).
- **Mobil:** başlık altında sticky "İçindekiler" düğmesi → alt sayfa (sheet), kapat/Esc; seçim sheet'i kapatır.
- **Okuma ilerlemesi:** üstte ince çubuk (`role="progressbar"`, `aria-valuenow`) + TOC başında "%{pct}". Kaydırma 1 sn throttle ile `pct` yazar. Otomatik "okundu" **yapılmaz** (kullanıcı kontrolü); %90'dan sonra düğme altında ipucu "Bölümü bitirdin gibi görünüyor."
- **Devam:** `5<pct<95` ise girişte üstte tek satır "Kaldığın yerden devam et (%42)" bağlantısı; tık kaydırır.
- **Önceki/Sonraki:** sayfa sonunda iki bağlantı (ilk bölümde önceki, sonda sonraki yok → "Kütüphaneye dön").
- **Kanıt rozeti:** metindeki `[Güçlü Kanıt]` vb. `EvidenceBadge` olur; `tabIndex=0`, `role="button"`, `aria-describedby`.
  - Odak/hover (200 ms gecikme) / mobilde dokunma → tooltip: etiket + tek cümle + "Kanıt matrisi (Bölüm 8.3) →".
  - Esc kapatır; odak rozetten ayrılınca kapanır; hover içeriğine fare girince kapanmaz.

| Rozet | Tooltip |
| :-- | :-- |
| Güçlü Kanıt | Hakemli meta-analizlerle doğrulanmış bulgu. |
| Standart | Uluslararası standart, mesleki ilke veya mevzuata dayanır. |
| Uygulayıcı Deneyimi | Saha pratiğine dayanır; kurumuna göre uyarlaman gerekir. |
| Sınırlı | Literatür sınırlı; tek bir değer doğrulanamadı. |

- **Durumlar:** yükleniyor — yok (eager); hata — bilinmeyen `slug` ⇒ "Bu bölüm bulunamadı" + liste bağlantısı; tamamlandı — "Okundu" çipi + Sonraki birincil.
- **Klavye:** "İçeriğe geç" skip link; TOC Tab ile; `h` ile gezinme ekran okuyucu yerelidir. Tablolar `overflow-x:auto` kapsayıcıda, odaklanabilir.
- **İlerleme:** satırlarda ve Ana sayfa B kuralında görünür.

---

## 5. `/yetkinlikler` ve `/yetkinlikler/:id`

### 5.1 Liste
- **Amaç:** Yetkinliği bul. **Birincil:** yok (gezinme); odak: süzgeç. K1 gereği sayfada birincil buton yoktur; etkileşim satır bağlantılarıdır.
- **Hiyerarşi:** başlık → süzgeç sekmeleri (3: "Tümü (15)", "Genel (12)", "Havacılık/HRO (3)") → liste satırları (no, ad, adEn muted, taksonomi muted, tanım 1 satır). Kart ızgarası yok.
- **Durumlar:** boş (süzgeçte sonuç yok) — olmaz; hata — veri yok ⇒ EmptyState. **Mobil:** satır tek sütun.

### 5.2 Detay
```
Kütüphane › Yetkinlikler › Analitik Düşünme
Analitik Düşünme ve Problem Çözme (Analytical Thinking & Problem Solving)   [Genel]
Arthur (…) · Bartram (…)
Tanım…
┌ BARS merdiveni ───────────────┐
│ 5 Rol Modeli / Üstün   …      │
│ 4 Güçlü / İleri        …      │
│ 3 Yetkin / Rol Standardı  ◂ rol standardı │
│ 2 Gelişime Açık        …      │
│ 1 Yetersiz / Riskli    …      │
└───────────────────────────────┘
Pozitif göstergeler      │ Negatif göstergeler
…                        │ …
Hangi egzersizlerde gözlenir: Birincil [Vaka Analizi] [E-Tray] …  İkincil [Grup Tartışması]
Sık yapılan gözlem hataları (Callout)
```
- **Birincil (koşullu, tek):** "Bu yetkinlikle BARS'ta pratik yap" — yalnızca `barsCases`'te bu yetkinlik varsa; → `/pratik/bars?yetkinlik=<id>`. Yoksa birincil yok. İkincil metin bağlantısı: "Matrise ekle" → `/araclar/matris?y=<id>`.
- **BARS merdiveni:** dikey, **5 üstte → 1 altta**; her basamak: sayı + etiket + metin. 3. basamakta metin etiketi "Rol standardı" (ikon `Target`). Basamak anlamı etiket metniyle taşınır; renk yalnızca destekleyicidir.
- **Pozitif/Negatif:** masaüstünde yan yana (2 sütun, başlıklar `Plus`/`Minus` ikon + metin); **mobilde `Tabs`** ("Pozitif (4)" · "Negatif (4)"), varsayılan Pozitif; sekmeler ok tuşlarıyla.
- **Egzersiz bağlantıları:** `exercises[]` → "Birincil" ve "İkincil" iki grup; her biri `/egzersizler/:id` bağlantısı (`note` varsa `title`/alt satır). Boş grup gizlenir.
- **Durumlar:** hata — bilinmeyen `id` ⇒ "Yetkinlik bulunamadı" + liste bağlantısı. **Klavye:** sekmeler, bağlantılar Tab. **Mobil:** merdiven tek sütun, sayı solda.
- **İlerleme:** yok (referans içerik).

---

## 6. Referans sayfaları: Egzersizler, Şablonlar, Sözlük

### 6.1 `/egzersizler` ve `/:id`
- **Liste:** 7 satır (ad, adEn, süre, oran, sanal uygunluk); süzgeç yok. Birincil yok.
- **Detay:** başlık + hızlı bilgi satırı (süre, oran, sanal uygunluk) → `Tabs` (4): **Genel** (amaç, odak) · **Adımlar** (`steps`, numaralı — sıra bilgi taşır) · **Hatalar** (`mistakes`, `facilitatorNotes`) · **Uygunluk** (`suitable`, `unsuitable`, `aviation`). Altta "Gözlenen yetkinlikler" (`primaryCompetencies`/`secondary` serbest metin, bağlantı yok). Hata: bilinmeyen id ⇒ bulunamadı.
- **Mobil:** sekmeler kaydırılabilir değil, 4 kısa etiket sığar.

### 6.2 `/sablonlar` ve `/:id`
- **Liste:** 7 satır (no, başlık, amaç 1 satır).
- **Detay:** amaç → "Nasıl kullanılır" (`howTo`, numaralı) → şablon gövdesi (`pre`, mono yalnızca veri) → `legalNote` Callout.
- **Birincil:** "Metni kopyala"; ikincil: "İndir (.md)". Kopyalama sonrası düğme 2 sn "Kopyalandı" (ikon `Check`) + `aria-live`. Pano erişilemezse: metin seçili hale gelir + "Panoya erişilemedi. Metni elle seçip kopyala."
- **Mobil:** `pre` yatay kaydırılır (odaklanabilir); düğmeler sticky alt.

### 6.3 `/sozluk`
- **Amaç:** Terimi bul. **Birincil:** arama girdisi (odak açılışta, `/` ile her yerden değil, burada otomatik).
- **Hiyerarşi:** arama → "{n} terim" sayacı (`aria-live`) → satırlar: **TR terim** (EN) + tanım. Anında filtre (TR+EN+tanım, Türkçe duyarlı). URL `?q=` yazılır (paylaşılabilir).
- **Boş sonuç:** "“{q}” bulunamadı. Daha kısa bir sözcük dene ya da süzgeci temizle." + "Aramayı temizle".
- **Mobil:** girdi sticky üstte.

---

## 7. `/vakalar` ve `/vakalar/:id` — "Önce sen bul"

### 7.1 Liste
3 satır: başlık, sektör, durum: "Başlamadın" / "Notların var" (`PenLine`) / "Uzman teşhisi açıldı · {k}/{n} buldun" (`CheckCircle2`). Birincil yok; ilk satır bağlantısı. Yarım iş Ana sayfa D kuralına girer.

### 7.2 Detay
- **Amaç:** Hataları kendin yakala, sonra uzmanla kıyasla. **Birincil (duruma bağlı, tek):** önce "Uzman teşhisini göster"; açıldıktan sonra "Sıradaki vaka".
```
Vaka: "Gelişim Günü" Etiketli Gizli Eleme · Genel kurumsal
Senaryo (okuma metni)
Tespitlerin  (her hatayı ayrı satıra yaz)
┌ textarea ────────────────────────────┐
└──────────────────────────────────────┘  Kaydedildi · 3 tespit
[ Uzman teşhisini göster ]
```
- **Yazma:** serbest metin, **her satır = bir tespit**; sayaç "{n} tespit" (boş olmayan satır). Otomatik kayıt (500 ms debounce), durum "Kaydediliyor… / Kaydedildi" (`aria-live`).
- **Uzman teşhisini göster:** metin boşsa engellenmez; satır içi onay: "Henüz tespit yazmadın. Önce kendin denemen öğrenmeyi artırır." [Yazmaya dön] (birincil) · [Yine de göster]. Dolu ise doğrudan açılır.
- **Açıldıktan sonra** (kalıcı, `revealed=true`):
  - Masaüstü iki sütun: sol **Senin tespitlerin** (okunur liste, "Düzenle" bağlantısı), sağ **Uzman teşhisi**: her `errors[i]` başlık + `detail`; satırda onay kutusu "Bunu ben de bulmuştum" (K3: etiketli, renksiz) → üstte sayaç "{k}/{n} hatayı buldun".
  - Altında **Düzeltmeler** (`fixes`, madde listesi).
  - **Mobil:** iki sütun yok; `Tabs` "Senin notların" · "Uzman teşhisi" (varsayılan uzman). Onay kutuları aynı.
- **Yıkıcı:** "Notlarımı sil" (metin bağlantısı) ⇒ onay penceresi; uzman teşhisi açık kalır.
- **Durumlar:** boş — textarea yer tutucu "Örn. Tek egzersiz kullanılmış, çoklu simülasyon yok"; hata — bilinmeyen id; kısmi — notlar var, teşhis kapalı; tamamlandı — teşhis açık + sayaç. Yenilemede notlar ve işaretler korunur.
- **Klavye:** Ctrl+Enter = "Uzman teşhisini göster" (ipucu görünür). **İlerleme:** liste satırı + Ana sayfa D.

---

## 8. `/araclar/matris` — Matris Oluşturucu

- **Amaç:** 5–7 yetkinlikle dengeli bir Yetkinlik–Egzersiz Matrisi kur ve dışa aktar. **Birincil:** "Markdown indir" (matris geçerliyse etkin).
- **Wireframe (masaüstü)**
```
Matris Oluşturucu
┌ Yetkinlikler  6/5–7 ✓ ─────────┐  ┌ Matris ───────────────────────────────────────┐
│ [Genel 12][HRO 3]  Hazır set:  │  │             E-Tray  Grup  Rol  Vaka │ Birincil │
│ [Genel yönetici][Havacılık op.]│  │ Analitik    ◉B(aç)  ○İ    —    ◉B  │ 2/2 ✓    │
│ ☑ Analitik Düşünme …           │  │ Planlama    ◉B      ○İ    —    ◉B  │ 2/2 ✓    │
│ ☐ …                            │  │ …                                  │ 1/2 ⚠ …  │
│ Egzersiz sütunları             │  │ Yük        5⚠     3 ✓   3 ✓   4 ✓  │          │
│ ☑E-Tray ☑Grup ☑Rol ☑Vaka ▸3 daha│  │ Uyarılar (2)                                  │
└────────────────────────────────┘  │ [ Markdown indir ] [ CSV indir ]  Panoya kopyala│
                                    └───────────────────────────────────────────────┘
```
Masaüstü: sol seçim paneli (sticky), sağ canlı matris. **Mobil:** `Tabs` "Seç" · "Matris"; üstte sticky özet ("6 yetkinlik · 4 egzersiz · 2 uyarı").

### 8.1 Yetkinlik seçimi (5–7 kısıtı)
- 15 yetkinlik `Tabs` ile 2 gruba bölünür (Genel 12, HRO 3); onay kutusu satırları. Üstte **sayaç**: "{n} yetkinlik seçildi · hedef 5–7" + durum ikon+metin: `Info` (n<5: "{5−n} yetkinlik daha seç"), `CheckCircle2` (5–7: "Uygun aralık"), `AlertTriangle` (7'de sınır dolu: "Üst sınıra ulaştın").
- **8. seçim engellenir (uyarıyla):** n=7 iken seçilmemiş satırların onay kutuları `aria-disabled="true"` (odaklanabilir, `disabled` değil). Tıklanır/Space/Enter ⇒ seçim yapılmaz; sayaç yanında satır içi mesaj (`role="status"`): "En fazla 7 yetkinlik seçebilirsin. Önce birini kaldır." Mesaj 5 sn kalır; satır, sınır nedenini `aria-describedby` ile okur. Gerekçe (tooltip, "Neden 7?"): "5–7 yetkinlik, değerlendirici yükünü ve ölçüm geçerliğini korur (Taskforce, 2015)."
- **Seçili yetkinlik çipleri** (≤7) üstte, "×" ile kaldırılır. Matris satırı sırası = seçim sırası.
- **Hazır set (2 düğme):** "Genel yönetici (6)" = #1,2,4,5,6,10; "Havacılık operasyon müdürü (6)" = #1,5,6,13,14,15 (bilgi tabanı §2.4). Seçim varsa onay: "Mevcut seçimin değişecek." (Geri al toast'ı ile).
- URL `?y=id1,id2` ile ön seçim (yetkinlik detayından gelir; sınırı aşan fazlalık yok sayılır).

### 8.2 Egzersiz sütunları
- 7 egzersiz onay kutusu; varsayılan açık 4: E-Tray, Grup Tartışması, Rol Oyunu, Vaka Analizi (§2.4 kuralı). Sütun kapanınca matris ve yük hesabı anında güncellenir.
- n<2 açık egzersiz ⇒ `AlertTriangle` "En az 2 egzersiz aç; her yetkinlik ≥2 birincil gözlem ister."

### 8.3 Matris hücresi
- Veri: `competency.exercises` → `birincil` / `ikincil` / yok ("—": önerilmez/zayıf sinyal).
- Hücre görünümü (renk dışı): Birincil = dolu çift nokta ikon + "B"; İkincil = boş nokta + "İ"; yok = "—". Sabit **lejant** matrisin üstünde.
- **Birincil hücre aç/kapa ("puanlanıyor"):** birincil hücre `aria-pressed` düğmesidir (varsayılan açık). Kapatma = "bu egzersizde bu yetkinliği puanlamayacağım". İkincil/yok hücreler etkileşimsizdir. Etiket: "Analitik Düşünme × E-Tray: birincil, puanlanıyor."

### 8.4 Satır durumu: "≥2 birincil gözlem"
- Satır sonunda durum sütunu: sayım = açık egzersizlerde **puanlanan birincil** hücre sayısı.
  - ≥2: `CheckCircle2` "2/2 Yeterli".
  - 1: `AlertTriangle` "1/2 Eksik" + öneri "{Egzersiz} aç" (kapalı egzersizlerden bu yetkinlikte birincil olan ilk) → tek tık düğmesi "Ekle".
  - 0: `XCircle` "0/2 Kapsanmıyor" + aynı öneri veya "Bu yetkinlik için daha fazla egzersiz aç."

### 8.5 Egzersiz başına değerlendirici yükü
- Alt satır "Yük": her açık egzersiz için puanlanan birincil yetkinlik sayısı.
  - ≤3: `CheckCircle2` "Uygun"; 4: `Info` "Sınırda"; ≥5: `AlertTriangle` "Fazla yük — önerilen ≤4".
- ≥5 uyarısı çözüm önerir: "Bir yetkinliği başka egzersizde puanla (örn. {Vaka Analizi}) ya da hücreyi kapat." Hazır "Genel yönetici" seti E-Tray'de 5 verir; uyarı **beklenen** ve öğreticidir (kullanıcı hücre kapatarak çözer).
- Uyarı özeti: matris altında "Uyarılar ({n})" listesi (ilk 4 + "Tümü"); her satır ilgili hücreye odak bağlantısı.

### 8.6 Dışa aktarma
- Etkinlik koşulu: 5–7 yetkinlik **ve** ≥2 açık egzersiz. Uyarı varken de etkin; dosya "Uyarılar" bölümü içerir. Koşul sağlanmıyorsa düğme `aria-disabled` + neden metni.
- **Markdown indir (birincil)**, **CSV indir (ikincil)**, "Panoya kopyala (Markdown)" (metin bağlantısı). Dosya adı `dm-matris-YYYY-AA-GG.md|csv`.
- **Markdown içeriği:** başlık, tarih; seçili yetkinlikler; matris tablosu (hücre: `Birincil`, `Birincil (puanlanmıyor)`, `İkincil`, `—`); kapsam tablosu (yetkinlik, sayım, durum); egzersiz yükü; uyarılar; "Kaynak: DM Atölye, Bölüm 2.4".
- **CSV:** UTF-8 **BOM**, ayraç `;` (Türkçe Excel), başlık satırı `Yetkinlik;E-Tray;…;Birincil gözlem;Durum`, son satır `Yük`. Dışa aktarma sonrası toast "Matris indirildi."
- **Sıfırla:** "Matrisi temizle" ⇒ Geri al toast'ı.

### 8.7 Durumlar / klavye / mobil
- **Boş (0 seçim):** sağ panelde EmptyState "Matris için yetkinlik seç" + "Hazır set seç" düğmeleri (aynı 2). **Kısmi (1–4):** matris görünür, üstte "{5−n} yetkinlik daha seç". **Hata:** yok (yerel). **Tamamlandı:** 5–7 + kapsam ✓ + dışa aktarma etkin; "Dışa aktarıldı" durumu kalıcı değil.
- **Klavye:** matris `grid` (`role="grid"`), ok tuşları hücre arası, Space/Enter hücreyi aç/kapa; onay kutuları Space.
- **Mobil:** matris tablo değil, **yetkinlik başına liste satırı**: ad + durum, altında egzersiz hücreleri etiketli çipler ("E-Tray · B"); yük özeti üstte sticky. Yatay kaydırma yok.
- **İlerleme:** taslak otomatik (`dm:matrix`); Ana sayfa E kuralı.

---

## 9. `/araclar/dm-gerekli-mi` — DM Gerekli mi?

- **Amaç:** Kurumuna AC, DC veya alternatif gerekip gerekmediğine karar ver. **Birincil:** "İleri" (adımlarda) / "Sonucu gör" (6. adım).
- **Wireframe**
```
DM Gerekli mi?                                   Soru 3/6 ━━━━▭▭▭
{DecisionQuestion.prompt}
 ( ) seçenek 1
 (•) seçenek 2          (≤4 seçenek)
 ( ) seçenek 3
[ Geri ]                                   [ İleri ]
```
- **Sihirbaz:** 6 adım, adım başına tek soru. İlerleme metni "Soru {k}/6" + çubuk. Seçim yapılmadan "İleri" `aria-disabled` + "Bir seçenek seç." Seçimde otomatik ilerleme **yok**.
- **Geri gitme:** "Geri" önceki yanıtı seçili gösterir; yanıtlar korunur. Adım sayacındaki tamamlanan adımlar tıklanabilir (atla-geri). Esc yok; "Baştan başla" metin bağlantısı (Geri al toast'ı).
- **Sonuç** (tüm adımlar dolu; yenilemede kalıcı):
  1. **Öneri başlığı:** `outcome.title` ("Önerilen: Değerlendirme Merkezi (AC)"), `description`.
  2. **Gerekçe:** yanıtlarından öneriyi en çok destekleyen **ilk 3** (soru kısa metni → senin yanıtın). Hesap: toplam skor en yüksek sonuç kazanır; destek = seçilen seçeneğin kazanan skoru.
  3. **"Net değil" durumu:** birinci ile ikinci fark ≤2 puan (veya eşit) ⇒ `AlertTriangle` "Sonuç sınırda: {2. öneri} de uygun olabilir" ve iki sonucun kısa farkı; eşitlikte ikisi birlikte, aynı ağırlıkta gösterilir (sıralama bilgisi verilmez).
  4. **Sonraki adımlar** (`nextSteps`, ≤4).
  5. **Ne zaman kullanılmamalı** (bilgi tabanı §1.2'deki 6 madde): sonuca göre ilk 3 görünür, "Tüm durumlar (6)" ile 6'sı açılır.

| Sonuç | Öne çıkan 3 uyarı (§1.2 madde no) |
| :-- | :-- |
| AC | 3 İş analizi yok · 4 Karar önceden verilmiş (göstermelik) · 5 Eğitimsiz değerlendirici/kısaltılmış kurgu |
| DC | 6 Gelişim takibi için bütçe/sponsorluk yok · 3 İş analizi yok · 5 Eğitimsiz değerlendirici |
| Alternatif | 1 Salt teknik bilgi ölçülüyor · 2 Düşük karmaşık, yüksek devirli rol · 3 İş analizi yok |

  Uyarı satırları `AlertTriangle` + metin; "Bu yanıtlarına rağmen şu durumlardan biri geçerliyse bu öneri değişir." giriş cümlesi.
  6. **Aksiyonlar:** birincil sonuca göre: AC/DC → "Matris Oluşturucu'ya geç", Alternatif → "Kütüphane: Bölüm 1.2'yi oku". İkincil "Sonucu kopyala (Markdown)", metin "Baştan başla".
- **Durumlar:** boş — ilk adım; hata — soru verisi eksik ⇒ EmptyState; kısmi — yenilemede aynı adım; tamamlandı — sonuç.
- **Klavye:** 1–4 seçim, Enter ileri, Alt+← geri; ipucu görünür. **Mobil:** Geri/İleri sticky alt iki düğme (İleri sağda, birincil).
- **İlerleme:** `dm:decision`; Ana sayfa E kuralı (1–5 adım yanıtlı).

---

## 10. `/pratik/orce` — ORCE Stüdyosu

- **Amaç:** Değerlendirici notunu gözlem/yorum ayır, gözlemse yetkinliğe ata. **Birincil:** adıma göre seçim anında işlenir; ekrandaki tek buton "Sonraki not".
- **Giriş (boş durum):** kısa açıklama (ORCE = Gözlemle–Kaydet–Sınıflandır–Değerlendir, 2 cümle) + "Oturumu başlat (10 not)". Devam eden oturum varsa "Devam et ({k}/10)" birincil + "Yeni oturum".
- **Wireframe (not ekranı)**
```
Not 4/10                                   [ Oturumdan çık ]
┌──────────────────────────────────────────────────┐
│ "Dk. 06:15 — Rol oyuncusu gecikme verisini sordu, │
│  aday sesini yükseltti."                          │
└──────────────────────────────────────────────────┘
Adım 1 · Bu not gözlem mi, yorum mu?
 [ Gözlem ]  [ Yorum ]                    ← 2 seçenek
→ ✓ Doğru: Gözlem. {why}
Adım 2 · Hangi yetkinliğin kanıtı?        ← yalnızca gözlemse
 ( ) Etkili İletişim  ( ) Dayanıklılık  ( ) …  (4 seçenek)
→ ✓ Doğru: Dayanıklılık. {why}  Yetkinliği incele →
[ Sonraki not ]
```
- **Adım 1:** 2 seçenek (`Gözlem`, `Yorum`); seçim **anında** değerlendirilir (ikili, düşük riskli, çok tekrar; "Kontrol et" yok). Geri bildirim: ikon (`CheckCircle2`/`XCircle`) + "Doğru"/"Yanlış: bu bir {gerçek tür}" + `why`. Cevap değiştirilemez.
- **Adım 2:** `item.kind='gozlem'` ise (kullanıcı adım 1'de ne seçtiyse) adım 1 geri bildiriminden sonra açılır. `yorum` notlarında adım 2 yoktur ("Yorumlar yetkinliğe atanmaz; ham davranışa çevir." ipucu). 4 seçenek: doğru yetkinlik + 3 çeldirici; çeldiriciler `item.id` tohumlu **deterministik** seçilir (önce aynı `group`, tekrar yok), sırası da tohumlu karışır (yenilemede değişmez). Seçim anında geri bildirim + doğru yetkinlik adı + "Yetkinliği incele →" (`/yetkinlikler/<id>`).
- **Not seçimi/sırası:** oturum başında havuzdan (20) 5 gözlem + 5 yorum tohumlu çekilir ve karıştırılır; `dm:orce.session.order`'a yazılır. Her yeni oturumda farklı tohum; "Yanlışları tekrar et" aynı notları sorar.
- **Klavye:** adım 1: G/Y veya 1/2; adım 2: 1–4; Enter "Sonraki not". **Mobil:** seçenekler tam genişlik, "Sonraki not" sticky alt.
- **Oturum sonu özeti**
  - Başlık: "10 nottan 8'ini doğru sınıfladın."
  - Doğruluk iki satır: "Gözlem/yorum ayrımı: 8/10" · "Yetkinlik ataması: 5/6" (her biri ikon+metin, çubuk yardımcı).
  - **"En çok karıştırdığın"** (tek başlık + en çok 2 madde):
    1. **Yön:** "Yorumu gözlem sandın: {a} kez" ve "Gözlemi yorum sandın: {b} kez" (büyük olan öne).
    2. **Yetkinlik çifti:** "Çoğunlukla {Y1} yerine {Y2} seçtin: {n} kez" (en sık tekrarlanan çift).
    - Örüntü ölçütü: ≥2 tekrar. Yön > yetkinlik sırası. Hiçbiri ≥2 değilse: "Belirgin bir karışıklık örüntün yok." Hata sıfırsa: "Hatasız oturum."
    - Her madde örnek not alıntısı (1 satır) + `why`; sonuna "ORCE şablonunu aç (Şablon 3)" → `/sablonlar`.
  - Yanlış sınıflanan notlar listesi: ilk 4 + "Tümü ({n})".
  - Aksiyonlar: birincil "Yanlışları tekrar et ({n})" (varsa; aksi halde "Yeni oturum"), ikincil "BARS Arenası'na geç".
- **Durumlar:** hata — `orceItems` <10 ⇒ "Bu oturum için yeterli not yok" EmptyState; kısmi — yenilemede aynı not, cevaplananlar kilitli; tamamlandı — özet kalıcı (son oturum).
- **İlerleme:** üstte "Not 4/10" + segment çubuğu (ikonlu). Ana sayfa C.

---

## 11. `/pratik/bars` — BARS Arenası

- **Amaç:** Kanıt paketini kendi başına puanla, uzmanla kıyasla, yanlılığını gör. **Birincil:** "Uzmanla karşılaştır" (puan seçilince etkin) → sonra "Sonraki vaka".
- **Giriş:** açıklama (2 cümle: ORCE kanıtını oku, BARS 1–5 ile puanla; uzman puanı sonda açılır), "Başla (6 vaka)" / "Devam et ({k}/6)".
- **Wireframe (vaka)**
```
Vaka 2/6 · Aday A-03 · Etkili İletişim · Rol Oyunu     [ Çıpaları gizle ]
┌ Kanıt paketi ───────────────┐  ┌ Puanın (BARS 1–5) ──────────────────┐
│ Bağlam: …                   │  │ ( ) 5 Rol Modeli / Üstün · çıpa…    │
│ 1. Dk 01:20 "…"             │  │ ( ) 4 Güçlü / İleri · çıpa…         │
│ 2. Dk 05:10 "…"             │  │ (•) 3 Yetkin / Rol Standardı · çıpa…│
│ …                           │  │ ( ) 2 Gelişime Açık · çıpa…         │
└─────────────────────────────┘  │ ( ) 1 Yetersiz / Riskli · çıpa…     │
                                 │ [ Uzmanla karşılaştır ]             │
                                 └─────────────────────────────────────┘
```
- **Kanıt okuma + puan aynı ekranda** (bağlam değiştirme yok). Masaüstü iki sütun (kanıt sol, puan sağ yapışkan); **mobil** tek sütun: kanıt → puan, "Uzmanla karşılaştır" sticky alt.
- **Kanıt:** `context` paragrafı + `evidence[]` numaralı satırlar (zaman damgalı alıntılar). Yorum yok.
- **Puan seçimi:** 1–5 tek `radiogroup`; her seçenek "{puan} {etiket}". **Çıpalar** (`competency.bars[level].text`): varsayılan **görünür**; "Çıpaları gizle/göster" anahtarı (`aria-pressed`, tercih `dm:pref.anchors` saklanır). Gizliyken seçenekler yalnızca "3 Yetkin / Rol Standardı" gibi etiket.
- **Karşılaştır:** puan kilitlenir (geri değiştirme yok) ve alt kısımda açılır (odak başlığa):
  - "Senin puanın **3** · Uzman puanı **4**" + **fark rozeti (ikon+metin):**

| Fark (\|sen−uzman\|) | İkon | Metin | Yön metni |
| :-- | :-- | :-- | :-- |
| 0 | `CheckCircle2` | Uzmanla aynı puan | — |
| 1 | `AlertTriangle` | 1 puan fark | "Uzmandan 1 puan daha {yüksek/düşük} verdin." |
| ≥2 | `OctagonX` | {n} puan fark | aynı yön cümlesi |

  - **Uzman gerekçesi** (`rationale`).
  - **Tuzak açıklaması** (`trapBias` varsa): "Bu vakadaki tuzak: {trapBias}".
  - **Çıpa kıyası** (`details`, kapalı): senin puanın çıpası ↔ uzman puanı çıpası.
  - Birincil "Sonraki vaka" ("Profilimi gör" son vakada).
- **Yanlılık profili (6 vaka sonunda):**
  - İşaretli sapma `d = sen − uzman`; **ortalama sapma** `d̄`. Sınıf: `d̄ ≥ +0.5` ⇒ "Hoşgörü eğilimi" (`ArrowUp` ikon + metin); `d̄ ≤ −0.5` ⇒ "Katılık eğilimi" (`ArrowDown`); aksi halde "Dengeli" (`Minus`). Başlık cümlesi: "Uzmandan ortalama 0,7 puan yüksek verdin: hoşgörü eğilimi." Sayı ikincil metin; dev sayı yok.
  - Yan bilgiler (tek satır): "Birebir aynı puan: {k}/6 · Ortalama mutlak fark: {x}". Merkezi eğilim işareti: 6 puanın ≥4'ü "3" ise "Çoğu puanın 3 — orta noktaya yaslanıyor olabilirsin."
  - Vaka tablosu (6 satır): vaka · sen · uzman · fark rozeti (ikon+metin).
  - **Tuzaklar:** `trapBias` olan vakalardan fark ≥1 olanlar "Bu tuzaklara düşmüş olabilirsin" listesi (ilk 4).
  - Not: "6 vaka kesin hüküm değil, bir işaret." (her zaman görünür).
  - Aksiyonlar: birincil "Yeniden dene", ikincil "En çok saptığın yetkinliği incele" → `/yetkinlikler/<id>`.
- **Durumlar:** hata — `barsCases` <6 ⇒ EmptyState "Yeterli vaka yok"; bilinmeyen `competencyId` ⇒ vaka atlanır (loglanır); kısmi — yenilemede aynı vaka, kilitli puanlar; yarıda çıkış sonrası profil "Geçici ({n}/6)" etiketli; tamamlandı — profil kalıcı (`last`).
- **Klavye:** 1–5 puan, Enter karşılaştır/sonraki, C çıpa anahtarı. **İlerleme:** üstte "Vaka 2/6" + segmentler (✓ aynı / ⚠ fark ikonlu). Ana sayfa C.
- `?yetkinlik=<id>`: o yetkinliğin vakaları öne alınır (varsa), kalanlar sonra; toplam 6 değişmez.

---

## 12. `/pratik/geri-bildirim` — Geri Bildirim Simülasyonu

- **Amaç:** Savunmadaki katılımcıyla SBI diliyle görüş; açıklığı artır. **Birincil:** "Söyle" (seçilen yanıtı gönderir).
- **Giriş:** 2 cümle açıklama + "Görüşmeyi başlat" / "Devam et".
- **Wireframe**
```
Geri bildirim görüşmesi · Tur 3      Açıklık: Temkinli  ▓▓▓▓▓▓░░░░  [ Son seçimi geri al ]
┌ Katılımcı ──────────────────────┐
│ "…rapor haksız, ben bunu…"      │
└─────────────────────────────────┘
                   ┌ Sen ────────────────────┐
                   │ "…" (seçtiğin yanıt)    │
                   │ Açıklık +1 ↑  [Koç notu ▾]│
                   └─────────────────────────┘
┌ Katılımcı ── (yeni satır)
Yanıtını seç:
 ( ) seçenek 1   ( ) seçenek 2   ( ) seçenek 3     (2–4)
[ Söyle ]
```
- **Düzen:** sohbet (`role="log"`, `aria-live="polite"`); katılımcı solda, kullanıcı sağda. En altta "yanıt alanı" (composer): `radiogroup` 2–4 seçenek + "Söyle". Mobilde alan ve düğme ekran altında sabit; sohbet üstte kayar, yeni mesaja otomatik iner (odağı çalmaz).
- **Katılımcı satırı:** `FeedbackNode.line`; satırın başında kişi ikonu + "Katılımcı". Yeni satır, "Söyle"den ~600 ms sonra gelir ("Katılımcı yazıyor…" 3 nokta; reduced-motion ⇒ anında, yazıyor yok).
- **Seçim:** seçenek seç → "Söyle". Seçenekler `option.text`; sırası veri sırası (karıştırma yok). Enter = Söyle; 1–4 seçer.
- **Açıklık göstergesi (bar):** başlangıç 50; her tur `açıklık = clamp(50 + 10 × Σdelta, 0, 100)`. Bar `role="meter"` (`aria-valuenow`, `aria-valuetext="Açıklık: Temkinli"`). Etiket kademeleri: 0–29 **Savunmada**, 30–69 **Temkinli**, 70–100 **Açık** (metin bar yanında sabit; renk tek başına değil). Değişim kullanıcı balonunda "Açıklık +1" (`ArrowUp`) / "−1" (`ArrowDown`) / "±0" (`Minus`) ikon+metin.
- **Koç notu:** her kullanıcı balonunun altında "Koç notu" düğmesi (`aria-expanded`, kapalı); açılınca `option.note`. "Koç notlarını açık tut" anahtarı (başlıkta, `dm:pref.coachOpen`).
- **Geri al:** "Son seçimi geri al" yalnızca son tur için, yeni katılımcı satırı geldikten sonra da çalışır (son kullanıcı balonu + sonraki katılımcı satırı silinir; tur sayacı düşer).
- **Bitiş** (`option.next=null`): "Görüşme bitti." ve özet:
  - Açıklık: son kademe + bar ("Açıklık: Açık, 78/100").
  - **Rubrik (3 satır, ikon+metin)** — veri talebi §0.3(1) geldiğinde:

| Ölçüt | Gösterdin | Kısmen | Gösteremedin | Fırsat çıkmadı |
| :-- | :-- | :-- | :-- | :-- |
| SBI (Durum–Davranış–Etki) | `CheckCircle2` | `CircleDashed` | `XCircle` | `Minus` |
| Empati | " | " | " | " |
| IDP (30–60–90 günlük gelişim planı) bağlantısı | " | " | " | " |

  Kural (her ölçüt için): yolda o ölçütle etiketli seçimler arasında `delta≥+1` var ve `delta≤−1` yok ⇒ Gösterdin; ikisi de var ⇒ Kısmen; yalnızca negatif/0 ⇒ Gösteremedin; hiç etiketli seçim yok ⇒ Fırsat çıkmadı. Her satırda 1 cümle ipucu (`MICROCOPY.md`).
  - **Yol tekrarı:** seçtiğin her yanıt + delta + koç notu (tümü açılabilir, ilk 4 görünür + "Tümü").
  - Aksiyonlar: birincil "Farklı bir yol dene", ikincil "Rubrik şablonunu aç (Şablon 6)" → `/sablonlar`.
  - Veri `criteria` yoksa rubrik bölümü **gizlenir** (boş kutu gösterilmez).
- **Durumlar:** boş — giriş; hata — düğüm bulunamadı (`next` bozuk) ⇒ "Görüşme yüklenemedi" + "Baştan başla" (ilerleme korunur); kısmi — yenilemede yol yeniden oynatılır (animasyonsuz); tamamlandı — son özet kalıcı.
- **Klavye:** sohbet alanı sonrası odak yeni seçeneklerin ilk elemanına gider; Tab ile Söyle. **İlerleme:** "Tur {k}" + son açıklık. Ana sayfa C.

---

## 13. Ortak boş/hata ekranları

- **404 rota:** EmptyState "Bu sayfa bulunamadı" + "Ana sayfaya dön" (birincil) + "Ara" (Ctrl+K).
- **Bilinmeyen `:id/:slug/:levelId`:** ilgili liste sayfasına bağlantılı EmptyState (örnekler her bölümde).
- **Depolama kapalı:** üstte ince bant: "Tarayıcı ilerlemeyi kaydedemiyor. Bu oturumda devam edebilirsin; sayfayı kapatınca kayıt silinir." (Kapat düğmeli, oturumluk).
- **İlerlemeyi sıfırla (footer):** onay penceresi: "Tüm ilerlemen silinecek. Bu işlem geri alınamaz." [Vazgeç] (odak, birincil) · [Sil].
