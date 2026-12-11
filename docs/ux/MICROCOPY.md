# DM Atölye — Mikro Metin Kılavuzu

Sahip: Claude UX Tasarım. Yer tutucular `{süslü}`. Bu metinler `src/` içinde tek yerde (`copy.ts` önerisi) toplanır; bileşenler sabit yazmaz.

## 1. Ses ve kurallar

**Hitap: "sen".** Gerekçe: hedef kitle (İK uzmanı, yeni değerlendirici) bir meslektaşla konuşur gibi çalışır; "siz" mesafe ve resmî ağırlık katar, "sen" profesyonelliği bozmadan sıcaklık verir. Ton: sakin, net, yargılamayan; abartı ve ünlem yok.

| Kural | Örnek (doğru) | Kaçın |
| :-- | :-- | :-- |
| Düğme eylemi adlandırır (fiil) | "Testi başlat", "Matrisi indir" | "Tamam", "Gönder", "Devam" (tek başına) |
| Hata: sorun + çıkış yolu | "Bu bölüm bulunamadı. Kütüphaneye dön." | "Bir hata oluştu." |
| Boş durum: ne olduğu + sonraki adım | "Henüz tespit yazmadın. Önce kendin dene." | "Veri yok." |
| Terim ilk geçişte `Türkçe (English)`; sonra kısaltma | "Değerlendirme Merkezi (Assessment Center, AC)" → "AC" | İlk geçişte yalnızca kısaltma |
| Geri bildirimde suçlama yok, davranışı anlat | "Bu bir yorum; ham davranışa çevir." | "Yanlış yaptın." |
| Sayılar rakamla, birim ekle | "3 yetkinlik", "18 dk" | "üç yetkinlik" |
| Tarih/zaman göreli ya da `12 Aralık 2026` | "dün bıraktın", "3 ay önce" | `2026-12-12` |
| Ünlem, "Tebrikler!!", emoji yok | "5 sorudan 4'ünü doğru yanıtladın." | "Harikasın!" |
| Ekran okuyucu: ikon düğmelerin metin karşılığı zorunlu | `aria-label="Aramayı aç"` | Etiketsiz ikon |

**Terim bildirimi (ilk geçiş):** DM = Değerlendirme/Gelişim Merkezi (Assessment/Development Center). AC = Değerlendirme Merkezi (Assessment Center). DC = Gelişim Merkezi (Development Center). ORCE = Gözlemle–Kaydet–Sınıflandır–Değerlendir (Observe–Record–Classify–Evaluate). BARS = Davranışa Dayalı Çıpalı Ölçek (Behaviorally Anchored Rating Scale). SBI = Durum–Davranış–Etki (Situation–Behavior–Impact). IDP = Bireysel Gelişim Planı (Individual Development Plan). Her sayfa kendi ilk geçişinde açar; sözlükte tam karşılığı vardır.

## 2. Genel (kabuk)

| Anahtar | Metin |
| :-- | :-- |
| nav.home / learn / library / practice / tools | Ana Sayfa · Öğren · Kütüphane · Pratik · Araçlar |
| nav.glossary | Sözlük |
| nav.search | Ara |
| nav.search.aria | Aramayı aç (Ctrl+K) |
| nav.menu / nav.menu.close | Menü · Menüyü kapat |
| nav.skip | İçeriğe geç |
| sub.learn | Öğrenme yolu · Vakalar |
| sub.library | Makaleler · Yetkinlikler · Egzersizler · Şablonlar |
| sub.practice | ORCE Stüdyosu · BARS Arenası · Geri Bildirim |
| sub.tools | Matris Oluşturucu · DM Gerekli mi? |
| breadcrumb.aria | Bulunduğun yer |
| footer.local | İlerlemen yalnızca bu tarayıcıda saklanır. Hiçbir veri dışarı gönderilmez. |
| footer.reset | İlerlememi sıfırla |
| reset.title | İlerlemeyi sıfırla |
| reset.body | Tüm ilerlemen silinecek. Bu işlem geri alınamaz. |
| reset.cancel / reset.confirm | Vazgeç · Her şeyi sil |
| storage.banner | Tarayıcı ilerlemeyi kaydedemiyor. Bu oturumda devam edebilirsin; sayfayı kapatınca kayıt silinir. |
| storage.banner.close | Bandı kapat |
| autosave.saving / saved | Kaydediliyor… · Kaydedildi |
| toast.undo | Geri al |
| toast.cleared | Temizlendi. |
| notfound.title | Bu sayfa bulunamadı |
| notfound.body | Adres değişmiş ya da hiç var olmamış olabilir. |
| notfound.home / search | Ana sayfaya dön · Ara |
| generic.back / next / close | Geri · İleri · Kapat |
| generic.retry | Yeniden dene |
| generic.show.all | Tümünü göster ({n}) |
| generic.show.less | Daha az göster |
| generic.copy / copied | Kopyala · Kopyalandı |
| generic.copy.fail | Panoya erişilemedi. Metni elle seçip kopyala. |
| generic.read / unread / reading | Okundu · Okunmadı · Okunuyor %{pct} |
| generic.recommended | Önerilen |

