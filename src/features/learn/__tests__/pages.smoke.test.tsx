import { describe, expect, it, beforeEach } from 'vitest';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import HomePage from '../../home/HomePage';
import LearnPage from '../LearnPage';
import LevelPage from '../LevelPage';
import CasesPage from '../../cases/CasesPage';
import CasePage from '../../cases/CasePage';
import { levels, cases } from '../../../data';

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

function Loc() { const l = useLocation(); return <div id="loc">{l.pathname + l.search}</div>; }

async function mount(path: string) {
  const el = document.createElement('div');
  document.body.appendChild(el);
  const root = createRoot(el);
  await act(async () => {
    root.render(
      <MemoryRouter initialEntries={[path]}>
        <Loc />
        <Routes>
          <Route index element={<HomePage />} />
          <Route path="ogren" element={<LearnPage />} />
          <Route path="ogren/:levelId" element={<LevelPage />} />
          <Route path="vakalar" element={<CasesPage />} />
          <Route path="vakalar/:id" element={<CasePage />} />
        </Routes>
      </MemoryRouter>,
    );
  });
  return { el, root };
}
const click = async (e: Element | null) => { await act(async () => { (e as HTMLElement).click(); }); };
const btn = (el: HTMLElement, text: string) => [...el.querySelectorAll('button, a')].find((b) => b.textContent?.trim().startsWith(text)) ?? null;

beforeEach(() => { localStorage.clear(); document.body.innerHTML = ''; });

