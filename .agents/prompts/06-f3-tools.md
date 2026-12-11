Sen "Claude F3 (Araç & Simülasyon)" agentısın (yazılım). Çalışma dizini: C:\Users\Ahmed Adar\Desktop\ai\dm-platform

ÖNCE OKU:
- ARCHITECTURE.md, DESIGN.md, docs/design/VISUAL-SYSTEM.md
- docs/ux/UX-SPEC.md (§0, §8, §9, §10, §11, §12), docs/ux/MICROCOPY.md (§9–§14), docs/ux/ACCEPTANCE.md (G, MX, DEC, ORCE, BARS, FB)
- src/data/types.ts, src/data/index.ts, src/data/sims.ts
- src/styles/tokens.css
- src/components/ui/index.ts (Button, LinkButton, Badge, Card, Tabs, PageHeader, ProgressBar, Field, Checkbox, Radio, RadioGroup, Callout, EmptyState, Kbd)
- src/lib/progress.ts, src/lib/useLocalStorage.ts, src/lib/download.ts

YETKİ SINIRI: YALNIZCA şu dizinlere yazabilirsin (diğer dosyalara dokunma — paralel F1 ve F2 agentları çalışıyor; `src/routes.tsx` zaten tüm sayfalarını lazy import ediyor, ona dokunma):
- `src/features/tools/**`
- `src/features/sims/**`

GÖREV — Aşağıdaki 5 etkileşimli sayfayı, saf hesaplama yardımcılarını, CSS dosyalarını ve Vitest testlerini (`UX-SPEC.md` + `MICROCOPY.md` + `ACCEPTANCE.md` kriterlerine birebir uyarak) geliştir:

1. **`src/features/tools/matrixLogic.ts` + `MatrixPage.tsx` (`/araclar/matris`)**:
   - `localStorage` anahtarı `matrix` (`dm:matrix` otomatik eklenir) ile `{ competencyIds, exerciseIds, off, updatedAt }` kalıcı tut.
   - `?y=id1,id2` URL parametresi varsa açılışta ön seçim yap (maks. 7; fazlası yok sayılır).
   - **Yetkinlik seçimi (5–7 kısıtı):** 15 yetkinlik `Tabs` ile ("Genel (12)", "Havacılık/HRO (3)"). Üstte sayaç (`{n} yetkinlik seçildi · hedef 5–7`) + durum ikonu+metni. 7 seçili iken seçilmemiş kutular `aria-disabled="true"` (odaklanabilir, `disabled` değil); tıklanınca seçilmez ve `role="status"` ile "En fazla 7 yetkinlik seçebilirsin. Önce birini kaldır." uyarısı görünür. Seçili yetkinlik çipleri "×" ile kaldırılır.
   - **2 Hazır Set:** "Genel yönetici (6)" (`competencies` içinde `no` ∈ `[1,2,4,5,6,10]`) ve "Havacılık operasyon müdürü (6)" (`no` ∈ `[1,5,6,13,14,15]`). Mevcut seçim varsa uyarı/geri al akışı.
   - **Egzersiz sütunları:** 7 egzersiz checkbox (varsayılan açık 4: `etray`, `grup`, `rol`, `vaka`). `<2` açıkta uyarı ve dışa aktarma kilitli (`aria-disabled`).
   - **Canlı Matris (`role="grid"`, ok tuşlarıyla gezinme):** Hücrelerde `B` (dolu nokta/ikon) = birincil, `İ` = ikincil, `—` = önerilmez; sabit lejant üstte. Birincil hücreler `aria-pressed` düğmedir ("puanlanıyor/puanlanmıyor" — `off` dizisinde `"compId:exId"` olarak tutulur).
   - **Kapsam & Yük Kontrolü:** Her satır sonunda puanlanan birincil sayısı (`≥2` `CheckCircle2` Yeterli, `1` `AlertTriangle` Eksik + tek tık "{Egzersiz} ekle" önerisi, `0` `XCircle` Kapsanmıyor). Alt satır "Yük": her açık egzersizdeki puanlanan birincil yetkinlik sayısı (`≤3` Uygun, `4` Sınırda, `≥5` `AlertTriangle` "Fazla yük — önerilen ≤4 yetkinlik"). Altında "Uyarılar ({n})" listesi.
   - **Dışa Aktarma:** 5–7 yetkinlik ve ≥2 egzersizde etkin. "Markdown indir" (birincil, `dm-matris-YYYY-AA-GG.md`), "CSV indir" (`'\uFEFF' + csv` ile UTF-8 BOM + `;` ayraçlı, Türkçe Excel uyumlu), "Panoya kopyala (Markdown)".
   - **Mobil (<768px):** `Tabs` ("Seç" / "Matris") + üstte sticky özet + yatay kaydırmasız yetkinlik bazlı liste görünümü.
   - "Matrisi temizle" → geri alınabilir bildirim/toast.

