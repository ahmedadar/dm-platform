Sen "Claude Polish" agentısın (yazılım & görsel cilalama). Çalışma dizini: C:\Users\Ahmed Adar\Desktop\ai\dm-platform

ÖNCE OKU:
- `.agents/visual-audit-round1.md` (Tur 1 denetim bulgularının tamamı)
- `DESIGN.md`, `docs/design/VISUAL-SYSTEM.md`
- `src/styles/tokens.css` (DEĞİŞTİRME — yalnızca mevcut token değişkenlerini kullan!)
- `C:\Users\Ahmed Adar\.gemini\config\skills\ui-craft\references\craft-floor.md`

GÖREV: Yalnızca Tur 1 görsel denetiminde `KALDI` çıkan 11 maddeyi ve aşağıda belirtilen 2 teknik uyumu düzelt. Çalışan sayfaları gereksiz yere yeniden yazma; mevcut testlerin tamamını (`145/145`) yeşil tut.

### A. P0 — Kritik Görsel ve Sözleşme İhlalleri

1. **BARS Arenası mobil çakışması & masaüstü CTA yerleşimi (`src/features/sims/BarsPage.tsx`, `BarsPage.css`):**
   - Puanlama (`bars-scorecard`) içinde, `"Puan seç"` / `"Puanın kilitlendi"` bilgi satırının hemen altına `"Uzmanla karşılaştır"` birincil butonunu (karşılaştırma öncesi) yerleştir!
   - Altındaki genel `.f3-actionbar--sticky` sarmalayıcısından `f3-actionbar--sticky` sınıfını kaldır (normal akış `.f3-actionbar` kalsın) ve karşılaştırma sonrası çıkan `"Sonraki vaka" / "Profilimi gör"` butonunu karşılaştırma sonuç kartının (`bars-result`) içinde veya hemen altında tut; böylece 375px mobilde hiçbir kart/kanıt maddesi kapanmaz ve masaüstünde buton puan seçiminin hemen yanında durur.

2. **Yuvarlak kutulardaki tek-kenar şeritleri kaldır (`DESIGN.md` / `craft-floor.md`):**
   - `src/components/layout/AppShell.css` (satır 60): `.nav-link[aria-current='page']` üzerindeki `box-shadow: inset 3px 0 0 var(--accent);` kuralını KALDIR. Aktif menü öğesini `background: var(--accent-soft); color: var(--accent); font-weight: 700; border: 1px solid color-mix(in srgb, var(--accent) 28%, var(--surface));` ile vurgula (normal `.nav-link` üzerine `border: 1px solid transparent;` ekle ki sıçrama olmasın).
   - `src/components/ui/Callout.css` (satır 9–10): `border-left: 4px solid var(--callout-fg);` yerine tam çerçeve `border: 1px solid color-mix(in srgb, var(--callout-fg) 38%, var(--surface));` kullan.
   - `src/components/ui/Markdown.css` (satır 37–43): `.md blockquote` üzerindeki `background: var(--surface-2);` ve `border-radius: 0 var(--radius-md) var(--radius-md) 0;` kurallarını kaldır; köşesiz, arka plansız ince sol çizgi kullan (`border-left: 2px solid var(--border-strong); padding: var(--space-1) 0 var(--space-1) var(--space-4); color: var(--text-muted);` — `base.css` `.prose blockquote` ile birebir uyumlu).

3. **Matris `E-Tray` yük hücresi kırpılması (`src/features/tools/MatrixPage.tsx`, `MatrixPage.css`):**
   - ÖNEMLİ: `matrixLogic.ts` içindeki `warnings` mesajları `"Fazla yük — önerilen ≤4 yetkinlik"` olarak KALSIN (mevcut `tools.test.ts` ve `pages.smoke.test.tsx` bu metni doğruluyor!).
   - Yalnızca masaüstü tablo yük satırı hücresindeki (`tfoot .mx-load`) rozet metnini kısa tut: `"Fazla yük (≤4)"` (tam açıklama hemen alttaki `Uyarılar` listesinde zaten görünüyor).
   - `MatrixPage.css`: `.mx-grid thead th:not(.mx-grid__corner):not(.mx-grid__status)` ve `tfoot .mx-load` için `min-width: 7.5rem;`, `.mx-load .f3-pill` için `max-width: 100%; justify-content: center; text-align: center;` ver.

