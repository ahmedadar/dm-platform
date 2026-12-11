Sen "Claude F1 (İçerik)" agentısın (yazılım). Çalışma dizini: C:\Users\Ahmed Adar\Desktop\ai\dm-platform

ÖNCE OKU:
- ARCHITECTURE.md, DESIGN.md, docs/design/VISUAL-SYSTEM.md
- docs/ux/UX-SPEC.md (§0, §4, §5, §6), docs/ux/MICROCOPY.md (§1, §6, §7), docs/ux/ACCEPTANCE.md (G, LIB, COMP, EX, TPL, GLOS)
- src/data/types.ts, src/data/index.ts
- src/styles/tokens.css
- src/components/ui/index.ts (ve Button.tsx, Badge.tsx, Card.tsx, Tabs.tsx, PageHeader.tsx, ProgressBar.tsx, Callout.tsx, EmptyState.tsx, Form.tsx)
- src/lib/progress.ts, src/lib/useLocalStorage.ts, src/lib/rawArticles.ts, src/lib/markdown.tsx, src/lib/download.ts, src/lib/searchIndex.ts

YETKİ SINIRI: YALNIZCA şu dizinlere yazabilirsin (diğer dosyalara dokunma — paralel F2 ve F3 agentları çalışıyor; `src/routes.tsx` zaten tüm sayfalarını lazy import ediyor, ona da dokunmana gerek yok):
- `src/features/library/**`
- `src/features/competencies/**`
- `src/features/exercises/**`
- `src/features/templates/**`
- `src/features/glossary/**`

GÖREV — Aşağıdaki 9 sayfayı ve CSS dosyalarını (`UX-SPEC.md` + `MICROCOPY.md` + `ACCEPTANCE.md` kriterlerine birebir uyarak) geliştir:

1. **`src/features/library/LibraryPage.tsx` (`/kutuphane`)**:
   - Üstte bölüm içi kısa gezinme veya `PageHeader` (Kütüphane) + tek birincil CTA: "Sıradaki bölümü oku: {başlık}" (yarımsa "Devam et · %{pct}", hepsi okunduysa "Tüm bölümleri okudun" bandı + birincil yok).
   - 8 bölüm liste satırı (kart ızgarası DEĞİL, ayraçlı satırlar): bölüm no, başlık, özet (2 satır kırpılı), okuma süresi (`{n} dk`), durum (`Okunmadı` / `Okunuyor %{pct}` / `Okundu` — ikon+metin).
   - İlerlemeyi `useProgress()` + `readStorage('read:' + slug, { read: false, pct: 0 })` üzerinden oku.