describe('smoke', () => {
  it('ana sayfa ilk kez', async () => {
    const { el } = await mount('/');
    expect(el.textContent).toContain("Seviye 1'e başla");
    expect(el.textContent).toContain('Kütüphaneye göz at');
    expect(el.querySelectorAll('.ui-btn--primary').length).toBe(1);
  });

  it('ana sayfa devam + sıfırla', async () => {
    localStorage.setItem('dm:quiz:orta', JSON.stringify({ best: 0, attempts: 0, lastWrongIds: [], updatedAt: new Date(Date.now() - 3 * 3600e3).toISOString(),
      session: { mode: 'full', qids: levels[1].quiz.map(q => q.id), answers: {}, checked: [levels[1].quiz[0].id, levels[1].quiz[1].id, levels[1].quiz[2].id] } }));
    const { el } = await mount('/');
    expect(el.textContent).toContain('Seviye 2 testi · 4. sorudan');
    expect(el.textContent).toContain('bıraktın');
    expect(el.textContent).toContain('Sıradaki öneri');
    expect(el.querySelectorAll('.ui-btn--primary').length).toBe(1);
    await click(btn(el, 'İlerlememi sıfırla'));
    expect(document.activeElement?.textContent).toContain('Vazgeç');
    await click(btn(el, 'Her şeyi sil'));
    expect(localStorage.length).toBe(0);
    expect(el.textContent).toContain("Seviye 1'e başla");
  });

  it('öğren sayfası', async () => {
    const { el } = await mount('/ogren');
    expect(el.textContent).toContain('Önerilen');
    expect(el.textContent).toContain('Önce Seviye 1 önerilir. Yine de devam edebilirsin.');
    expect(el.querySelectorAll('.ui-btn--primary').length).toBe(1);
  });

  it('seviye sayfası + test akışı', async () => {
    const { el } = await mount('/ogren/baslangic');
    expect(el.textContent).toContain('İlk modülü oku:');
    await click(btn(el, 'Testi şimdi çöz'));
    expect(el.querySelector('#loc')?.textContent).toBe('/ogren/baslangic?test=1');
    const check = btn(el, 'Kontrol et')!;
    expect(check.getAttribute('aria-disabled')).toBe('true');
    expect(el.textContent).toContain('Bir seçenek seç.');
    // klavye: 2 seçer
    await act(async () => { document.dispatchEvent(new KeyboardEvent('keydown', { key: '2', bubbles: true })); });
    const radios = el.querySelectorAll<HTMLInputElement>('input[type=radio]');
    expect(radios.length).toBe(4);
    expect(radios[1].checked).toBe(true);
    await act(async () => { document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true })); });
    expect(el.querySelector('#loc')?.textContent).toBe('/ogren/baslangic?test=1');
    await act(async () => { document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); });
    expect(el.textContent).toMatch(/Doğru|Yanlış/);
    expect(document.activeElement?.className).toContain('quiz-feedback__title');
    const saved = JSON.parse(localStorage.getItem('dm:quiz:baslangic')!);
    expect(saved.session.checked.length).toBe(1);
    // kalan 4 soruyu doğru çöz
    for (let i = 1; i < 5; i++) {
      await act(async () => { document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); }); // sonraki
      const correct = levels[0].quiz[i].correctIndex;
      await act(async () => { document.dispatchEvent(new KeyboardEvent('keydown', { key: String(correct + 1), bubbles: true })); });
      await act(async () => { document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true })); });
    }
    expect(el.textContent).toContain('Sonucu gör');
    await click(btn(el, 'Sonucu gör'));
    expect(el.textContent).toContain('sorudan');
    expect(el.textContent).toContain('doğru yanıtladın.');
    const scores = JSON.parse(localStorage.getItem('dm:progress:quiz')!);
    expect(scores.baslangic.best).toBeGreaterThanOrEqual(4);
    expect(el.querySelectorAll('.ui-btn--primary').length).toBe(1);
  });

  it('bilinmeyen seviye', async () => {
    const { el } = await mount('/ogren/yok');
    expect(el.textContent).toContain('Bu seviye bulunamadı.');
  });

  it('vakalar liste + detay akışı', async () => {
    const { el: list } = await mount('/vakalar');
    expect(list.querySelectorAll('li a').length).toBe(3);
    expect(list.textContent).toContain('Başlamadın');
    document.body.innerHTML = '';
    const c = cases[0];
    const { el } = await mount('/vakalar/' + c.id);
    expect(el.textContent).not.toContain(c.errors[0].title);
    expect(el.textContent).not.toContain('Düzeltmeler');
    await click(btn(el, 'Uzman teşhisini göster'));
    expect(el.textContent).toContain('Henüz tespit yazmadın.');
    await click(btn(el, 'Yazmaya dön'));
    const ta = el.querySelector('textarea')!;
    await act(async () => {
      const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!;
      setter.call(ta, 'a\nb\nc');
      ta.dispatchEvent(new Event('input', { bubbles: true }));
    });
    expect(el.textContent).toContain('3 tespit');
    expect(el.textContent).toContain('Kaydediliyor…');
    await act(async () => { await new Promise((r) => setTimeout(r, 600)); });
    expect(el.textContent).toContain('Kaydedildi');
    expect(JSON.parse(localStorage.getItem('dm:case:' + c.id)!).notes).toBe('a\nb\nc');
    await act(async () => { ta.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', ctrlKey: true, bubbles: true })); });
    expect(el.textContent).toContain(c.errors[0].title);
    expect(el.textContent).toContain('0/' + c.errors.length + ' hatayı buldun');
    const cb = el.querySelector<HTMLInputElement>('input[type=checkbox]')!;
    await click(cb);
    expect(el.textContent).toContain('1/' + c.errors.length + ' hatayı buldun');
    expect(JSON.parse(localStorage.getItem('dm:case:' + c.id)!).found).toEqual([0]);
    expect(el.textContent).toContain('Düzeltmeler');
    expect(btn(el, 'Sıradaki vaka')).toBeTruthy();
    await click(btn(el, 'Notlarımı sil'));
    await click(btn(el, 'Notlarımı sil') && [...el.querySelectorAll('.case-confirm button')].find(b => b.textContent === 'Notlarımı sil')!);
    const rec = JSON.parse(localStorage.getItem('dm:case:' + c.id)!);
    expect(rec.notes).toBe('');
    expect(rec.revealed).toBe(true);
  });
});