### B. P1 — İç İçe Kartlar, Sol Panel Kesilmesi, Kanıt Rozeti Etkileşimi

4. **İç içe kart (nested card) yapılarını tek katmana indir (`BarsPage`, `FeedbackPage`, `OrcePage`):**
   - `BarsPage.css` (ve gerekirse `BarsPage.tsx`): `.bars-scorecard` dış `<Card>` içinde 5 ayrı yuvarlak `.bars-opt` kutusu yerine `CompetencyPage`'deki `.bars-ladder` gibi bitişik satır listesi yap (`.bars-opt` köşe yarıçapı ve ayrı kutu çerçevesi kaldırılır, yalnızca satırlar arası `border-top: 1px solid var(--border)`, seçili satırda `--accent-soft` zemin ve sol/tam vurgu kenarı `box-shadow` tek-kenar şerit OLMADAN tam `outline`/`border`).
   - `FeedbackPage.css`: `.fb-composer` dış kutusunun gölge/çerçevesini kaldır (veya seçenekleri tek listeye birleştir; `QuizView` gibi doğrudan `--bg` üzerinde temiz akış + mobilde sticky alt panelde yalnızca üst çizgi `border-top: 1px solid var(--border)`).
   - `OrcePage.css`: `.orce-card` dış çerçeve/gölgesini kaldırıp (`background: transparent; border: 0; box-shadow: none; padding: 0;`) `QuizView` ile aynı tek katmanlı yapıya çek; böylece `.orce-note` ve `.orce-choice` butonları tek düzeyli temiz yüzeyler olur.

5. **Matris sol panel alt kesilmesi & seçili çip yığını (`src/features/tools/MatrixPage.css`):**
   - ÖNEMLİ: `.mx-selchip` elemanları ve kaldırma butonları DOM'da KALMALI (`pages.smoke.test.tsx` bunları kontrol ediyor).
   - `.mx-layout__pick` üzerindeki `max-height` ve `overflow-y: auto` kurallarını KALDIR (dış `.mx-panel` asla kesilmesin, `"Egzersiz sütunları"` doğrudan görünsün!).
   - Bunun yerine yalnızca `.mx-picklist` kapsayıcısına `max-height: 16rem; overflow-y: auto; border-top: 1px solid var(--border); border-bottom: 1px solid var(--border);` uygula.
   - `.mx-selchip` çiplerini daha kompakt tek satırlı/kısa padding'li yap (`font-size: var(--fs-xs); padding-left: var(--space-2); min-height: 32px;` — buton dokunma alanı `min-width: 36px; min-height: 36px;` veya mobil 44px; `flex-wrap: wrap`).

6. **Makale içi `EvidenceBadge` etkileşimli açıklaması (`LIB-09`/`LIB-10` — `src/components/ui/Badge.tsx`, `Badge.css`, `src/lib/markdown.tsx`):**
   - `markdown.test.tsx` içindeki mevcut testlerin geçmesi ZORUNLU (`ui-badge--ev-guclu`, `ui-badge--ev-uygulayici`, metin korunmalı, `<code` olmamalı).
   - `Badge.tsx`: `EvidenceBadge` bileşenine `interactive?: boolean` prop'u ekle (`markdown.tsx` bunu `true` geçirsin).
   - `interactive` olduğunda, `<span className="ui-ev-wrap">` içinde `<button type="button" className="ui-badge ui-badge--ev-${level} ui-badge--btn" aria-expanded={open} aria-describedby={open ? tipId : undefined}>` render et; tıklama/odak/hover (hoverda 200ms gecikme, Esc kapatır) ile `<span role="tooltip" id={tipId} className="ui-ev-tip">` içinde `UX-SPEC` §4.2'deki tek cümlelik açıklama + `#legend-title` bağlantısı (veya Bölüm 8 linki) açılsın. (`<p>` içinde geçerli phrasing HTML kalması için tooltip içinde yalnızca `<span>` ve `<a>` kullan!).
   - Mobilde (`375px`) taşmaması için `.ui-ev-tip` genişliğini `min(260px, 80vw)` ve konumunu ekran içinde kalacak şekilde ayarla.

