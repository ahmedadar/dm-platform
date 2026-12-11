import { describe, expect, it } from 'vitest';
import { renderToStaticMarkup } from 'react-dom/server';
import { MarkdownView, extractToc, slugify } from './markdown';

describe('slugify', () => {
  it('Türkçe karakterleri indirger', () => {
    expect(slugify('Değerlendirme Merkezi')).toBe('degerlendirme-merkezi');
    expect(slugify('ÇOK ŞIK ÜRÜN İĞNE')).toBe('cok-sik-urun-igne');
  });
  it('noktalamayı tireye çevirir ve kenar tireleri atar', () => {
    expect(slugify('1.1 Temel Kavramlar!')).toBe('1-1-temel-kavramlar');
    expect(slugify('  ??  ')).toBe('bolum');
  });
});

const DOC = [
  '# Başlık',
  '',
  '## Giriş',
  'Metin',
  '```',
  '## Kod içi başlık değil',
  '```',
  '## **Özet** [bağlantı](https://x.y)',
  '### Alt Başlık',
  '## Giriş',
  '#### Derin',
].join('\n');

describe('extractToc', () => {
  it('yalnızca H2–H3 döndürür, kod bloklarını atlar, tekrarları numaralar', () => {
    const toc = extractToc(DOC);
    expect(toc.map((t) => [t.level, t.text, t.id])).toEqual([
      [2, 'Giriş', 'giris'],
      [2, 'Özet bağlantı', 'ozet-baglanti'],
      [3, 'Alt Başlık', 'alt-baslik'],
      [2, 'Giriş', 'giris-2'],
    ]);
  });

  it('MarkdownView başlık id leri içindekilerle aynıdır', () => {
    const html = renderToStaticMarkup(<MarkdownView source={DOC} />);
    for (const t of extractToc(DOC)) expect(html).toContain(`id="${t.id}"`);
  });
});

describe('MarkdownView', () => {
  it('kanıt etiketlerini rozete çevirir', () => {
    const html = renderToStaticMarkup(<MarkdownView source={'Not `[Güçlü Kanıt]` ve `[Uygulayıcı Deneyimi / Kurumsal Kaynak]`.'} />);
    expect(html).toContain('ui-badge--ev-guclu');
    expect(html).toContain('ui-badge--ev-uygulayici');
    expect(html).toContain('Uygulayıcı Deneyimi / Kurumsal Kaynak');
    expect(html).not.toContain('<code');
  });

  it('GitHub uyarı alıntılarını Callout yapar', () => {
    const html = renderToStaticMarkup(<MarkdownView source={'> [!WARNING]\n> Dikkat edin.'} />);
    expect(html).toContain('ui-callout--warning');
    expect(html).toContain('Dikkat edin.');
    expect(html).not.toContain('[!WARNING]');
  });

  it('sıradan alıntıyı blockquote bırakır', () => {
    const html = renderToStaticMarkup(<MarkdownView source={'> Düz alıntı'} />);
    expect(html).toContain('<blockquote>');
  });

  it('tabloları kaydırılabilir sarmalayıcıya alır', () => {
    const html = renderToStaticMarkup(<MarkdownView source={'| a | b |\n|---|---|\n| 1 | 2 |'} />);
    expect(html).toContain('md-table-wrap');
    expect(html).toContain('<table>');
  });
});
