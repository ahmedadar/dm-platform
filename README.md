# DM Atölye — Değerlendirme Merkezi Platformu

İnsan Kaynakları Değerlendirme ve Gelişim Merkezi (AC/DC) uygulamaları için araştırma, öğrenme, şablon ve etkileşimli pratik platformu.

## Canlı sürüm

- **Web adresi:** https://ahmedadar.github.io/dm-platform/

## Yerel çalıştırma

```bash
npm install
npm run dev
```

Doğrulama ve derleme komutları:

```bash
npm run typecheck
npm test
npm run build
```

## Önemli notlar

- **Yerel veri saklama:** Test sonuçları, hazırlık notları, vaka taslakları ve ilerleme durumu yalnızca tarayıcının `localStorage` alanında tutulur; sunucuya veri gönderilmez.
- **Bilgi tabanı:** Kütüphane makaleleri `content/bilgi-tabani/` klasöründen derleme sırasında uygulamaya gömülür.
- **Yasal uyarı:** Platformdaki KVKK ve hukuki çerçeve içerikleri genel bilgilendirme amaçlıdır; hukuki danışmanlık yerine geçmez.
