# Tur 1 Çok-Modlu Görsel & UX Denetimi (`agy:visual-critic`)

**Kapsam:** 13 round-1 ekran görüntüsü (`1440×900` masaüstü, `375×812` mobil), `DESIGN.md`, `docs/design/VISUAL-SYSTEM.md`, `ui-craft` (`SKILL.md`, `craft-floor.md`, `critique-rubric.md`), `.agents/screenshots/round1/report.json`, `src/components/ui/Callout.css` ve `src/lib/markdown.tsx` incelendi.  
**Teknik taban (`report.json`):** 13/13 ekranda `consoleErrors: []`, `pageErrors: []` ve `overflowX: false`.

---

## 1. Ekran Bazlı `GEÇTİ / KALDI` Matrisi

| Ekran | K1 (3sn Hiyerarşi & CTA) | K2 (Boşluk & Taşma) | K3 (Kontrast & Tipografi) | K4 (Bilişsel Yük ≤4) | K5 (Anti-AI-Slop) | K6 (Teknik Durum) | Sonuç |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `home-desktop.png` (`/#/`) | GEÇTİ | GEÇTİ | GEÇTİ | GEÇTİ | **KALDI** *(1)* | GEÇTİ | **KALDI** |
| `home-mobile.png` (`/#/`) | GEÇTİ | **KALDI** *(2)* | GEÇTİ | GEÇTİ | GEÇTİ | GEÇTİ | **KALDI** |
| `learn-desktop.png` (`/#/ogren`) | GEÇTİ | **KALDI** *(3)* | **KALDI** *(4)* | GEÇTİ | **KALDI** *(1)* | GEÇTİ | **KALDI** |
| `quiz-desktop.png` (`/#/ogren/baslangic?test=1`) | GEÇTİ | GEÇTİ | GEÇTİ *(not 5)* | GEÇTİ | **KALDI** *(1)* | GEÇTİ | **KALDI** |
| `article-desktop.png` (`/#/kutuphane/temel-kavramlar`) | GEÇTİ | GEÇTİ | GEÇTİ | **KALDI** *(6)* | **KALDI** *(1, 7)* | GEÇTİ | **KALDI** |
| `article-mobile.png` (`/#/kutuphane/temel-kavramlar`) | GEÇTİ | GEÇTİ | GEÇTİ | **KALDI** *(6)* | GEÇTİ | GEÇTİ | **KALDI** |
| `competency-desktop.png` (`/#/yetkinlikler/analitik-dusunme`) | GEÇTİ | GEÇTİ | GEÇTİ *(not 4)* | GEÇTİ | **KALDI** *(1, 7)* | GEÇTİ | **KALDI** |
| `matrix-desktop.png` (`/#/araclar/matris`) | GEÇTİ | **KALDI** *(8, 9)* | **KALDI** *(10)* | **KALDI** *(9)* | **KALDI** *(1)* | GEÇTİ | **KALDI** |
| `matrix-mobile.png` (`/#/araclar/matris`) | GEÇTİ | GEÇTİ | **KALDI** *(10)* | GEÇTİ | GEÇTİ | GEÇTİ | **KALDI** |
| `orce-desktop.png` (`/#/pratik/orce`) | GEÇTİ | GEÇTİ | GEÇTİ *(not 5)* | GEÇTİ | **KALDI** *(1, 11)* | GEÇTİ | **KALDI** |
| `bars-desktop.png` (`/#/pratik/bars`) | **KALDI** *(12)* | GEÇTİ | GEÇTİ *(not 5)* | GEÇTİ | **KALDI** *(1, 11)* | GEÇTİ | **KALDI** |
| `bars-mobile.png` (`/#/pratik/bars`) | **KALDI** *(13)* | **KALDI** *(13)* | **KALDI** *(13)* | **KALDI** *(13)* | **KALDI** *(11)* | GEÇTİ | **KALDI** |
| `feedback-desktop.png` (`/#/pratik/geri-bildirim`) | GEÇTİ | GEÇTİ | GEÇTİ *(not 5)* | GEÇTİ | **KALDI** *(1, 11)* | GEÇTİ | **KALDI** |

