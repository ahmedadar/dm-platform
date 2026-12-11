// @vitest-environment jsdom
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { MemoryRouter } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { competencies } from '../../../data/competencies';
import { barsCases } from '../../../data/sims';
import BarsPage from '../../sims/BarsPage';
import FeedbackPage from '../../sims/FeedbackPage';
import OrcePage from '../../sims/OrcePage';
import DecisionPage from '../DecisionPage';
import MatrixPage from '../MatrixPage';

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let host: HTMLDivElement;
let root: Root;

async function mount(ui: React.ReactElement, url = '/') {
  await act(async () => {
    root.render(<MemoryRouter initialEntries={[url]}>{ui}</MemoryRouter>);
  });
}
const q = <T extends Element = HTMLElement>(sel: string) => host.querySelector<T>(sel);
const qa = <T extends Element = HTMLElement>(sel: string) => [...host.querySelectorAll<T>(sel)];
const byText = (sel: string, text: string) => qa(sel).find((el) => el.textContent?.includes(text));
async function click(el: Element | null | undefined) {
  expect(el, 'tıklanacak öğe bulunamadı').toBeTruthy();
  await act(async () => {
    (el as HTMLElement).click();
  });
}
async function key(k: string, init: KeyboardEventInit = {}) {
  await act(async () => {
    document.dispatchEvent(new KeyboardEvent('keydown', { key: k, bubbles: true, ...init }));
  });
}

beforeEach(() => {
  window.localStorage.clear();
  host = document.createElement('div');
  document.body.appendChild(host);
  root = createRoot(host);
});
afterEach(async () => {
  await act(async () => root.unmount());
  host.remove();
});

describe('Matris sayfası', () => {
  it('boş durum, hazır set, 7 sınırı, ızgara ve dışa aktarma kilidi', async () => {
    await mount(<MatrixPage />);
    expect(host.textContent).toContain('Matris için yetkinlik seç');
    expect(byText('button', 'Markdown indir')?.getAttribute('aria-disabled')).toBe('true');

    await click(byText('button', 'Hazır set: Genel yönetici (6)'));
    expect(qa('.mx-selchip')).toHaveLength(6);
    expect(q('[role="grid"]')).toBeTruthy();
    expect(host.textContent).toContain('Uygun aralık.');
    expect(byText('button', 'Markdown indir')?.getAttribute('aria-disabled')).toBe('false');
    // E-Tray yükü uyarısı
    expect(host.textContent).toContain('Fazla yük — önerilen ≤4 yetkinlik');
    expect(host.textContent).toMatch(/Uyarılar \(\d+\)/);

    // 7. seçim sonra 8. engellenir
    const boxes = () => qa<HTMLInputElement>('.mx-picklist input[type="checkbox"]');
    await click(boxes().find((b) => !b.checked));
    expect(qa('.mx-selchip')).toHaveLength(7);
    const blocked = boxes().find((b) => !b.checked)!;
    expect(blocked.getAttribute('aria-disabled')).toBe('true');
    expect(blocked.disabled).toBe(false);
    await click(blocked);
    expect(qa('.mx-selchip')).toHaveLength(7);
    expect(q('[role="status"].mx-max-live')?.textContent).toContain('En fazla 7 yetkinlik seçebilirsin. Önce birini kaldır.');

    // birincil hücre aç/kapa
    const cell = q<HTMLButtonElement>('.mx-cellbtn[aria-pressed="true"]')!;
    expect(cell.getAttribute('aria-label')).toContain('birincil, puanlanıyor');
    await click(cell);
    expect(q<HTMLButtonElement>('.mx-cellbtn[aria-pressed="false"]')?.getAttribute('aria-label')).toContain('puanlanmıyor');

    // temizle + geri al
    await click(byText('button', 'Matrisi temizle'));
    expect(qa('.mx-selchip')).toHaveLength(0);
    await click(byText('button', 'Geri al'));
    expect(qa('.mx-selchip')).toHaveLength(7);
  });

  it('?y= ile ön seçim (en çok 7) ve kalıcılık', async () => {
    const ids = competencies.slice(0, 9).map((c) => c.id).join(',');
    await mount(<MatrixPage />, `/araclar/matris?y=${ids}`);
    expect(qa('.mx-selchip')).toHaveLength(7);
    const saved = JSON.parse(window.localStorage.getItem('dm:matrix')!);
    expect(saved.competencyIds).toHaveLength(7);
    expect(saved.exerciseIds).toEqual(['etray', 'grup', 'rol', 'vaka']);
  });
});

