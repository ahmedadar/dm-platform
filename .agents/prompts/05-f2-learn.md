Sen "Claude F2 (Öğrenme)" agentısın (yazılım). Çalışma dizini: C:\Users\Ahmed Adar\Desktop\ai\dm-platform

ÖNCE OKU:
- ARCHITECTURE.md, DESIGN.md, docs/design/VISUAL-SYSTEM.md
- docs/ux/UX-SPEC.md (§0, §2, §3, §7), docs/ux/MICROCOPY.md (§1, §4, §5, §8), docs/ux/ACCEPTANCE.md (G, HOME, LEARN, CASE)
- src/data/types.ts, src/data/index.ts
- src/styles/tokens.css
- src/components/ui/index.ts (Button, LinkButton, Badge, Card, Tabs, PageHeader, ProgressBar, Textarea, Radio, RadioGroup, Callout, EmptyState)
- src/lib/progress.ts, src/lib/useLocalStorage.ts

YETKİ SINIRI: YALNIZCA şu dizinlere yazabilirsin (diğer dosyalara dokunma — paralel F1 ve F3 agentları çalışıyor; `src/routes.tsx` zaten tüm sayfalarını lazy import ediyor, ona dokunma):
- `src/features/home/**`
- `src/features/learn/**`
- `src/features/cases/**`

GÖREV — Aşağıdaki 5 sayfayı ve CSS dosyalarını (`UX-SPEC.md` + `MICROCOPY.md` + `ACCEPTANCE.md` kriterlerine birebir uyarak) geliştir:

1. **`src/features/home/HomePage.tsx` (`/`)**:
   - **YASAK:** Hero-metrik şablonu (dev sayılar, destekleyici mini kartlar) ve aynı boy 3'lü/4'lü kart ızgarası KESİNLİKLE YASAK!
   - `UX-SPEC.md` §2.2 & §2.3 karar mantığını `src/features/home/resumeLogic.ts` içinde temiz ve test edilebilir fonksiyonlar olarak yaz (`getResumeCandidate()`, `getNextStep()`, `hasAnyProgress()`):
     - `localStorage` üzerinden tüm `dm:` verilerini (`readStorage('quiz:baslangic', ...)`, `'quiz:orta'`, `'quiz:ileri'`, `'read:' + slug`, `'case:' + id`, `'orce'`, `'bars'`, `'feedback'`, `'matrix'`, `'decision'`, `useProgress()`) oku.
     - **Hiç `dm:` kaydı yoksa (ilk kez gelen):**
       - `PageHeader` ("DM Atölye", lead: "Değerlendirme ve Gelişim Merkezi (DM) uygulamasını yaparak öğren.")
       - Tek birincil CTA: `LinkButton` ("Seviye 1'e başla" → `/ogren/baslangic`) + metin linki: "Bu alanda deneyimli misin? Kütüphaneye göz at →" (`/kutuphane`).
     - **Kayıt varsa — Adım 1 (Yarım kalan iş):** `updatedAt` en yeni olan adayı seç (eşitlikte: A Test oturumu > C Simülasyon > B Makale [pct 5..95 ve read=false] > D Vaka [notes dolu, revealed=false] > E Araç taslağı). Yaş ≥ 60 gün ise `{n} ay önce`, değilse göreli Türkçe zaman ("dün bıraktın", "3 saat önce" vb.) göster. Tek birincil düğme: "Devam et". Sağ altta N kuralından gelen farklı bir öneri varsa tek satır metin linki: "Sıradaki öneri: …".
     - **Yarım iş yoksa — Adım 2 ("Sıradaki adın"):** N1 (denenmemiş ilk seviye) → N2 (`best < 4/5` en düşük seviye) → N3 (ORCE→BARS→Feedback ilk tamamlanmamış sim) → N4 (okunmamış ilk makale) → N5 (hepsi tamamsa "Her şeyi tamamladın. Pratiği tazele:").
   - Alt bölüm **"Başka bir yerden başla"**: Kart ızgarası DEĞİL, ince ayraçlı 4 liste satırı (**Öğren**, **Kütüphane**, **Pratik**, **Araçlar**) — her satırda ilerleme özeti yalnızca sözcüklerle (`{k}/3 seviye tamamlandı`, `{k}/8 makale okundu`, `{k}/3 simülasyon denendi` vb.).
   - En altta tek satır bilgi: `Info` ikonu + "İlerlemen yalnızca bu tarayıcıda saklanır." ve "İlerlememi sıfırla" (satır içi onay penceresi/kutu ile: `dm:` önekiyle başlayan tüm localStorage anahtarlarını temizler ve `resetProgress()` çağırır!).