## 3. Global arama

| Anahtar | Metin |
| :-- | :-- |
| search.placeholder | Yetkinlik, terim, makale ara… |
| search.label | Sitede ara |
| search.hint | ↑↓ gezin · Enter aç · Esc kapat |
| search.group.pages | Sayfalar ve araçlar |
| search.group.comp / ex / gloss / art / tpl / case | Yetkinlikler · Egzersizler · Sözlük · Makaleler · Şablonlar · Vakalar |
| search.recent | Son açtıkların |
| search.more | {n} sonucun tamamını göster |
| search.empty | “{q}” için sonuç yok. Yazımı kontrol et ya da Sözlük'te ve Kütüphane'de ara. |
| search.empty.links | Sözlük'te ara · Kütüphane'de ara |
| search.count (okuyucu) | {n} sonuç bulundu |

## 4. Ana sayfa

| Anahtar | Metin |
| :-- | :-- |
| home.title | DM Atölye |
| home.first.lead | Değerlendirme ve Gelişim Merkezi (DM) uygulamasını yaparak öğren. |
| home.first.cta | Seviye 1'e başla |
| home.first.alt | Bu alanda deneyimli misin? Kütüphaneye göz at |
| home.resume.title | Kaldığın yerden devam et |
| home.resume.cta | Devam et |
| home.resume.when | {dün bıraktın / 3 saat önce / 2 ay önce} |
| home.resume.quiz | Seviye {n} testi · {k}. sorudan |
| home.resume.article | {başlık} · %{pct} okundu |
| home.resume.sim | {ad} · {k}/{n} |
| home.resume.case | Vaka: {başlık} · notların hazır |
| home.resume.matrix | Matris taslağı · {n} yetkinlik |
| home.resume.decision | DM gerekli mi? · {k}/6 adım |
| home.next.title | Sıradaki adın |
| home.next.level | Seviye {n}: {başlık} |
| home.next.review | Seviye {n}: yanlışları tekrar et |
| home.next.done | Her şeyi tamamladın. Pratiği tazele: |
| home.next.link | Sıradaki öneri: {ad} |
| home.entries.title | Başka bir yerden başla |
| home.entry.learn.first | 3 seviye, her biri 5 soruluk test |
| home.entry.library.first | 8 bölümlük bilgi tabanı |
| home.entry.practice.first | Gözlem, puanlama ve geri bildirim alıştırmaları |
| home.entry.tools.first | Matris kur, DM gerekli mi karar ver |
| home.entry.learn.prog | {k}/3 seviye tamamlandı |
| home.entry.library.prog | {k}/8 makale okundu |
| home.entry.practice.prog | {k}/3 simülasyon denendi |
| home.entry.tools.prog | Matris taslağın var · Karar aracı tamamlandı |

## 5. Öğren ve test

