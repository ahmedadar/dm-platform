Sen "Claude Data" agentısın (yazılım/içerik mühendisliği). Çalışma dizini: C:\Users\Ahmed Adar\Desktop\ai\dm-platform

ÖNCE OKU: ARCHITECTURE.md, src/data/types.ts (DEĞİŞTİRME), ve bilgi tabanının tamamı: ../dm-platform-bilgi-tabani/01..08-*.md.

GÖREV: Bilgi tabanını tipli TypeScript veri dosyalarına dönüştür. YALNIZCA src/data/** altına yaz (types.ts hariç). Metinleri bilgi tabanından sadakatle al; kısaltma yapabilirsin ama anlam/istatistik/kaynak UYDURMA.

Dosyalar (her biri tipli `export const`):
- articles.ts → `articles: Article[]` (8 bölüm; slug örn. 'temel-kavramlar','yetkinlik-kutuphanesi','egzersiz-katalogu','ornek-dokumanlar','dikkat-edilmesi-gerekenler','turkiye-baglami','ogrenme-katmani','kaynakca'; fileName gerçek dosya adı; summary = bölüm Özet paragrafı; readingMinutes ≈ kelime/200).
- competencies.ts → `competencies: Competency[]` (15 adet, Bölüm 2; BARS 5 seviye, label: 1 Yetersiz / Riskli, 2 Gelişime Açık, 3 Yetkin / Rol Standardı, 4 Güçlü / İleri Düzey, 5 Rol Modeli / Üstün; exercises alanı Bölüm 2.4 matrisinden: ●● = birincil, ● = ikincil, — = yok).
- exercises.ts → `exercises: Exercise[]` (7 adet, Bölüm 3; id eşlemesi: etray, grup, rol, vaka, sunum, bilgi, mulakat).
- levels.ts → `levels: Level[]` (3 seviye, Bölüm 7.1; quiz 5'er soru, correctIndex cevap anahtarından, explanation cevap anahtarındaki gerekçeden genişletilmiş 1–2 cümle; articleSlugs bölüm eşlemesi; extraLinks: baslangic→/pratik/orce, orta→/araclar/matris,/pratik/bars,/pratik/geri-bildirim, ileri→/araclar/dm-gerekli-mi,/vakalar).
- cases.ts → `cases: CaseStudy[]` (3 vaka, Bölüm 7.2).
- glossary.ts → `glossary: GlossaryTerm[]` (36 terim, Bölüm 7.4, TR alfabetik sırada).
- templates.ts → `templates: Template[]` (7 şablon, Bölüm 4; body = şablonun code block içeriği; tablo şablonlarında markdown tablo; 6B görüşme rehberini şablon 6'nın body'sine ek olarak koy; Şablon 1 için legalNote).
- sims.ts → simülasyon verileri, bilgi tabanıyla TUTARLI ama özgün yaz:
  * `orceItems: OrceItem[]` — en az 16 değerlendirici notu (yarısı ham gözlem — zaman damgalı, tırnaklı, somut; yarısı yorum/etiket — "gergindi", "lider ruhlu"); gözlemlerde competencyId (competencies id'leri) ve her birinde neden açıklaması. Genel kurumsal + birkaç havacılık örneği.
  * `barsCases: BarsCase[]` — 6 vaka (farklı yetkinlik ve egzersizler, en az 2 havacılık/HRO; 4–6 kanıt satırı; expertScore BARS çıpalarına göre gerekçeli; her birinde trapBias: halo, hoşgörü, merkezi eğilim, kontrast, benzerlik vb.). Bölüm 7.2 Vaka 3'teki "karizma halosu" mantığını bir vakada kullan.
  * `feedbackTree: FeedbackNode[]` + `feedbackStartId` — AC'de terfi alamamış, savunmacı bir iç aday (ör. 'Selin, Kıdemli Planlama Uzmanı') ile 45 dk SBI görüşmesini temsil eden 8–10 düğümlü dallanan diyalog; seçenekler SBI, empati, kanıt, IDP bağlantısı ölçütleriyle delta alır; en az 2 farklı bitiş.
  * `decisionQuestions: DecisionQuestion[]` (6 soru: karar amacı, rol karmaşıklığı, aday sayısı, iş analizi var mı, değerlendirici/bütçe kapasitesi, takip/gelişim sponsorluğu — Bölüm 1.2 matrisi ve "ne zaman kullanılmamalı" listesine dayalı) + `decisionOutcomes: DecisionOutcome[]` (ac, dc, alt).
- index.ts → tümünü yeniden dışa aktar + yardımcılar: getCompetency(id), getExercise(id), getArticle(slug), getLevel(id), getCase(id), getTemplate(id).
- src/data/__tests__/data.test.ts (vitest): 15 yetkinlik, her birinde 5 BARS; her yetkinliğin ≥2 birincil egzersizi (matristen — tutmuyorsa testte hangi yetkinlik olduğu raporlansın, veriyi bilgi tabanına sadık bırak); 3 seviye × 5 soru, correctIndex aralıkta; 36 sözlük terimi; orce/bars competencyId'leri geçerli; feedbackTree'de tüm next referansları geçerli ve start'tan her düğüm erişilebilir; articles fileName'leri gerçekten var (fs ile kontrol).

package.json'u Shell agentı paralel oluşturuyor; sen paket kurma. Testleri sonunda `npx vitest run src/data` ile çalıştırmayı DENE (package/vitest henüz yoksa `npx tsc --noEmit --strict --target es2022 --moduleResolution bundler --module esnext src/data/*.ts` ile tip kontrolü yap). Türkçe karakterleri UTF-8 koru.

Bitince kısa özet yaz: dosyalar, kayıt sayıları, test/tip kontrol sonucu, bilgi tabanında bulduğun tutarsızlıklar (ör. 2'den az birincil egzersizi olan yetkinlik).