**Madde Referansları:**  
*(1)* Sol kenar çubuğunda aktif `.nav-link[aria-current='page']` üzerinde yuvarlak kutuda tek-kenar şerit (`box-shadow: inset 3px 0 0 var(--accent)`).  
*(2)* `"Bu alanda deneyimli misin? Kütüphaneye göz at →"` satırı 2 satıra kırılınca ok sağ kenarda tek başına kalıyor.  
*(3)* `"1 Yeni Başlayan"` kartının üstünde `.learn-list` kaynaklı boşta kalmış yatay ayırıcı çizgi duruyor.  
*(4)* `--accent-soft` yüzey içindeki `"Önerilen"` / `"Rol standardı"` rozetlerinin çerçevesi ve arka plan ayrımı kayboluyor.  
*(5)* Pasif birincil butonlar (`opacity: 0.55`) soluk gri-mavi üzerinde düşük kontrastlı beyaz yazı üretiyor (P2 iyileştirmesi).  
*(6)* Satır içi `EvidenceBadge` rozetleri statik ve açıklamasız; lejant 16 dakikalık yazının en dibinde.  
*(7)* `Callout.css` (`competency-desktop.png` altında doğrudan görünür) ve `Markdown.css` yuvarlak kutuda `border-left: 4px` tek-kenar şerit kullanıyor.  
*(8)* `E-Tray` yük hücresindeki `.f3-pill--warning` 5 satıra bölünerek sağ sınıra çarpıp kırpılıyor; sol `.mx-layout__pick` paneli alt çerçevesi kesiliyor.  
*(9)* Seçili çipler + onay kutuları aynı veriyi iki kez yığarak sol sütunu gereksiz uzatıyor.  
*(10)* `summary` (`Neden 7?`) `display: flex` nedeniyle açılır ok işaretini kaybediyor, düz yazı gibi görünüyor.  
*(11)* Dış kart içinde yuvarlak kenarlıklı iç kartlar (`.bars-opt`, `.fb-opt`, `.orce-choice` / `.orce-note`).  
*(12)* `"Uzmanla karşılaştır"` butonu sol sütunun altında, puan seçilen sağ panelden uzakta kalıyor.  
*(13)* Mobil sabit alt bar (`.f3-actionbar--sticky`) `"Kanıt paketi"` içindeki 1. maddenin (`08. dk`) tam üstüne binerek içeriği kapatıyor.

---

## 2. Öncelikli Aksiyon Listesi (P0 / P1 / P2)

### P0 — Kritik Engel ve Tasarım Sözleşmesi İhlalleri

1. **BARS Arenası mobilde içerik üstüne binen sabit eylem çubuğunu kaldır (`bars-mobile.png`)**
   - **Dosyalar:** `src/features/sims/BarsPage.tsx` (satır 398–408), `src/features/tools/shared.css` (satır 118–127), `src/features/sims/BarsPage.css`
   - **Gözlem:** `.f3-actionbar--sticky` (`position: sticky; bottom: 0`) `375×812` görünümde kanıt kartının ortasında durarak 1. kanıt maddesinin (`08. dk — 4. e-postaya yanıt: ...`) gövdesini tamamen kapatıyor.
   - **Düzeltme:** Oynama ekranında `.f3-actionbar--sticky` sınıfını kaldır; `"Uzmanla karşılaştır"` butonunu `bars-scorecard` (puanlama bölümü) altına normal akışta yerleştir ki kullanıcı kanıtları okuyup puanını seçtikten hemen sonra tek hareketle karşılaştırabilsin.

2. **Yuvarlak kutulardaki tek-kenar şeritleri kaldır (`AppShell.css`, `Callout.css`, `Markdown.css`)**
   - **Sözleşme:** `DESIGN.md` satır 10, `VISUAL-SYSTEM.md` §4.5 ve `craft-floor.md` satır 35.
   - **Gözlemler & Düzeltmeler:**
     - `src/components/layout/AppShell.css` (satır 60): `.nav-link[aria-current='page']` üzerindeki `box-shadow: inset 3px 0 0 var(--accent);` kuralını kaldır. Aktif öğeyi `--accent-soft` dolgu + `--accent` kalın yazı + tam `border: 1px solid color-mix(in srgb, var(--accent) 28%, var(--surface))` ile ayır (8 masaüstü ekranın tamamını düzeltir).
     - `src/components/ui/Callout.css` (satır 9–10): `border-left: 4px solid var(--callout-fg);` yerine `border: 1px solid color-mix(in srgb, var(--callout-fg) 40%, var(--surface));` kullan (`competency-desktop.png` altındaki uyarı kutusunu düzeltir).
     - `src/components/ui/Markdown.css` (satır 37–43): `.md blockquote` içindeki `border-left: 4px solid var(--border);` + `background: var(--surface-2);` + `border-radius: 0 var(--radius-md) var(--radius-md) 0;` kurallarını `src/styles/base.css` (satır 306–311, `.prose blockquote`) ile hizala: arka plan ve yuvarlak köşeyi kaldırıp köşesiz `border-left: 2px solid var(--border-strong); padding: var(--space-1) 0 var(--space-1) var(--space-4);` kullan.

