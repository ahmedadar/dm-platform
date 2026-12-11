# DM Atölye — Tasarım Sözleşmesi

**Görsel Dünya:** Teknik Kılavuz ve Değerlendirme Masası (*Assessment Desk & Field Manual*) — ciddi, net, kağıt-arduvaz disiplinli, İK ve Havacılık/HRO kalibrasyon masası hissi.

- **Kısıtlı Palet (WCAG AA ≥ 4.5:1):** Serin mineral beyaz zemin `#F7F8FA`, temiz beyaz yüzey `#FFFFFF`, arduvaz-taş ikincil yüzey `#EDF0F4`, derin mürekkep metin `#121A26`, ikincil metin `#4A5568`, sınır `#D5DCE4` (`#B6C2CF` güçlü), tek ana vurgu derin havacılık-lacivert `#163A5F` (hover `#0F2A46`, soft `#E6EEF6`).
- **Semantik & Kanıt Tonları:** Başarı / Güçlü Kanıt `#1D6B44`, Standart `#163A5F`, Uyarı / Uygulayıcı `#8C5200`, Tehlike `#9E2222`, Sınırlı Kanıt `#596574`.
- **Tipografi:** Başlık ve editoryal ses `Source Serif 4`; gövde ve arayüz `IBM Plex Sans`; kod, skor ve zaman damgası `IBM Plex Mono`. Sayısal tablolarda `tabular-nums`, gövde satır genişliği `65–75ch` (`--measure: 70ch`).
- **Ritim & Şekil:** `4px / 8px` boşluk ritmi (`--space-1..10`); kademeli köşe yarıçapı (`4px` rozet/etiket, `6px` girdi/uyarı, `10px` ana panel); yönlü ve hafif gölge (`rgba(18, 26, 38)`).
- **Yüzey & Bilişsel Yük:** Karar noktasında ≤ 4 görünür seçenek; `:focus-visible` (`2px solid #163A5F`), `::selection`, `caret-color` ve ince scrollbar paletten türetilir. İkonlar yalnızca tek-çizgi `lucide-react`.
- **Kesin Yasaklar:** Sıcak krem+terrakota (`#F4F1EA` / `#D97757`), mor/indigo gradyan, neon glow, glassmorphism, kicker/eyebrow etiketi, iç içe kart, aynı boy 3'lü ikon kartı ızgarası, yuvarlak kutuda tek-kenar şerit ve emoji ikon KESİNLİKLE YASAK.

*Ayrıntılı rehber:* `docs/design/VISUAL-SYSTEM.md` · *Token sözleşmesi:* `src/styles/tokens.css`