2. **`src/features/tools/DecisionPage.tsx` (`/araclar/dm-gerekli-mi`)**:
   - `localStorage` anahtarı `decision` (`{ answers: (number|null)[], started: boolean, completedAt?: string, updatedAt }`).
   - 6 soruluk adım adım sihirbaz ("Soru {k}/6" + `ProgressBar`, tamamlanan adımlara geri tıklama, "Geri" ve "İleri"/"Sonucu gör" — seçim yapılmadan "İleri" `aria-disabled="true"`, seçimde otomatik ilerleme YOK). Klavye `1–4`, `Enter` ileri, `Alt+←` geri.
   - Sonuç ekranı: En yüksek toplam skorlu `decisionOutcome` (AC / DC / Alternatif), `description`, yanıtlarından öneriyi en çok destekleyen ilk 3 gerekçe, fark ≤ 2 ise "Sonuç sınırda" `AlertTriangle` uyarısı, `nextSteps` (≤4–6 madde), "Ne zaman kullanılmamalı?" bağlamsal 3 uyarı + "Tüm durumlar (6)" açılır liste, birincil aksiyon ("Matris Oluşturucu'ya geç" → `/araclar/matris` veya "Bölüm 1.2'yi oku" → `/kutuphane/temel-kavramlar`), "Sonucu kopyala (Markdown)", "Baştan başla".

3. **`src/features/sims/OrcePage.tsx` (`/pratik/orce`)**:
   - `localStorage` anahtarı `orce` + `saveSimScore('orce', accuracyPct)`.
   - Giriş: kısa açıklama + "Oturumu başlat (10 not)" (20 notluk havuzdan tohumlu deterministik 5 gözlem + 5 yorum karıştırılmış oturum; yarım varsa "Devam et ({k}/10)").
   - Not ekranı: alıntı kutusu, segmentli ilerleme.
     - **Adım 1:** "Bu not gözlem mi, yorum mu?" (2 düğme: `Gözlem` / `Yorum`, kısayol G/Y veya 1/2). Seçim anında kilitlenir ve `why` açıklaması açılır.
     - **Adım 2:** Yalnızca gerçek `item.kind === 'gozlem'` ise açılır (yorumsa "Yorumlar yetkinliğe atanmaz. Ham davranışa çevir." notu). 4 seçenek: doğru yetkinlik + `item.id` tohumlu deterministik 3 çeldirici (kısayol 1–4). Anında geri bildirim + `/yetkinlikler/${id}` linki.
   - Oturum sonu özeti: "{n} nottan {k}'ini doğru sınıfladın", Gözlem/yorum ayrımı + Yetkinlik ataması ayrı satırlar; **"En çok karıştırdığın"** örüntü analizi (yön hatası ≥2 veya aynı yetkinlik çifti ≥2); ORCE formu linki → `/sablonlar/orce-formu`; "Yanlışları tekrar et ({n})" veya "Yeni oturum"; "BARS Arenası'na geç" linki.