3. **Matris tablosu `E-Tray` yük hücresindeki kırpılmayı gider (`matrix-desktop.png`)**
   - **Dosyalar:** `src/features/tools/MatrixPage.tsx` (satır 65–70, 446–450), `src/features/tools/matrixLogic.ts`, `src/features/tools/MatrixPage.css` (satır 109–116, 150–152)
   - **Gözlem:** `"Fazla yük — önerilen ≤4 yetkinlik"` etiketi `E-Tray` sütununda 5 satıra bölünüyor ve `"≤4"` / `"yetkinlik"` metni rozet sağ sınırına çarpıp kesiliyor.
   - **Düzeltme:** Tablo hücresindeki rozet metnini kısa tut (`"Fazla yük (≤4)"` — tam açıklama zaten hemen alttaki `Uyarılar` bloğunda yer alıyor); `.mx-grid__ex` ve `.mx-load` sütunlarına `min-width: 7.5rem` verip `.mx-load .f3-pill` için `max-width: 100%; justify-content: center; text-align: center;` tanımla.

---

### P1 — Yapısal Uyum, Yerleşim ve Bilişsel Yük İyileştirmeleri

4. **İç içe kart (nested card) yapılarını tek düzeyli liste/yüzeye dönüştür (`BarsPage`, `FeedbackPage`, `OrcePage`)**
   - **Sözleşme:** `DESIGN.md` satır 10 ve `VISUAL-SYSTEM.md` §4.2, §4.5.
   - **Dosyalar & Düzeltmeler:**
     - `src/features/sims/BarsPage.tsx` (satır 319) & `src/features/sims/BarsPage.css` (satır 44–46): `<Card className="bars-scorecard">` içindeki 5 ayrı `.bars-opt` yuvarlak kutusunu `CompetencyPage`'deki `.bars-ladder` gibi dış kart içinde birbirine `1px solid var(--border)` ayırıcı çizgilerle bitişik satır listesine (köşe yarıçapsız iç satırlar, sadece seçili satırda tam `--accent` kenarlık/dolgu) dönüştür.
     - `src/features/sims/FeedbackPage.css` (satır 73–85): `.fb-composer` gölgeli-kenarlıklı dış kartının içindeki 3 `.fb-opt` kutusunu bitişik `1px` ayırıcılı tek liste bloğuna indirge ya da dış `.fb-composer` çerçeve/gölgesini kaldırarak seçenekleri `QuizView` gibi doğrudan `--bg` üzerinde göster.
     - `src/features/sims/OrcePage.css` (satır 3–13, 35–43, 60–72): `.orce-card` dış gölgeli/kenarlıklı kutusunu `QuizView` (`learn.css:66`) ile uyumlu biçimde çerçevesiz-gölgesiz akış kapsayıcısına çevir; böylece içteki `.orce-note` ve `.orce-choice` butonları tek katmanlı birincil yüzey olur.

5. **Matris sol panel kesilmesini ve seçili çip tekrarını düzelt (`matrix-desktop.png`)**
   - **Dosyalar:** `src/features/tools/MatrixPage.css` (satır 8–13, 47–61, 79–80), `src/features/tools/MatrixPage.tsx` (satır 303–314)
   - **Gözlem:** `.mx-layout__pick` üzerindeki `max-height: calc(100dvh - var(--space-6)); overflow-y: auto` kuralı sol kartın alt çerçevesini `"İkna ve Paydaş Etkileme"` satırından hemen sonra bıçak gibi kesiyor; üstteki 6 büyük çok satırlı seçili çip yığını ise aşağıdaki işaretli listeyi tekrarlayarak sağdaki asıl egzersiz sütunlarını görüşten itiyor.
   - **Düzeltme:** `max-height` ve `overflow-y: auto` kurallarını tüm `.mx-layout__pick` yerine yalnızca `.mx-picklist` kapsayıcısına (`max-height: 17rem; overflow-y: auto; border-top/bottom: 1px solid var(--border)`) uygula; böylece dış `.mx-panel` alt kenarı hiç kesilmez ve `"Egzersiz sütunları"` görünür kalır. Seçili çipleri daha kompakt tek satırlı/kısaltmalı görünüme çek veya açık sekme dışındaki seçimleri gösteren dar bir özet satırına indirge.