| Anahtar | Metin |
| :-- | :-- |
| learn.title | Öğrenme yolu |
| learn.level.status.none | Başlanmadı |
| learn.level.status.read | Okuma: {k}/{n} modül |
| learn.level.status.best | Test: en iyi {k}/5 |
| learn.level.status.review | Yanlışlarını tekrar edebilirsin |
| learn.level.order | Önce Seviye {n} önerilir. Yine de devam edebilirsin. |
| learn.level.cta.resume | Seviye {n}'e devam et |
| learn.level.goals | Öğrenme hedefleri |
| learn.level.modules | Okuyacağın bölümler |
| learn.level.practice | İlgili pratik |
| learn.level.cta.read | İlk modülü oku: {başlık} |
| learn.level.cta.test | Testi şimdi çöz |
| learn.level.cta.start | Testi başlat |
| learn.level.cta.continue | Teste devam et ({k}. soru) |
| learn.level.cta.restart | Baştan başla |
| learn.level.cta.wrong | Yanlışları tekrar et ({n}) |
| learn.level.cta.retake | Testi yeniden çöz |
| learn.level.cta.nextlevel | Sıradaki seviye: {başlık} |
| quiz.exit | Testten çık |
| quiz.exit.note | Yanıtların kayıtlı; kaldığın yerden devam edersin. |
| quiz.progress | Soru {k}/5 |
| quiz.seg.correct / wrong / current / pending | Soru {k}: doğru · yanlış · şu anki · bekliyor |
| quiz.pick | Bir seçenek seç. |
| quiz.check | Kontrol et |
| quiz.next / quiz.finish | Sonraki soru · Sonucu gör |
| quiz.correct | Doğru |
| quiz.wrong | Yanlış — doğru cevap: {harf} |
| quiz.mark.yours / correct | Senin cevabın · Doğru cevap |
| quiz.result.title | {n} sorudan {k}'ini doğru yanıtladın. |
| quiz.result.best.new | Yeni en iyi skorun: {k}/5. |
| quiz.result.best.kept | En iyi skorun {k}/5 olarak kaldı. |
| quiz.result.perfect | Beşte beş. Bu seviyeyi tamamladın. |
| quiz.result.list | Soru soru sonuç |
| quiz.retry.title | Yanlışları tekrar et |
| quiz.retry.result | {n} yanlıştan {m}'ini düzelttin. |
| quiz.retry.note | Bu tekrar en iyi skorunu değiştirmez. |
| quiz.error.level | Bu seviye bulunamadı. |
| quiz.error.data | Bu seviyenin testi eksik yüklendi. Sayfayı yenile; sürerse Öğrenme yoluna dön. |

## 6. Kütüphane ve okuyucu

| Anahtar | Metin |
| :-- | :-- |
| lib.title | Kütüphane |
| lib.cta.next | Sıradaki bölümü oku: {başlık} |
| lib.cta.resume | Devam et · %{pct} |
| lib.all.read | Tüm bölümleri okudun. |
| lib.minutes | {n} dk |
| lib.error.slug | Bu bölüm bulunamadı. |
| lib.error.load | Bu bölümün metni yüklenemedi. |
| lib.back | Kütüphaneye dön |
| reader.toc | İçindekiler |
| reader.toc.open | İçindekiler'i aç |
| reader.progress.aria | Okuma ilerlemesi: %{pct} |
| reader.resume | Kaldığın yerden devam et (%{pct}) |
| reader.mark | Okundu işaretle |
| reader.marked | Okundu · Geri al |
| reader.hint.end | Bölümü bitirdin gibi görünüyor. |
| reader.prev / next | Önceki: {başlık} · Sonraki: {başlık} |
| reader.next.cta | Sonraki bölüm |
| badge.strong | Güçlü Kanıt |
| badge.standard | Standart |
| badge.practice | Uygulayıcı Deneyimi |
| badge.limited | Sınırlı |
| badge.tip.strong | Hakemli meta-analizlerle doğrulanmış bulgu. |
| badge.tip.standard | Uluslararası standart, mesleki ilke veya mevzuata dayanır. |
| badge.tip.practice | Saha pratiğine dayanır; kurumuna göre uyarlaman gerekir. |
| badge.tip.limited | Literatür sınırlı; tek bir değer doğrulanamadı. |
| badge.tip.link | Kanıt matrisi (Bölüm 8.3) |
| badge.legend | Kanıt rozetleri ne demek? |

## 7. Yetkinlikler, egzersizler, şablonlar, sözlük