4. **`src/features/sims/BarsPage.tsx` (`/pratik/bars`)**:
   - `localStorage` anahtarı `bars` + `pref` (`{ anchors: true }`) + `saveSimScore('bars', exactCount)`.
   - `?yetkinlik=<id>` query parametresi varsa o yetkinliğin vakalarını başa al.
   - Giriş + Vaka ekranı (masaüstü 2 sütun: sol Kanıt paketi, sağ yapışkan 1–5 BARS `RadioGroup`; mobil tek sütun + sticky alt "Uzmanla karşılaştır").
   - "Çıpaları gizle/göster" anahtarı (`dm:pref` içinde saklanır, varsayılan açık; `C` kısayolu).
   - **Karşılaştırmadan önce uzman puanı/gerekçesi/trapBias DOM'da render EDİLMEZ!**
   - Karşılaştır basınca: puan kilitlenir, "Senin puanın / Uzman puanı" + fark rozeti (`0`: `CheckCircle2` "Uzmanla aynı puan", `1`: `AlertTriangle` "1 puan fark", `≥2`: `OctagonX` "{n} puan fark" + yön metni) + `rationale` + `trapBias` ("Bu vakadaki tuzak: ...") + açılır `details` çıpa kıyası.
   - 6 vaka sonunda **Yanlılık Profili**: işaretli ortalama sapma `d̄ = mean(sen - uzman)` (`≥ +0.5` Hoşgörü eğilimi `ArrowUp`, `≤ -0.5` Katılık eğilimi `ArrowDown`, aksi Dengeli `Minus`), ≥4 kez `3` seçildiyse merkezi eğilim uyarısı, 6 satırlık tablo, düşülen tuzaklar listesi, "6 vaka kesin hüküm değil, bir işarettir." notu.

5. **`src/features/sims/FeedbackPage.tsx` (`/pratik/geri-bildirim`)**:
   - `localStorage` anahtarı `feedback` + `pref` (`{ coachOpen: false }`) + `saveSimScore('feedback', openness)`.
   - Sohbet akışı (`role="log"`, `aria-live="polite"`): Katılımcı solda (`User` ikonu + "Katılımcı"), Sen sağda (seçilen yanıt + delta rozeti `Açıklık +1/-1/±0` + açılır "Koç notu"). Başlıkta `role="meter"` Açıklık barı (`50 + 10 × Σdelta`, `0..100` clamp; 0–29 Savunmada, 30–69 Temkinli, 70–100 Açık), "Koç notlarını açık tut" anahtarı ve "Son seçimi geri al" düğmesi.
   - Yeni katılımcı yanıtı ~600 ms sonra gelir (`prefers-reduced-motion` kontrolüyle anında).
   - Altta 2–4 seçenek `RadioGroup` + "Söyle" (mobilde sticky alt).
   - Bitişte (`next === null`): "Görüşme bitti", son açıklık özeti, tüm adımların koç notlarıyla yol tekrarı (ilk 4 + "Tümü"). *(Not: `FeedbackOption.criteria` henüz `types.ts`'te tanımlı olmadığından `UX-SPEC.md` §12 ve `ACCEPTANCE.md` `FB-12` uyarınca rubrik bölümü gizlenir; `types.ts`'te varsa ileride çalışacak şekilde tip-güvenli yazılabilir.)* Aksiyonlar: "Farklı bir yol dene", "Geri bildirim rehberini aç (Şablon 6)" → `/sablonlar/geri-bildirim-raporu`.

6. **Unit Testler (`src/features/tools/__tests__/tools.test.ts`):**
   - Matris mantığı (5–7 kısıtı, kapsam hesabı, egzersiz yükü hesabı, CSV UTF-8 BOM & Markdown çıktısı), karar aracı skor hesaplaması ve ORCE/BARS/Feedback saf hesap fonksiyonları için kapsamlı Vitest testleri yaz.
   - İş bitince `npx tsc --noEmit`, `npm run build`, `npx vitest run src/features/tools` çalıştır.

KURALLAR:
- CSS yalnızca `src/features/<alan>/*.css` içinde ve SADECE `tokens.css` değişkenleriyle (`#hex`, `rgb()` YASAK!).
- Renk tek başına anlam taşımasın (her zaman ikon + metin). Kicker/eyebrow YASAK, iç içe `Card` YASAK, emoji/unicode ikon YASAK (`lucide-react` kullan), "sen" dili (`MICROCOPY.md`).
- 375px mobilde yatay taşma olmayacak.
- Bitince kısa özet ver: oluşturulan dosyalar, `tsc`/`build`/`vitest` sonucu, varsa açık notlar.