describe('DM Gerekli mi? sayfası', () => {
  it('giriş → 6 adım → sonuç; seçimde otomatik ilerleme yok', async () => {
    await mount(<DecisionPage />);
    await click(byText('button', 'Başla'));
    expect(host.textContent).toContain('Soru 1/6');
    expect(byText('button', 'İleri')?.getAttribute('aria-disabled')).toBe('true');

    await key('1');
    expect(host.textContent).toContain('Soru 1/6'); // otomatik ilerlemedi
    expect(byText('button', 'İleri')?.getAttribute('aria-disabled')).toBe('false');
    await click(byText('button', 'İleri'));
    expect(host.textContent).toContain('Soru 2/6');
    await key('ArrowLeft', { altKey: true });
    expect(host.textContent).toContain('Soru 1/6');
    await click(byText('button', 'İleri'));

    const picks = [0, 1, 0, 0, 1]; // 2..6. soru
    for (let i = 0; i < picks.length; i++) {
      await key(String(picks[i] + 1));
      const last = i === picks.length - 1;
      await click(byText('button', last ? 'Sonucu gör' : 'İleri'));
    }
    expect(host.textContent).toContain('Önerilen:');
    expect(host.textContent).toContain('Neden bu öneri?');
    expect(host.textContent).toContain('Ne zaman kullanılmamalı?');
    expect(host.textContent).toContain('Tüm durumlar (6)');
    expect(qa('.dec-why li').length).toBeLessThanOrEqual(3);
    expect(qa('a.ui-btn--primary')).toHaveLength(1);

    // yenileme: sonuç kalıcı
    const saved = JSON.parse(window.localStorage.getItem('dm:decision')!);
    expect(saved.completedAt).toBeTruthy();
    await act(async () => root.unmount());
    root = createRoot(host);
    await mount(<DecisionPage />);
    expect(host.textContent).toContain('Önerilen:');

    await click(byText('button', 'Baştan başla'));
    expect(host.textContent).toContain('Soru 1/6');
    expect(host.textContent).toContain('Geri al');
  });
});