| Anahtar | Metin |
| :-- | :-- |
| comp.title | Yetkinlikler |
| comp.filter.all / general / hro | Tümü ({n}) · Genel ({n}) · Havacılık/HRO ({n}) |
| comp.def | Tanım |
| comp.bars | BARS merdiveni (Davranışa Dayalı Çıpalı Ölçek, 1–5) |
| comp.bars.std | Rol standardı |
| comp.pos / neg | Pozitif göstergeler · Negatif göstergeler |
| comp.ex | Hangi egzersizlerde gözlenir |
| comp.ex.primary / secondary | Birincil · İkincil |
| comp.pitfalls | Sık yapılan gözlem hataları |
| comp.cta.practice | Bu yetkinlikle BARS'ta pratik yap |
| comp.link.matrix | Matrise ekle |
| comp.error | Yetkinlik bulunamadı. |
| ex.title | Egzersizler |
| ex.tab.general / steps / mistakes / fit | Genel · Adımlar · Hatalar · Uygunluk |
| ex.meta.duration / ratio / virtual | Süre · Katılımcı:değerlendirici · Sanal uygunluk |
| ex.suitable / unsuitable / aviation | Ne zaman uygun · Ne zaman uygun değil · Havacılık notu |
| ex.error | Egzersiz bulunamadı. |
| tpl.title | Şablonlar |
| tpl.howto | Nasıl kullanılır |
| tpl.copy | Metni kopyala |
| tpl.download | İndir (.md) |
| tpl.legal | Hukuki not |
| tpl.error | Şablon bulunamadı. |
| gloss.title | Sözlük |
| gloss.search | Terim ara (Türkçe ya da İngilizce) |
| gloss.count | {n} terim |
| gloss.empty | “{q}” bulunamadı. Daha kısa bir sözcük dene ya da aramayı temizle. |
| gloss.clear | Aramayı temizle |

## 8. Vakalar

| Anahtar | Metin |
| :-- | :-- |
| case.title | Vakalar |
| case.lead | Önce hataları kendin bul, sonra uzman teşhisini aç. |
| case.status.none / notes / revealed | Başlamadın · Notların var · Uzman teşhisi açıldı · {k}/{n} buldun |
| case.scenario | Senaryo |
| case.write.title | Tespitlerin |
| case.write.hint | Her hatayı ayrı satıra yaz. |
| case.write.placeholder | Örn. Tek egzersiz kullanılmış; çoklu simülasyon yok. |
| case.write.count | {n} tespit |
| case.cta.reveal | Uzman teşhisini göster |
| case.reveal.empty.title | Henüz tespit yazmadın. |
| case.reveal.empty.body | Önce kendin denemen öğrenmeyi artırır. |
| case.reveal.back / force | Yazmaya dön · Yine de göster |
| case.yours | Senin tespitlerin |
| case.edit | Düzenle |
| case.expert | Uzman teşhisi |
| case.found.check | Bunu ben de bulmuştum |
| case.found.count | {k}/{n} hatayı buldun |
| case.fixes | Düzeltmeler |
| case.next | Sıradaki vaka |
| case.delete | Notlarımı sil |
| case.delete.confirm | Notların silinecek. Uzman teşhisi açık kalır. |
| case.error | Vaka bulunamadı. |
| case.tab.yours / expert | Senin notların · Uzman teşhisi |

## 9. Matris Oluşturucu

