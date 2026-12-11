# DM Atölye — Görsel Sistem Kılavuzu

**Görsel Dünya:** *Teknik Kılavuz ve Değerlendirme Masası (Assessment Desk & Field Manual)*.  
Arayüz; İK değerlendirme merkezi (AC/DC) ve havacılık/HRO kalibrasyon masası disiplininde, yüksek okunaklı, kâğıt-arduvaz düzeninde ve süssüz tasarlanmıştır.

---

## 1. Renk Rolleri ve Kontrast Tablosu (WCAG AA)

Her metin eşleşmesi normal metin için **≥ 4.5:1**, etkileşimli sınır/göstergeler **≥ 3.0:1** kontrast hedefler ve doğrulanmıştır.

| Token | Hex | Kullanım Rolü | Referans Zemin | Kontrast |
| :--- | :--- | :--- | :--- | :--- |
| `--bg` | `#F7F8FA` | Sayfa zemini (serin mineral beyaz) | — | — |
| `--surface` | `#FFFFFF` | Ana içerik yüzeyi, kart, tablo, form | — | — |
| `--surface-2` | `#EDF0F4` | İkincil yüzey (arduvaz-taş), tablo başlığı, kod | — | — |
| `--text` | `#121A26` | Birincil gövde ve başlık mürekkebi | `--surface` / `--bg` / `--surface-2` | `17.48:1` / `16.45:1` / `15.29:1` |
| `--text-muted` | `#4A5568` | İkincil metin, meta bilgi, placeholder | `--surface` / `--bg` / `--surface-2` | `7.53:1` / `7.08:1` / `6.58:1` |
| `--accent` | `#163A5F` | Tek ana vurgu (derin havacılık laciverti) | `--surface` / `--bg` | `11.64:1` / `10.95:1` |
| `--accent-hover` | `#0F2A46` | Birincil aksiyon hover/active durumu | `--accent-contrast` (`#FFFFFF`) | `14.58:1` |
| `--accent-soft` | `#E6EEF6` | Aktif seçili satır, `::selection`, bilgi dolgu | `--accent` / `--text` | `9.93:1` / `14.92:1` |
| `--border` | `#D5DCE4` | Kart, tablo satırı ve bölüm ayırıcı çizgi | — | Yapısal çizgi |
| `--border-strong` | `#B6C2CF` | Tablo başlık alt sınırı, blockquote çizgisi | — | Yapısal çizgi |
| `--border-input` | `#7C8A9B` | Girdi, seçim kutusu ve kontrol dış sınırı | `--surface` / `--bg` | `3.52:1` / `3.31:1` |
| `--success` / `-soft` | `#1D6B44` / `#E5F2EB` | Başarı, doğru kalibrasyon (`±0`), güçlü kanıt | `--surface` / `--success-soft` | `6.48:1` / `5.63:1` |
| `--warning` / `-soft` | `#8C5200` / `#FBF0DC` | Dikkat, 1 puan sapma (`±1`), yük uyarısı | `--surface` / `--warning-soft` | `6.32:1` / `5.60:1` |
| `--danger` / `-soft` | `#9E2222` / `#FBEAEA` | Hata, `≥2` sapma, kritik kural ihlali | `--surface` / `--danger-soft` | `7.76:1` / `6.67:1` |

> **Renkli Yüzey Kuralı:** `--accent-soft`, `--success-soft`, `--warning-soft`, `--danger-soft` gibi renkli yüzeylerde ikincil metin için jenerik gri kullanılmaz; ana metin `--text` (`#121A26`) veya ilgili koyu semantik mürekkep (`--accent`, `--success`, `--warning`, `--danger`) kullanılır.

---

## 2. Tipografi Ölçeği ve Ölçü Disiplini

Fontlar `@fontsource/*` ile yerel olarak sunulur (Google CDN kullanılmaz):

- **Başlık ve editoryal ses (`--font-display`):** `Source Serif 4` (`400, 600, 700`) — `h1..h4` başlıklarda `text-wrap: balance`, `--lh-tight: 1.2`, `--tracking-tight: -0.02em`.
- **Arayüz ve gövde (`--font-sans`):** `IBM Plex Sans` (`400, 500, 600, 700`) — `--lh-body: 1.6`, form ve gövdede minimum `16px` (`--fs-md`) taban.
- **Veri, skor ve kod (`--font-mono`):** `IBM Plex Mono` (`400, 500`) — yalnızca kod blokları, zaman/skor damgaları, BARS puanları ve klavye kısayollarında (`<kbd>`); süs amaçlı monospace kullanımı yasaktır.