describe('ORCE Stüdyosu sayfası', () => {
  it('oturum başlar, adım 1 anında kilitlenir, gözlemde adım 2 açılır, 10 notta özet gelir', async () => {
    await mount(<OrcePage />);
    await click(byText('button', 'Oturumu başlat (10 not)'));
    expect(host.textContent).toContain('Not 1/10');

    const session = () => JSON.parse(window.localStorage.getItem('dm:orce')!).session;
    expect(session().order).toHaveLength(10);

    for (let i = 0; i < 10; i++) {
      expect(host.textContent).toContain(`Not ${i + 1}/10`);
      await key('g'); // her zaman "gözlem" de
      expect(qa('.orce-fb').length).toBeGreaterThan(0);
      const answered = session().answers[session().order[i]];
      expect(answered.kind).toBe('gozlem');
      // kilitli: ikinci seçim değiştirmez
      await key('y');
      expect(session().answers[session().order[i]].kind).toBe('gozlem');
      if (q('.orce-options')) {
        expect(qa('.orce-options .orce-choice')).toHaveLength(4);
        await key('1');
        expect(session().answers[session().order[i]].comp).toBeTruthy();
      } else {
        expect(host.textContent).toContain('Yorumlar yetkinliğe atanmaz. Ham davranışa çevir.');
      }
      await click(byText('button', i === 9 ? 'Özeti gör' : 'Sonraki not'));
    }
    expect(host.textContent).toMatch(/10 nottan \d+'ini doğru sınıfladın\./);
    expect(host.textContent).toContain('Gözlem/yorum ayrımı:');
    expect(host.textContent).toContain('Yetkinlik ataması:');
    expect(host.textContent).toContain('En çok karıştırdığın');
    expect(JSON.parse(window.localStorage.getItem('dm:progress:sims')!).orce.attempts).toBe(1);
  });
});

describe('BARS Arenası sayfası', () => {
  it('uzman puanı karşılaştırmadan önce DOM’da yok; sonra açılır; 6 vaka sonunda profil', async () => {
    await mount(<BarsPage />, '/pratik/bars?yetkinlik=analitik-dusunme');
    await click(byText('button', 'Başla (6 vaka)'));
    const order = JSON.parse(window.localStorage.getItem('dm:bars')!).session.order as string[];
    expect(barsCases.find((c) => c.id === order[0])!.competencyId).toBe('analitik-dusunme');

    for (let i = 0; i < 6; i++) {
      const c = barsCases.find((x) => x.id === order[i])!;
      expect(host.textContent).toContain(`Vaka ${i + 1}/6`);
      expect(q('.bars-result')).toBeNull(); // uzman puanı/gerekçesi/tuzak DOM'da yok
      expect(host.textContent).not.toContain('Uzman gerekçesi');
      if (c.trapBias) expect(host.textContent).not.toContain(c.trapBias.slice(0, 30));
      expect(byText('button', 'Uzmanla karşılaştır')?.getAttribute('aria-disabled')).toBe('true');
      expect(qa('input[type="radio"]')).toHaveLength(5);

      await key('3');
      await click(byText('button', 'Uzmanla karşılaştır'));
      expect(host.textContent).toContain('Uzman puanı');
      expect(host.textContent).toContain('Senin puanın');
      expect(host.textContent).toContain('Uzman gerekçesi');
      expect(host.textContent).toContain(c.rationale.slice(0, 30));
      if (c.trapBias) expect(host.textContent).toContain('Bu vakadaki tuzak:');
      expect(qa<HTMLInputElement>('input[type="radio"]').every((r) => r.disabled)).toBe(true);
      await click(byText('button', i === 5 ? 'Profilimi gör' : 'Sonraki vaka'));
    }
    expect(host.textContent).toContain('Yanlılık profilin');
    expect(qa('.bars-table tbody tr')).toHaveLength(6);
    expect(host.textContent).toContain('6 vaka kesin hüküm değil, bir işarettir.');
    expect(host.textContent).toMatch(/Birebir aynı puan: \d\/6/);
    expect(JSON.parse(window.localStorage.getItem('dm:progress:sims')!).bars.attempts).toBe(1);
  });

  it('çıpaları gizle tercihi dm:pref içinde saklanır', async () => {
    await mount(<BarsPage />);
    await click(byText('button', 'Başla (6 vaka)'));
    expect(qa('.ui-choice__desc').length).toBe(5);
    await key('c');
    expect(JSON.parse(window.localStorage.getItem('dm:pref')!).anchors).toBe(false);
    expect(qa('.ui-choice__desc').length).toBe(0);
  });
});

function stubReducedMotion(reduce: boolean) {
  (window as unknown as { matchMedia: unknown }).matchMedia = (query: string) => ({
    matches: reduce && query.includes('prefers-reduced-motion'),
    media: query,
    addEventListener: () => undefined,
    removeEventListener: () => undefined,
  });
}

describe('Geri Bildirim sayfası', () => {
  afterEach(() => {
    delete (window as unknown as { matchMedia?: unknown }).matchMedia;
  });

  it('~600 ms "Katılımcı yazıyor…" gecikmesi; reduced-motion açıkken anında', async () => {
    await mount(<FeedbackPage />);
    await click(byText('button', 'Görüşmeyi başlat'));
    await key('1');
    await click(byText('button', 'Söyle'));
    expect(host.textContent).toContain('Katılımcı yazıyor…');
    expect(q('.fb-composer')).toBeNull();
    await act(async () => {
      await new Promise((r) => setTimeout(r, 700));
    });
    expect(host.textContent).not.toContain('Katılımcı yazıyor…');
    expect(q('.fb-composer')).toBeTruthy();

    await act(async () => root.unmount());
    window.localStorage.clear();
    root = createRoot(host);
    stubReducedMotion(true);
    await mount(<FeedbackPage />);
    await click(byText('button', 'Görüşmeyi başlat'));
    await key('1');
    await click(byText('button', 'Söyle'));
    expect(host.textContent).not.toContain('Katılımcı yazıyor…');
    expect(q('.fb-composer')).toBeTruthy();
  });

  it('görüşme: seçim → söyle → açıklık güncellenir → geri al → bitiş', async () => {
    stubReducedMotion(true);
    await mount(<FeedbackPage />);
    await click(byText('button', 'Görüşmeyi başlat'));
    expect(q('[role="log"]')).toBeTruthy();
    expect(host.textContent).toContain('Katılımcı');
    expect(q('[role="meter"]')?.getAttribute('aria-valuenow')).toBe('50');
    expect(byText('button', 'Söyle')?.getAttribute('aria-disabled')).toBe('true');
    expect(byText('button', 'Son seçimi geri al')?.getAttribute('aria-disabled')).toBe('true');

    await key('1'); // fb-01: delta +2
    await click(byText('button', 'Söyle'));
    expect(q('[role="meter"]')?.getAttribute('aria-valuenow')).toBe('70');
    expect(q('[role="meter"]')?.getAttribute('aria-valuetext')).toBe('Açıklık: Açık');
    expect(host.textContent).toContain('Açıklık +2');
    expect(byText('button', 'Koç notu')?.getAttribute('aria-expanded')).toBe('false');
    await click(byText('button', 'Koç notu'));
    expect(byText('button', 'Koç notu')?.getAttribute('aria-expanded')).toBe('true');

    await click(byText('button', 'Son seçimi geri al'));
    expect(q('[role="meter"]')?.getAttribute('aria-valuenow')).toBe('50');

    // sonuna kadar en iyi yol
    for (let guard = 0; guard < 12 && !host.textContent?.includes('Görüşme bitti.'); guard++) {
      await key('1');
      await click(byText('button', 'Söyle'));
    }
    expect(host.textContent).toContain('Görüşme bitti.');
    expect(host.textContent).toContain('Son açıklık:');
    expect(host.textContent).toContain('Seçtiğin yol');
    expect(host.textContent).not.toContain('Görüşmeni üç ölçüte göre değerlendir'); // criteria yok → rubrik gizli
    expect(host.textContent).toContain('Farklı bir yol dene');
    expect(JSON.parse(window.localStorage.getItem('dm:progress:sims')!).feedback.attempts).toBe(1);
  });
});