| Anahtar | Metin |
| :-- | :-- |
| matrix.title | Matris Oluşturucu |
| matrix.lead | 5–7 yetkinlik seç; her biri en az 2 birincil gözlemle kapsansın. |
| matrix.comp.title | Yetkinlikler |
| matrix.count | {n} yetkinlik seçildi · hedef 5–7 |
| matrix.count.low | {k} yetkinlik daha seç. |
| matrix.count.ok | Uygun aralık. |
| matrix.count.max | Üst sınıra ulaştın. |
| matrix.max.blocked | En fazla 7 yetkinlik seçebilirsin. Önce birini kaldır. |
| matrix.max.why | Neden 7? 5–7 yetkinlik, değerlendirici yükünü ve ölçüm geçerliğini korur (Taskforce, 2015). |
| matrix.max.row | Üst sınıra ulaştın. Seçmek için önce birini kaldır. |
| matrix.chip.remove | {ad} yetkinliğini kaldır |
| matrix.preset.general | Hazır set: Genel yönetici (6) |
| matrix.preset.aviation | Hazır set: Havacılık operasyon müdürü (6) |
| matrix.preset.confirm | Mevcut seçimin değişecek. |
| matrix.ex.title | Egzersiz sütunları |
| matrix.ex.low | En az 2 egzersiz aç; her yetkinlik ≥2 birincil gözlem ister. |
| matrix.legend | B = Birincil (egzersiz bu yetkinliği doğrudan tetikler) · İ = İkincil (destekleyici kanıt) · — = Önerilmez |
| matrix.cell.on | {y} × {e}: birincil, puanlanıyor |
| matrix.cell.off | {y} × {e}: birincil, puanlanmıyor |
| matrix.cell.sec | {y} × {e}: ikincil |
| matrix.cell.none | {y} × {e}: önerilmez |
| matrix.cover.ok | {k}/2 Yeterli |
| matrix.cover.low | {k}/2 Eksik |
| matrix.cover.zero | 0/2 Kapsanmıyor |
| matrix.cover.fix | {egzersiz} ekle |
| matrix.cover.fix.none | Bu yetkinlik için daha fazla egzersiz aç. |
| matrix.load.row | Egzersiz yükü |
| matrix.load.ok | Uygun |
| matrix.load.edge | Sınırda |
| matrix.load.high | Fazla yük — önerilen ≤4 yetkinlik |
| matrix.load.fix | Bir yetkinliği başka egzersizde puanla (örn. {egzersiz}) ya da hücreyi kapat. |
| matrix.warn.title | Uyarılar ({n}) |
| matrix.warn.none | Uyarı yok. Matrisin dengeli görünüyor. |
| matrix.empty.title | Matris için yetkinlik seç |
| matrix.empty.body | Soldan 5–7 yetkinlik işaretle ya da hazır setlerden birini kullan. |
| matrix.export.md | Markdown indir |
| matrix.export.csv | CSV indir |
| matrix.export.copy | Panoya kopyala (Markdown) |
| matrix.export.blocked | İndirmek için 5–7 yetkinlik seç ve en az 2 egzersiz aç. |
| matrix.export.note | CSV, Türkçe Excel ile uyumludur (noktalı virgül ayraçlı, UTF-8). |
| matrix.export.done | Matris indirildi. |
| matrix.export.warn | Uyarıların dosyaya yazılacak. |
| matrix.clear | Matrisi temizle |
| matrix.tab.pick / matrix | Seç · Matris |
| matrix.summary | {n} yetkinlik · {m} egzersiz · {w} uyarı |

## 10. DM Gerekli mi?

| Anahtar | Metin |
| :-- | :-- |
| dec.title | DM Gerekli mi? |
| dec.lead | 6 kısa soruyla kurumuna AC, DC ya da bir alternatifin uygun olup olmadığını gör. |
| dec.start | Başla |
| dec.progress | Soru {k}/6 |
| dec.pick | Bir seçenek seç. |
| dec.back / next / finish | Geri · İleri · Sonucu gör |
| dec.restart | Baştan başla |
| dec.result.ac | Önerilen: Değerlendirme Merkezi (Assessment Center, AC) |
| dec.result.dc | Önerilen: Gelişim Merkezi (Development Center, DC) |
| dec.result.alt | Önerilen: Alternatif yöntem |
| dec.why | Neden bu öneri? |
| dec.why.item | {soru} → {yanıtın} |
| dec.close | Sonuç sınırda: {ikinci} de uygun olabilir. İkisinin farkını Kütüphane Bölüm 1.1'de gör. |
| dec.steps | Sonraki adımlar |
| dec.avoid.title | Ne zaman kullanılmamalı? |
| dec.avoid.lead | Şu durumlardan biri geçerliyse bu öneri değişir. |
| dec.avoid.all | Tüm durumlar (6) |
| dec.avoid.1 | Salt teknik bilgi, mevzuat veya yazılım yeterliliği ölçülüyorsa: iş bilgisi testi çok daha ucuz ve geçerlidir. |
| dec.avoid.2 | Düşük karmaşıklıkta, yüksek devirli giriş rollerinde: yapılandırılmış mülakat ve iş örneklemi daha verimlidir. |
| dec.avoid.3 | İş analizi yapılmadıysa ya da rol tanımı belirsizse: egzersiz seçimi ve puanlama keyfileşir. |
| dec.avoid.4 | Karar önceden verildiyse (göstermelik uygulama): etik ve kurumsal itibar riski doğar. |
| dec.avoid.5 | Değerlendiriciler eğitimsizse ya da süre sıkıştırılmışsa: bu uygulama Değerlendirme Merkezi sayılmaz. |
| dec.avoid.6 | Gelişim takibi için bütçe ya da sponsor yoksa: rapor dağıtmak hayal kırıklığı yaratır. |
| dec.cta.matrix | Matris Oluşturucu'ya geç |
| dec.cta.read | Bölüm 1.2'yi oku |
| dec.copy | Sonucu kopyala (Markdown) |
| dec.error | Karar soruları yüklenemedi. Sayfayı yenile. |