### C. P2 — Tipografi, Rozet Kontrastı, `<summary>` ve `aria-disabled`

7. **Ana sayfa mobil ok kırılması (`src/features/home/home.css`, `HomePage.tsx`):**
   - `.home-textlink` için `display: inline-block; padding-block: 10px;` ve `.home-textlink svg { display: inline; vertical-align: -0.18em; margin-inline-start: var(--space-1); }` kullan ki `"Kütüphaneye göz at →"` kırılınca ok metinden kopmasın.

8. **`--accent-soft` içindeki rozetler & Öğrenme Yolu üst çizgisi (`Badge.css`, `learn.css`, `competencies.css`, `CompetencyPage.tsx`):**
   - `Badge.css`: `.ui-badge` sınıfına `gap: var(--space-1);` ekle; `.ui-badge--accent` için `border-color: color-mix(in srgb, var(--accent) 28%, var(--surface));`.
   - `learn.css`: `.learn-row--rec .ui-badge--accent` için `background: var(--surface);`. Ayrıca `.learn-list` üstündeki boş/yetim `border-top` çizgisini kaldır; ayırıcıyı yalnızca ardışık standart satırlar arasına koy (`.learn-row + .learn-row:not(.learn-row--rec)`).
   - `competencies.css` & `CompetencyPage.tsx`: `.bars-ladder__step--std .ui-badge--accent { background: var(--surface); }` ve `CompetencyPage.tsx`'teki `&nbsp;` karakterini sil (`.ui-badge` `gap` zaten boşluk verir).

9. **`<summary>` açılır ok işareti & 44px dokunma yüksekliği (`MatrixPage.css`, `BarsPage.css`, `learn.css`, `MatrixPage.tsx`, `BarsPage.tsx`, `LevelPage.tsx`):**
   - `<summary>` üzerinde `display: flex` yerine yerel `▸` işaretini koruyacak şekilde `display: list-item; padding-block: 10px;` (44px dokunma yüksekliğiyle uyumlu) veya başa dönen `ChevronRight` SVG ikonu ekle.

10. **`aria-disabled="true"` ve `:disabled` birincil buton kontrastı (`Button.css`, `src/features/tools/shared.css`):**
    - `.ui-btn--primary:disabled` ve `.ui-btn--primary[aria-disabled='true']` durumlarında soluk `opacity: 0.55` yerine:
      `opacity: 1; background: var(--surface-2); color: var(--text-muted); border-color: var(--border-strong); cursor: not-allowed;` (yüksek okunabilir kontrast ≥ 6.5:1) ve hover'da arka planın değişmemesini sağla.

### D. Teknik Veri Uyumu (`updatedAt` Senkronu)

11. **`OrcePage.tsx`, `BarsPage.tsx`, `FeedbackPage.tsx` (`+ orceLogic.ts`, `barsLogic.ts`, `feedbackLogic.ts`):**
    - `OrceStore`, `BarsStore`, `FeedbackStore` tiplerine `updatedAt?: string;` ekle ve `patch` fonksiyonu her `setStore` güncellemesinde üst düzey `updatedAt: new Date().toISOString()` yazsın; böylece `HomePage` "Kaldığın yerden devam et" en yeni aktiviteyi tüm F1/F2/F3 modüllerinden doğru sıralasın.

BİTİRİNCE DOĞRULA:
- `npx tsc --noEmit`
- `npm run build`
- `npm test` (tüm testler eksiksiz geçmeli!)
Dev server açık bırakma. Kısa özet yaz: değiştirilen dosyalar ve doğrulama sonuçları.
