# DM Atölye — Mimari Sözleşme (Tüm Agentlar İçin Bağlayıcı)

**Ürün:** İK Değerlendirme/Gelişim Merkezi (AC/DC) araştırma, öğrenme ve deneyim platformu.
**Bilgi kaynağı (salt okunur):** `../dm-platform-bilgi-tabani/*.md` (8 bölüm). İçerik UYDURULMAZ; bu dosyalardan türetilir.
**Hedef kullanıcı:** İK uzmanları, yeni değerlendiriciler (assessor), danışmanlar. Dil: **Türkçe** (teknik terim ilk geçişte İngilizce aslıyla).
**İlke:** Local-first, sıfır backend, sıfır telemetri, sıfır maliyet. İlerleme `localStorage`'da.

## Teknoloji
- Vite + React 18 + TypeScript (strict) + react-router-dom v6 (HashRouter — statik dosya olarak da açılabilsin).
- İkon: `lucide-react` (emoji/unicode ikon YASAK).
- Markdown makale okuyucu: `react-markdown` + `remark-gfm`; makaleler `import.meta.glob('../../../dm-platform-bilgi-tabani/*.md', { query: '?raw', import: 'default', eager: true })` ile yüklenir.
- Stil: Düz CSS + CSS custom properties (tasarım tokenları `src/styles/tokens.css`). Tailwind/UI kit YOK.
- Fontlar: `@fontsource/*` ile self-host (Google CDN yok).
- Test: `vitest` (data bütünlüğü + kritik mantık). Lint: `tsc --noEmit`.

## Dizin Sahipliği (paralel agentlar yalnızca kendi alanına yazar)
| Yol | Sahip |
| :--- | :--- |
| `src/styles/**`, `DESIGN.md`, `docs/design/**` | **AGY Tasarım** (görsel sistem) |
| `docs/ux/**` | **Claude UX Tasarım** (akış, mikro metin, etkileşim spesifikasyonu) |
| `src/data/**` (types.ts hariç değişmez) | **Claude Data** |
| `package.json`, `vite.config.ts`, `index.html`, `src/main.tsx`, `src/App.tsx`, `src/components/layout/**`, `src/components/ui/**`, `src/lib/**` | **Claude Shell** |
| `src/features/library/**`, `src/features/competencies/**`, `src/features/exercises/**`, `src/features/templates/**`, `src/features/glossary/**` | **Claude F1 (İçerik)** |
| `src/features/learn/**`, `src/features/cases/**`, `src/features/home/**` | **Claude F2 (Öğrenme)** |
| `src/features/tools/**`, `src/features/sims/**` | **Claude F3 (Araç & Simülasyon)** |
| `src/routes.tsx` | Shell oluşturur; F-agentlar yalnızca kendi satırlarını ekler |

## Rotalar (HashRouter)
| Rota | Sayfa |
| :--- | :--- |
| `/` | Ana sayfa: "kaldığın yerden devam" + 4 giriş (Öğren, Kütüphane, Pratik, Araçlar) |
| `/ogren`, `/ogren/:levelId` | 3 seviyeli öğrenme yolu, modül listesi, 5 soruluk test |
| `/kutuphane`, `/kutuphane/:slug` | 8 bölüm makale okuyucu (içindekiler, kanıt rozetleri) |
| `/yetkinlikler`, `/yetkinlikler/:id` | 15 yetkinlik kartı + BARS detay |
| `/egzersizler`, `/egzersizler/:id` | 7 egzersiz kartı |
| `/sablonlar`, `/sablonlar/:id` | 7 şablon (kopyala / .md indir) |
| `/sozluk` | 36 terim, anlık arama |
| `/vakalar`, `/vakalar/:id` | 3 hatalı DM vakası: "önce sen bul, sonra uzmanı aç" |
| `/araclar/matris` | Yetkinlik–Egzersiz Matris Oluşturucu (5–7 seçim, ≥2 birincil kapsam kontrolü) |
| `/araclar/dm-gerekli-mi` | 6 soruluk karar aracı → AC / DC / Alternatif |
| `/pratik/orce` | ORCE Stüdyosu: ifadeyi "gözlem" vs "yorum" sınıflandır + yetkinliğe ata |
| `/pratik/bars` | BARS Kalibrasyon Arenası: kanıt paketini 1–5 puanla, uzmanla karşılaştır |
| `/pratik/geri-bildirim` | Dallanan geri bildirim görüşmesi (SBI) |

Bilgi mimarisi (üst menü ≤ 5): **Ana Sayfa · Öğren · Kütüphane · Pratik · Araçlar** (+ global arama/sözlük kısayolu).

## Veri Sözleşmesi
Tüm tipler `src/data/types.ts` içindedir (değiştirmeden önce yöneticiye sor). Her veri dosyası tipli `export const` döndürür.

## Ortak UI Kontratı (Shell sağlar, F-agentlar kullanır)
`src/components/ui/`: `Button`, `Badge` (EvidenceBadge dahil), `Card` (iç içe kullanılmaz), `Tabs`, `EmptyState`, `PageHeader`, `ProgressBar`, `Field/Input/Select/Checkbox`, `Callout`.
`src/lib/`: `useLocalStorage`, `progress.ts` (quiz skorları, okunan makaleler, simülasyon skorları — anahtar öneki `dm:`), `markdown.tsx` (MarkdownView), `download.ts`.

## Kalite Kapısı
`npm run build` hatasız, `npx tsc --noEmit` temiz, `npm test` yeşil. Klavye ile tüm akışlar kullanılabilir, focus görünür, `prefers-reduced-motion` saygılı, 375px'te taşma yok.