## 11. ORCE Stüdyosu

| Anahtar | Metin |
| :-- | :-- |
| orce.title | ORCE Stüdyosu |
| orce.lead | ORCE: Gözlemle–Kaydet–Sınıflandır–Değerlendir (Observe–Record–Classify–Evaluate). Her notu önce türüne, sonra yetkinliğe ayır. |
| orce.start | Oturumu başlat (10 not) |
| orce.resume / new | Devam et ({k}/10) · Yeni oturum |
| orce.progress | Not {k}/10 |
| orce.exit | Oturumdan çık |
| orce.step1 | Bu not gözlem mi, yorum mu? |
| orce.opt.obs / opt.int | Gözlem · Yorum |
| orce.opt.obs.hint | Ham davranış: ne dedi, ne yaptı. |
| orce.opt.int.hint | Etiket ya da çıkarım: “agresif”, “kendine güvenli”. |
| orce.fb.correct | Doğru: bu bir {tür}. |
| orce.fb.wrong | Yanlış: bu bir {tür}. |
| orce.step2 | Hangi yetkinliğin kanıtı? |
| orce.fb2.correct | Doğru: {yetkinlik}. |
| orce.fb2.wrong | Yanlış: doğru yetkinlik {yetkinlik}. |
| orce.fb.int.note | Yorumlar yetkinliğe atanmaz. Ham davranışa çevir. |
| orce.comp.link | Yetkinliği incele |
| orce.next | Sonraki not |
| orce.finish | Özeti gör |
| orce.sum.title | {n} nottan {k}'ini doğru sınıfladın. |
| orce.sum.step1 | Gözlem/yorum ayrımı: {k}/{n} |
| orce.sum.step2 | Yetkinlik ataması: {k}/{m} |
| orce.conf.title | En çok karıştırdığın |
| orce.conf.int | Yorumu gözlem sandın: {n} kez |
| orce.conf.obs | Gözlemi yorum sandın: {n} kez |
| orce.conf.pair | Çoğunlukla {y1} yerine {y2} seçtin: {n} kez |
| orce.conf.none | Belirgin bir karışıklık örüntün yok. |
| orce.conf.perfect | Hatasız oturum. |
| orce.conf.tpl | ORCE formunu aç (Şablon 3) |
| orce.missed | Yanlış sınıflanan notlar |
| orce.cta.wrong | Yanlışları tekrar et ({n}) |
| orce.cta.new | Yeni oturum |
| orce.cta.bars | BARS Arenası'na geç |
| orce.error | Bu oturum için yeterli not yok. |

## 12. BARS Arenası