6. **Makale içi `EvidenceBadge` rozetlerine etkileşimli açıklama ekle (`article-desktop.png`, `article-mobile.png`)**
   - **Dosyalar:** `src/lib/markdown.tsx` (satır 168–174), `src/components/ui/Badge.tsx` (satır 19–21), `src/features/library/ArticlePage.tsx` (satır 410–427)
   - **Gözlem:** Metin ortasındaki `Standart` ve `Uygulayıcı Deneyimi` rozetleri statik `<span>` olduğu için kullanıcı anlamını görmek için 16 dakikalık bölümün en sonundaki `#legend-title` alanına inmek zorunda kalıyor.
   - **Düzeltme:** `EvidenceBadge`'i açıklamasını sunan etkileşimli ve klavyeyle erişilebilir bir tetikleyiciye (ör. tıklayınca/odaklanınca kısa tanımı gösteren hafif popover/disclosure veya `#legend-title` başlığına atlayan açıklayıcı `title` / `<a href="#legend-title">` davranışı) dönüştür.

7. **BARS Arenası masaüstünde `"Uzmanla karşılaştır"` aksiyonunu puanlama kartına yaklaştır (`bars-desktop.png`)**
   - **Dosyalar:** `src/features/sims/BarsPage.tsx` (satır 348–408)
   - **Gözlem:** Masaüstünde puan 1–5 sağ sütunda seçilirken `"Uzmanla karşılaştır"` butonu sol sütunun en altında kalıyor.
   - **Düzeltme:** Karşılaştırma yapılmadan önce `"Uzmanla karşılaştır"` butonunu `bars-scorecard` içinde puan ipucunun hemen altına al; karşılaştırma sonrası çıkan `"Sonraki vaka"` aksiyonunu sonuç kartı altında tut.

---

### P2 — Tipografi, Durum Netliği ve Cilalama

8. **Mobil ana sayfada `.home-textlink` ok kırılmasını düzelt (`home-mobile.png`)**
   - **Dosyalar:** `src/features/home/home.css` (satır 9–12), `src/features/home/HomePage.tsx` (satır 62–64)
   - **Düzeltme:** `.home-textlink` üzerinde `display: inline-flex` yerine satır içi metin akışı (`display: inline-block; padding-block: 10px;` ve `.home-textlink svg { display: inline; vertical-align: -0.2em; margin-inline-start: var(--space-1); }`) kullanarak okun satır sonunda metne yapışık kalmasını sağla.

9. **`--accent-soft` yüzeylerdeki rozetlerin çerçeve ayrımını ve Öğrenme Yolu üst çizgisini düzelt (`learn-desktop.png`, `competency-desktop.png`)**
   - **Dosyalar:** `src/components/ui/Badge.css` (satır 15), `src/features/learn/learn.css` (satır 5–6, 24–27), `src/features/competencies/competencies.css` (satır 23), `src/features/competencies/CompetencyPage.tsx` (satır 128–131)
   - **Düzeltme:** `.ui-badge--accent` için `border-color: color-mix(in srgb, var(--accent) 28%, var(--surface))` ve `.learn-row--rec .ui-badge--accent` / `.bars-ladder__step--std .ui-badge--accent` içinde `background: var(--surface)` vererek `"Önerilen"` ve `"Rol standardı"` rozetlerini görünür kıl; `CompetencyPage.tsx` içindeki `&nbsp;` yerine `.ui-badge`'e `gap: var(--space-1)` ekle. `.learn-list`'in `border-top` çizgisini kaldırıp ayırıcı çizgiyi yalnızca ardışık standart satırlar arasına ver ki `"1 Yeni Başlayan"` kartının üstünde boşta çizgi kalmasın.

10. **`<summary>` açılır ok işaretini ve 44px dokunma yüksekliğini geri getir (`matrix-desktop.png`, `matrix-mobile.png`)**
    - **Dosyalar:** `src/features/tools/MatrixPage.css` (satır 43), `src/features/sims/BarsPage.css` (satır 63), `src/features/learn/learn.css` (satır 44)
    - **Düzeltme:** `display: flex` yerel `▸` işaretini gizlediği için `"Neden 7?"` (ve diğer `<summary>` öğeleri) tıklanabilir görünmüyor. İçine `ChevronRight` SVG ikonu + `min-height: 44px` ekle veya `display: list-item` koru.

11. **Pasif (`aria-disabled="true"`) birincil butonların kontrastını güçlendir (`quiz-desktop.png`, `orce-desktop.png`, `bars-desktop.png`, `feedback-desktop.png`)**
    - **Dosyalar:** `src/components/ui/Button.css` (satır 30), `src/features/tools/shared.css` (satır 3)
    - **Düzeltme:** `.ui-btn--primary:disabled` ve `.ui-btn--primary[aria-disabled='true']` durumlarında `opacity: 0.55` ile soluk beyaz-üzeri-gri yerine `opacity: 1; background: var(--surface-2); color: var(--text-muted); border-color: var(--border-strong);` kullan (`6.58:1` kontrast).
