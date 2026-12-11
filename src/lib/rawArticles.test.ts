import { describe, expect, it } from 'vitest';
import { getRawArticle, listRawArticleNames } from './rawArticles';

describe('rawArticles', () => {
  it('bilgi tabanı dosyalarını yükler', () => {
    expect(listRawArticleNames().length).toBeGreaterThanOrEqual(8);
    expect(getRawArticle('01-temel-kavramlar-ve-cerceve.md')).toContain('#');
    expect(getRawArticle('yok.md')).toBeUndefined();
  });
});
