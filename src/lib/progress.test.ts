import { beforeEach, describe, expect, it, vi } from 'vitest';
import {
  getLastVisit,
  getQuizScores,
  getReadArticles,
  getSimScores,
  markArticleRead,
  resetProgress,
  saveLastVisit,
  saveQuizScore,
  saveSimScore,
} from './progress';

describe('progress', () => {
  beforeEach(() => {
    window.localStorage.clear();
  });

  it('okunan makaleleri tekrarsız saklar', () => {
    markArticleRead('temel-kavramlar');
    markArticleRead('temel-kavramlar');
    markArticleRead('yetkinlikler');
    expect(getReadArticles()).toEqual(['temel-kavramlar', 'yetkinlikler']);
  });

  it("anahtarları 'dm:' önekiyle yazar", () => {
    markArticleRead('a');
    expect(window.localStorage.getItem('dm:progress:read')).toBe('["a"]');
  });

  it('test skorunu ve en iyi skoru tutar', () => {
    saveQuizScore('baslangic', 4, 5);
    saveQuizScore('baslangic', 2, 5);
    const s = getQuizScores().baslangic;
    expect(s.score).toBe(2);
    expect(s.best).toBe(4);
    expect(s.total).toBe(5);
  });

  it('simülasyon skorunu, denemeyi ve en iyiyi tutar', () => {
    saveSimScore('orce', 60);
    saveSimScore('orce', 80);
    saveSimScore('orce', 70);
    const s = getSimScores().orce;
    expect(s).toMatchObject({ score: 70, best: 80, attempts: 3 });
  });

  it('abonelere bildirir ve resetProgress her şeyi siler', () => {
    const spy = vi.fn();
    window.addEventListener('dm:storage-change', spy);
    markArticleRead('x');
    saveQuizScore('orta', 3, 5);
    saveSimScore('bars', 50);
    saveLastVisit('/ogren', 'Öğren');
    expect(getLastVisit()?.path).toBe('/ogren');
    expect(spy).toHaveBeenCalled();
    resetProgress();
    expect(getReadArticles()).toEqual([]);
    expect(getQuizScores()).toEqual({});
    expect(getSimScores()).toEqual({});
    expect(getLastVisit()).toBeNull();
    window.removeEventListener('dm:storage-change', spy);
  });

  it('bozuk JSON olsa bile varsayılana döner', () => {
    window.localStorage.setItem('dm:progress:read', '{bozuk');
    expect(getReadArticles()).toEqual([]);
  });
});