2. **`src/features/learn/LearnPage.tsx` (`/ogren`)**:
   - `PageHeader` ("Öğrenme yolu") + 3 seviye satırı (sıra numarası anlamlı: 1, 2, 3).
   - Seviye kilidi YOK; önerilen satır (N1/N2'ye göre) belirgin vurgu + "Önerilen" rozeti + tek birincil düğme (`Seviye {n}'e devam et` / `Başla`).
   - Seviye 2 veya 3 için önceki seviye çözülmemişse satırda ikon+metin: "Önce Seviye {n} önerilir. Yine de devam edebilirsin."
   - Durum metni: "Başlanmadı" / "Okuma: {k}/{n} modül" / "Test: en iyi {k}/5" / "Yanlışlarını tekrar edebilirsin".

3. **`src/features/learn/LevelPage.tsx` (`/ogren/:levelId`)**:
   - Breadcrumb (`Öğrenme yolu › Seviye {n}`) + `PageHeader` (başlık, alt başlık, süre, hedef kitle).
   - Öğrenme hedefleri (`objectives` — mobilde `details` içinde, ilk seviye açık), Okuyacağın bölümler (`articleSlugs` → `/kutuphane/${slug}`, dk, okundu/okunuyor durumu), İlgili pratik (`extraLinks`, ≤4).
   - Duruma bağlı tek birincil CTA tablosu (`UX-SPEC.md` §3.2): modüller okunmadıysa "İlk modülü oku" (ikincil "Testi şimdi çöz"), test yarımsa "Teste devam et ({k}. soru)" (ikincil "Baştan başla"), test bitti yanlış varsa "Yanlışları tekrar et ({n})", hepsi doğruysa "Sıradaki seviye".
   - **Test Modu (`?test=1` veya `?test=wrong` — `useSearchParams` ile URL senkronu!):**
     - Soru başına tek seçim `RadioGroup` (A–D); seçim yapılmadan "Kontrol et" `aria-disabled="true"` + "Bir seçenek seç." ipucu.
     - Segment göstergesi (`○` bekliyor, `●` şu an, `CheckCircle2` doğru, `XCircle` yanlış — `aria-label` her biri için).
     - "Kontrol et" basınca seçenekler kilitlenir, açıklama paneli açılır (`aria-live="polite"`, odak başlığa taşınır), seçeneklerde "Senin cevabın" / "Doğru cevap" metin+ikon etiketi.
     - Klavye: `1–4` / `A–D` seçer, `Enter` kontrol/sonraki. `Esc` testten çıkarmaz!
     - Her yanıt `writeStorage('quiz:' + level.id, ...)` ile anında kaydedilir; tam 5 soruluk deneme bitince `saveQuizScore(level.id, score, 5)` çağrılır (en iyi skor yalnızca tam 5 soruluk denemeyle ve yalnızca artarsa güncellenir).
     - Sonuç ekranı: dev sayı YOK; cümle ("5 sorudan 4'ünü doğru yanıtladın."), 5 satır açılabilir özet, "Yanlışları tekrar et ({n})" veya "Sıradaki seviyeye geç".
     - Bilinmeyen `levelId` veya `quiz.length !== 5` → `EmptyState`.

4. **`src/features/cases/CasesPage.tsx` (`/vakalar`)** & **`CasePage.tsx` (`/vakalar/:id`)**:
   - Liste (`/vakalar`): 3 vaka satırı, sektör, durum ("Başlamadın" / "Notların var" / "Uzman teşhisi açıldı · {k}/{n} buldun").
   - Detay (`/vakalar/:id`): Breadcrumb + `PageHeader` (başlık + sektör).
   - `Senaryo` metni.
   - **"Önce sen bul"** aşaması: `Textarea` ("Tespitlerin", her satır bir tespit; boş olmayan satır sayısı `{n} tespit`), 500 ms debounce ile otomatik kayıt (`writeStorage('case:' + id, { notes, revealed, found, updatedAt })`), durum "Kaydediliyor… / Kaydedildi" (`aria-live`). **Uzman teşhisi kapalıyken DOM'da KESİNLİKLE render edilmez (`revealed === false`).**
   - Ctrl+Enter ile "Uzman teşhisini göster" tetiklenir. Notlar boşsa engellemez ama satır içi onay ister ("Henüz tespit yazmadın. Önce kendin denemen öğrenmeyi artırır." → [Yazmaya dön] birincil / [Yine de göster]).
   - `revealed === true` olunca (kalıcı): masaüstünde 2 sütun (sol: Senin tespitlerin + "Düzenle" butonu; sağ: Uzman teşhisi `errors[]` + her satırda "Bunu ben de bulmuştum" `Checkbox` + `{k}/{n} hatayı buldun` sayacı); mobilde (<768px) `Tabs` ("Senin notların" / "Uzman teşhisi"). Altında `Düzeltmeler` (`fixes[]`) listesi ve "Sıradaki vaka" bağlantısı.
   - "Notlarımı sil" bağlantısı → satır içi onay ile notları temizler (`revealed` açık kalır).

5. **Unit Test:**
   - `src/features/home/__tests__/resumeLogic.test.ts`: İlk kez gelen (null), eşit `updatedAt` önceliği (`A > C > B > D > E`), makale `pct` 4/96 sınır testi, N1/N2/N5 sıradaki adım kuralları için Vitest testleri yaz.
   - İş bitince `npx tsc --noEmit`, `npm run build`, `npx vitest run src/features/home` çalıştır.

KURALLAR:
- CSS yalnızca `src/features/<alan>/*.css` içinde ve SADECE `tokens.css` değişkenleriyle (`#hex`, `rgb()` YASAK!).
- Kicker/eyebrow YASAK, iç içe `Card` YASAK, hero-metrik ve 3'lü eşit kart ızgarası YASAK, emoji/unicode ikon YASAK (`lucide-react` kullan), "sen" dili (`MICROCOPY.md`).
- 375px mobilde taşma olmayacak, sticky alt CTA kullanılacak.
- Bitince kısa özet ver: oluşturulan dosyalar, `tsc`/`build`/`vitest` sonucu, varsa açık notlar.