| Anahtar | Metin |
| :-- | :-- |
| bars.title | BARS Arenası |
| bars.lead | Kanıt paketini oku, Davranışa Dayalı Çıpalı Ölçek (BARS) ile 1–5 puan ver. Uzman puanı, sen puanı kilitledikten sonra açılır. |
| bars.start | Başla (6 vaka) |
| bars.resume | Devam et ({k}/6) |
| bars.progress | Vaka {k}/6 |
| bars.evidence | Kanıt paketi |
| bars.context | Bağlam |
| bars.score | Puanın (BARS 1–5) |
| bars.anchors.hide / show | Çıpaları gizle · Çıpaları göster |
| bars.pick | Bir puan seç. |
| bars.compare | Uzmanla karşılaştır |
| bars.locked | Puanın kilitlendi. |
| bars.you / expert | Senin puanın · Uzman puanı |
| bars.diff.0 | Uzmanla aynı puan |
| bars.diff.1 | 1 puan fark |
| bars.diff.n | {n} puan fark |
| bars.dir.high | Uzmandan {n} puan daha yüksek verdin. |
| bars.dir.low | Uzmandan {n} puan daha düşük verdin. |
| bars.rationale | Uzman gerekçesi |
| bars.trap | Bu vakadaki tuzak: {trapBias} |
| bars.anchor.compare | Çıpaları karşılaştır |
| bars.next / profile | Sonraki vaka · Profilimi gör |
| bars.profile.title | Yanlılık profilin |
| bars.profile.high | Uzmandan ortalama {x} puan yüksek verdin: hoşgörü eğilimi. |
| bars.profile.low | Uzmandan ortalama {x} puan düşük verdin: katılık eğilimi. |
| bars.profile.balanced | Puanların uzmanla dengeli: belirgin bir eğilim yok. |
| bars.profile.temp | Geçici profil ({n}/6 vaka) |
| bars.profile.exact | Birebir aynı puan: {k}/6 |
| bars.profile.mad | Ortalama mutlak fark: {x} |
| bars.profile.central | Çoğu puanın 3. Orta noktaya yaslanıyor olabilirsin. |
| bars.profile.traps | Bu tuzaklara düşmüş olabilirsin |
| bars.profile.note | 6 vaka kesin hüküm değil, bir işarettir. |
| bars.cta.retry | Yeniden dene |
| bars.cta.comp | En çok saptığın yetkinliği incele |
| bars.error | Bu arena için yeterli vaka yok. |

## 13. Geri Bildirim simülasyonu

| Anahtar | Metin |
| :-- | :-- |
| fb.title | Geri Bildirim Görüşmesi |
| fb.lead | Katılımcıyla görüş. Durum–Davranış–Etki (SBI) diliyle yanıt ver; açıklığı artır. |
| fb.start / resume | Görüşmeyi başlat · Devam et |
| fb.turn | Tur {k} |
| fb.speaker.p | Katılımcı |
| fb.speaker.me | Sen |
| fb.typing | Katılımcı yazıyor… |
| fb.pick | Yanıtını seç |
| fb.say | Söyle |
| fb.undo | Son seçimi geri al |
| fb.open.label | Açıklık |
| fb.open.low | Savunmada |
| fb.open.mid | Temkinli |
| fb.open.high | Açık |
| fb.open.aria | Açıklık: {kademe}, {n}/100 |
| fb.delta.up / down / flat | Açıklık +{n} · Açıklık −{n} · Açıklık ±0 |
| fb.coach | Koç notu |
| fb.coach.keep | Koç notlarını açık tut |
| fb.end | Görüşme bitti. |
| fb.sum.open | Son açıklık: {kademe} ({n}/100) |
| fb.rubric.title | Görüşmeni üç ölçüte göre değerlendir |
| fb.rubric.sbi | Durum–Davranış–Etki (SBI) |
| fb.rubric.emp | Empati |
| fb.rubric.idp | Bireysel Gelişim Planı (IDP) bağlantısı |
| fb.rubric.yes | Gösterdin |
| fb.rubric.part | Kısmen |
| fb.rubric.no | Gösteremedin |
| fb.rubric.na | Bu yolda fırsat çıkmadı |
| fb.rubric.sbi.tip | Somut durumu, gözlenen davranışı ve etkisini adlandır; kişilik yorumundan kaçın. |
| fb.rubric.emp.tip | Önce duyguyu tanı, sonra kanıtı yeniden çerçevele. |
| fb.rubric.idp.tip | Görüşmeyi 30–60–90 günlük somut bir adımla kapat. |
| fb.path | Seçtiğin yol |
| fb.cta.retry | Farklı bir yol dene |
| fb.cta.tpl | Geri bildirim rehberini aç (Şablon 6) |
| fb.error | Görüşme yüklenemedi. Baştan başla; ilerlemen korunur. |

## 14. Erişilebilirlik metinleri (ekran okuyucu)

| Anahtar | Metin |
| :-- | :-- |
| a11y.correct | Doğru |
| a11y.wrong | Yanlış |
| a11y.warn | Uyarı |
| a11y.ok | Uygun |
| a11y.sec.live.result | Sonuç: {metin} |
| a11y.matrix.grid | Yetkinlik–egzersiz matrisi. Ok tuşlarıyla hücreler arasında gez, Boşluk ile puanlamayı aç ya da kapat. |
| a11y.toc.current | Şu an okuduğun bölüm |