| Token | Boyut | Kullanım Yeri |
| :--- | :--- | :--- |
| `--fs-xs` | `0.75rem` (`12px`) | Kanıt rozeti, klavye kısayolu (`Kbd`), mikro durum etiketi |
| `--fs-sm` | `0.875rem` (`14px`) | Tablo hücreleri, ikincil kontroller, meta bilgi, yardımcı metin |
| `--fs-md` | `1rem` (`16px`) | Temel gövde metni, form girdileri, standart butonlar |
| `--fs-lg` | `1.125rem` (`18px`) | `h4`, sayfa giriş açıklaması (*lead*), öne çıkan alıntı |
| `--fs-xl` | `1.375rem` (`22px`) | `h3`, bölüm alt başlığı |
| `--fs-2xl` | `1.75rem` (`28px`) | `h2`, ana bölüm başlığı |
| `--fs-3xl` | `2.25rem` (`36px`) | `h1`, sayfa ana başlığı (`clamp` ile dar ekranda `1.75rem`'e iner) |

- **Satır Genişliği:** Uzun metinler ve `.prose` kapsayıcıları `--measure: 70ch` (`65–75ch` bandı) ile sınırlanır.
- **Ritim:** Başlık üstü boşluğu alt boşluktan daima büyüktür (ör. `.prose h2` üst `40px`, alt `12px`).
- **Sayısal Hizalama:** BARS puanları, ORCE sayaçları, matris yoğunluğu ve tablo verileri `.tabular-nums` (`font-variant-numeric: tabular-nums`) kullanır.

---

## 3. Boşluk, Şekil ve Derinlik Ritmi

- **4px / 8px Izgara:** `--space-1` (`4px`), `--space-2` (`8px`), `--space-3` (`12px`), `--space-4` (`16px`), `--space-5` (`24px`), `--space-6` (`32px`), `--space-7` (`40px`), `--space-8` (`48px`), `--space-9` (`64px`), `--space-10` (`96px`).
- **Sıkı Gruplama, Geniş Ayrım:** İlişkili etiket-değer çiftleri `--space-1..2`, kart içi bloklar `--space-4..5`, sayfa bölümleri `--space-6..8` ile ayrılır.
- **Kademeli Köşe Yarıçapı:**
  - `--radius-sm` (`4px`): rozetler, butonlar, klavye tuşları (`Kbd`), inline kod.
  - `--radius-md` (`6px`): form girdileri, uyarı kutuları (`Callout`), tablo sarmalayıcıları, kod blokları.
  - `--radius-lg` (`10px`): ana içerik kartları, çekmece/arama paneli.
- **Derinlik:** Zemin katmanlaşması öncelikle yüzey farkı (`--bg` → `--surface`) ve `1px solid var(--border)` çizgisiyle kurulur. Gölge yalnızca yükseltilmiş etkileşim katmanlarında (`--shadow-1` etkileşimli kart/açılır menü, `--shadow-2` arama paneli/çekmece) kullanılır.

---

## 4. Bileşen Görsel Kuralları

### 4.1 Kanıt Rozetleri (`EvidenceBadge`)
Metin etiketi ve semantik renk çifti birlikte kullanılır; renk tek başına anlam taşımaz.

| Değer | Etiket | Metin & Sınır Rengi | Arka Plan | Kontrast |
| :--- | :--- | :--- | :--- | :--- |
| `guclu` | Güçlü Kanıt | `--ev-guclu` (`#1D6B44`) | `--ev-guclu-soft` (`#E5F2EB`) | `5.63:1` |
| `standart` | Standart | `--ev-standart` (`#163A5F`) | `--ev-standart-soft` (`#E6EEF6`) | `9.93:1` |
| `uygulayici` | Uygulayıcı Deneyimi | `--ev-uygulayici` (`#8C5200`) | `--ev-uygulayici-soft` (`#FBF0DC`) | `5.60:1` |
| `sinirli` | Sınırlı / Doğrulanamadı | `--ev-sinirli` (`#596574`) | `--ev-sinirli-soft` (`#EDF0F4`) | `5.19:1` |

- Biçim: `--fs-xs`, `font-weight: 500`, `border-radius: var(--radius-sm)`, `padding: 2px var(--space-2)`, `1px solid` (ilgili token renginin `%25–%35` opaklığı veya `--border`).

### 4.2 BARS Merdiveni (1–5 Davranışsal Çıpa Ölçeği)
- Dikey `5` basamaklı düzenli merdiven; her basamak `1px solid var(--border)` ile ayrılmış tek liste veya bitişik satır grubudur (iç içe kart yapılmaz).
- Basamak numarası (`1..5`) sol sütunda `--font-mono` ve `.tabular-nums` ile sabit genişlikte gösterilir.
- Seçili veya uzman basamağı `--accent-soft` zemin ve `--accent` tam çerçeve ile vurgulanır.
- Kalibrasyon sapma gösteriminde **renk + metin + ikon** zorunludur:
  - `±0` Tam Uyum → `--success` / `--success-soft` + onay ikonu + `"Tam uyum (0)"`
  - `±1` Yakın Kalibrasyon → `--warning` / `--warning-soft` + uyarı ikonu + `"1 puan fark"`
  - `≥2` Kalibrasyon Sapması → `--danger` / `--danger-soft` + hata ikonu + `"2+ puan sapma"`

### 4.3 ORCE Tablosu ve Yetkinlik–Egzersiz Matrisi
- Masaüstünde net `1px solid var(--border)` ızgaralı tablo; başlık satırı `--surface-2`, alt çizgisi `--border-strong`.
- Veri satırlarında hafif zebra (`--bg`) ve yalnızca satır odağında `--accent-soft` vurgusu; hücrelerde `padding: var(--space-2) var(--space-3)`.
- Birincil / ikincil kapsam işaretleri metin/ikon + renk taşır; matriste değerlendirici yük uyarısı (`≥4` yetkinlik) ve eksik kapsam uyarısı (`<2` birincil) `--warning` / `--danger` rozetleriyle okunur.
- Dar ekranlarda (`<900px`) tablo `.table-wrap` içinde yatay kaydırılabilir, `375px` viewport'u dışarı taşırmaz.
- Yazdırma görünümü (`@media print`) arka planı saf beyaza indirger, tablo satırlarının sayfa ortasında bölünmesini (`break-inside: avoid`) engeller.

### 4.4 Odak Halkası ve Tarayıcı Yüzeyleri
- Tüm klavye odaklı öğeler `:focus-visible { outline: 2px solid var(--focus); outline-offset: 2px; }` kullanır; `outline: none` tek başına asla yazılmaz.
- Sayfa atlama bağlantısı (`.skip-link`) odaklandığında sol üstte `--accent` zeminle görünür.
- Metin seçimi `--accent-soft`, imleç (`caret-color`) `--accent`, kaydırma çubuğu ince (`8px`) `--border-strong` tonundadır.
- `@media (prefers-reduced-motion: reduce)` altında yumuşak kaydırma `auto` olur ve geçiş süreleri sıfırlanır.

### 4.5 Anti-Slop ve Yapısal Yasaklar
- **İç içe kart yasak:** Kart içinde ikinci bir çerçeveli/gölgeli kart kullanılmaz; alt gruplar boşluk veya ince `1px` ayırıcıyla kurulur.
- **Yuvarlak kutuda tek-kenar çubuğu yasak:** `Callout` ve bildirim kutularında kalın sol şerit (`border-left: 4px solid`) yerine **tam `1px` semantik çerçeve + `-soft` dolgu + başlangıç `lucide-react` ikonu** kullanılır. (Yalnızca köşesiz editoryal `.prose blockquote` ince `2px` dikey çizgi kullanır.)
- **Kicker/eyebrow yasak:** Başlık üstüne büyük harfli mini etiket konmaz.
- **Tek tip 3'lü ikon kartı ızgarası yasak:** Sayfa hiyerarşisi gerçek görev önceliğine göre (birincil aksiyon üstte, ikincil referans listede) kurulur; karar noktalarında ≤ 4 görünür seçenek sunulur.
- **Emoji yasak:** Tüm ikonlar tek-çizgi `lucide-react` bileşenleridir (`strokeWidth={1.75}` önerilir).

---

## 5. Geliştirici Agentlar İçin Kısa Token Rehberi (Shell & F1/F2/F3)

1. **Ham hex ve sayı uydurma:** CSS dosyalarında `#...` veya `rgb(...)` kullanma; tüm renk, boşluk, yarıçap ve font değerlerini `src/styles/tokens.css` değişkenlerinden çek.
2. **Hazır temel sınıfları kullan:**
   - Uzun makaleler ve `MarkdownView` çıktıları → `.prose`
   - Puanlar, sayaçlar, matris değerleri → `.tabular-nums`
   - Yalnızca ekran okuyucu etiketleri → `.sr-only`
   - Erişilebilir tablo kaydırma → `<div className="table-wrap"><table>...</table></div>`
3. **Form ve kontrol erişilebilirliği:** Input/Select sınırlarında `--border-input` (hover/focus'ta `--accent`), hata durumunda `--danger` + açıklama metni kullan; mobil iOS yakınlaştırmasını önlemek için girdi metnini `--fs-md` (`16px`) altında tutma.
4. **Font ağırlığı disiplini:** `Source Serif 4` için `400/600/700`, `IBM Plex Sans` için `400/500/600/700`, `IBM Plex Mono` için `400/500` yüklüdür; ara ağırlık (`300`, `800`, `900`) kullanma.
5. **Bileşen CSS dosyaları:** Shell `src/components/**` stillerini `tokens.css` ile yazar; `src/styles/**` yalnızca AGY Tasarım sahipliğindedir.