2. **`src/features/library/ArticlePage.tsx` (`/kutuphane/:slug`)**:
   - Breadcrumb (`Kütüphane › Bölüm {no}`) + üstte ince okuma ilerleme çubuğu (`ProgressBar`).
   - `getRawArticle(article.fileName)` + `MarkdownView` + `extractToc(raw, 2, 3)`.
   - `MarkdownView`'e `resolveLink` ver: göreli `.md` linklerini `articles` içinden `fileName`'e göre eşleyip `/kutuphane/${a.slug}` döndürsün (örn. `./02-yetkinlik-kutuphanesi.md` veya `02-yetkinlik-kutuphanesi.md`).
   - `pct` (`5 < pct < 95` ve okunmamışsa) girişte "Kaldığın yerden devam et (%{pct})" bağlantısı; tıklayınca orantılı konuma kaydır.
   - Masaüstünde sağda yapışkan TOC (`h2` görünür, aktif `h2` altındaki `h3`'ler açık, `IntersectionObserver` ile `aria-current="location"`, başlık yüksekliği için `scroll-margin-top`). Mobilde (<900px) sticky "İçindekiler" düğmesi ile açılan panel/sheet (Esc veya seçim kapatır).
   - Kaydırmada 1 sn throttle ile `writeStorage('read:' + slug, { read, pct, updatedAt })` kaydet; otomatik okundu YAPMA; `%90` üstünde "Bölümü bitirdin gibi görünüyor." ipucu.
   - "Okundu işaretle" / "Okundu · Geri al" (`aria-pressed`, `markArticleRead` / `unmarkArticleRead` + `read:<slug>` güncelle); işaretlenince birincil "Sonraki bölüm"e döner.
   - Alt gezinme: Önceki / Sonraki (Bölüm 8'de "Kütüphaneye dön").
   - Bölüm sonu/yanında kısa "Kanıt rozetleri ne demek?" açıklaması (`EvidenceBadge` ile 4 rozet ve tek cümle açıklamaları).
   - Bilinmeyen `slug` veya `raw` yoksa `EmptyState` + `/kutuphane` bağlantısı.

3. **`src/features/competencies/CompetenciesPage.tsx` (`/yetkinlikler`)**:
   - `PageHeader` (birincil buton yok) + `Tabs` ile 3 süzgeç ("Tümü (15)", "Genel (12)", "Havacılık/HRO (3)") + isteğe bağlı metin süzgeci (hızlı arama).
   - 15 satır liste (no, Türkçe ad, İngilizce ad `muted`, taksonomi `muted`, 1 satır tanım, grup rozeti). Kart ızgarası YOK.

4. **`src/features/competencies/CompetencyPage.tsx` (`/yetkinlikler/:id`)**:
   - Breadcrumb (`Kütüphane › Yetkinlikler › {ad}`) + `PageHeader` (ad + nameEn, taksonomi, grup rozeti). Koşullu birincil CTA: yalnızca `barsCases` bu yetkinliği içeriyorsa `LinkButton` ("Bu yetkinlikle BARS'ta pratik yap" → `/pratik/bars?yetkinlik=${id}`). İkincil metin linki: "Matrise ekle" → `/araclar/matris?y=${id}`.
   - Dikey **BARS merdiveni (5 üstte → 1 altta)**, sayılar `tabular-nums`, 3. basamakta `Target` ikonu + "Rol standardı" rozeti.
   - Pozitif ve negatif göstergeler: masaüstünde yan yana 2 sütun (`Plus`/`Minus` ikonlu başlık), mobilde (<768px) `Tabs` ("Pozitif ({n})", "Negatif ({n})").
   - Hangi egzersizlerde gözlenir: "Birincil" ve "İkincil" grupları, her biri `/egzersizler/${e.exerciseId}` bağlantısı (`note` varsa alt satır/etiket). Boş grup gizlenir.
   - Sık yapılan gözlem hataları → `Callout` (`variant="warning"`).
   - Bilinmeyen `id` → `EmptyState` + `/yetkinlikler` bağlantısı.

5. **`src/features/exercises/ExercisesPage.tsx` (`/egzersizler`)** & **`ExercisePage.tsx` (`/egzersizler/:id`)**:
   - Liste: 7 satır (ad, nameEn, süre, katılımcı:değerlendirici oranı, sanal uygunluk).
   - Detay: Breadcrumb + `PageHeader` + hızlı meta şeridi (süre, oran, sanal uygunluk) → `Tabs` (4): **Genel** (amaç, odak), **Adımlar** (numaralı `steps`), **Hatalar** (`mistakes` + `facilitatorNotes`), **Uygunluk** (`suitable`, `unsuitable`, `aviation` Havacılık uyarlama kutusu). Altta "Gözlenen yetkinlikler" (`primaryCompetencies`, `secondaryCompetencies`). Bilinmeyen `id` → `EmptyState`.

6. **`src/features/templates/TemplatesPage.tsx` (`/sablonlar`)** & **`TemplatePage.tsx` (`/sablonlar/:id`)**:
   - Liste: 7 satır (no, başlık, amaç 1 satır).
   - Detay: Breadcrumb + `PageHeader` (birincil: "Metni kopyala", ikincil: "İndir (.md)") → amaç → "Nasıl kullanılır" (`howTo` numaralı) → `legalNote` varsa `Callout variant="legal"` → şablon gövdesi (`<pre>` içinde `IBM Plex Mono`, yatay kaydırılabilir, `tabIndex={0}`).
   - Kopyalama: `copyToClipboard(t.body)` başarılıysa 2 sn "Kopyalandı" (`Check` ikonu) + `aria-live` duyurusu; başarısızsa `<pre>` içeriğini seçip "Panoya erişilemedi. Metni elle seçip kopyala." uyarısı ver. İndir: `downloadText('sablon-' + t.id + '.md', t.body)`.

7. **`src/features/glossary/GlossaryPage.tsx` (`/sozluk`)**:
   - URL `?q=` parametresini `useSearchParams` ile oku ve yaz (ör. Ctrl+K arama sonuçlarından `/sozluk?q=Halo` ile gelince arama otomatik dolu olsun).
   - Açılışta arama girdisine odaklan, Türkçe duyarlı (`normalize` from `lib/searchIndex.ts` veya Türkçe normalize) anlık filtre (TR + EN + tanım), `{n} terim` `aria-live="polite"` sayacı.
   - Boş sonuç: `"${q}" bulunamadı. Daha kısa bir sözcük dene ya da aramayı temizle.` + "Aramayı temizle" düğmesi.

8. **Kabul Kriterleri İşaretlemesi:**
   - İşin bitince yalnızca kendi sorumluluğundaki `LIB`, `COMP`, `EX`, `TPL`, `GLOS` maddelerini kontrol et. (`ACCEPTANCE.md`'ye yalnızca hepsi bittikten sonra yönetici dokunacak — şimdilik `docs/ux/**` dosyalarına yazma.)
   - `npx tsc --noEmit` ve `npm run build` çalıştırarak kendi kodunda sıfır hata olduğunu doğrula. Dev server açık bırakma.

KURALLAR:
- CSS yalnızca `src/features/<alan>/*.css` içinde ve SADECE `tokens.css` değişkenleriyle (`#hex`, `rgb()` YASAK!).
- Kicker/eyebrow YASAK, iç içe `Card` YASAK, emoji/unicode ikon YASAK (`lucide-react` kullan), "sen" dili (`MICROCOPY.md`).
- 375px mobilde taşma olmayacak.
- Bitince kısa özet ver: oluşturulan dosyalar, `tsc`/`build` sonucu, varsa açık notlar.
