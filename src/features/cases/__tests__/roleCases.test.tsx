import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import CasesPage from '../CasesPage';
import CasePage from '../CasePage';
import RoleCasePage from '../RoleCasePage';
import { cases, roleCases } from '../../../data';

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

function Loc() {
  const l = useLocation();
  return <div id="loc">{l.pathname + l.search}</div>;
}

async function mount(path: string) {
  const el = document.createElement('div');
  document.body.appendChild(el);
  const root = createRoot(el);
  await act(async () => {
    root.render(
      <MemoryRouter initialEntries={[path]}>
        <Loc />
        <Routes>
          <Route path="vakalar" element={<CasesPage />} />
          <Route path="vakalar/rol/:id" element={<RoleCasePage />} />
          <Route path="vakalar/:id" element={<CasePage />} />
          <Route path="yetkinlikler/:id" element={<div>Yetkinlik Detay</div>} />
        </Routes>
      </MemoryRouter>,
    );
  });
  return { el, root };
}

const click = async (e: Element | null) => {
  expect(e).toBeTruthy();
  await act(async () => {
    (e as HTMLElement).click();
  });
};

const findBtn = (el: HTMLElement, prefix: string) =>
  [...el.querySelectorAll('button, a')].find((b) => b.textContent?.trim().startsWith(prefix)) ?? null;

const origMatchMedia = window.matchMedia;

beforeEach(() => {
  localStorage.clear();
  document.body.innerHTML = '';
});

afterEach(() => {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    configurable: true,
    value: origMatchMedia,
  });
});

describe('/vakalar listesi — rol vakaları ve denetim vakaları', () => {
  it('4 rol vakası ve 3 hatalı DM denetim vakasını gösterir, rol filtresini uygular', async () => {
    const { el } = await mount('/vakalar');

    // Mevcut smoke testi uyumu: yalnızca 3 denetim vakası <li><a> olarak yer alır
    expect(el.querySelectorAll('li a').length).toBe(cases.length);
    expect(el.textContent).toContain('Rol Vakaları — Aday Çözümü ve Model Cevaplar (4)');
    expect(el.textContent).toContain('Hatalı DM Uygulamaları — Denetim Vakaları (3)');

    const roleItems = el.querySelectorAll('[role="list"] [role="listitem"]');
    expect(roleItems.length).toBe(4);
    for (const rc of roleCases) {
      expect(el.textContent).toContain(rc.title);
      expect(el.querySelector(`a[href="/vakalar/rol/${rc.id}"]`)).toBeTruthy();
    }

    // Başlangıç durumları
    expect(el.textContent).toContain('Başlamadın');

    // Rol filtresi: Havayolu İstasyon Şefi (2)
    const stationBtn = findBtn(el, 'Havayolu İstasyon Şefi (2)');
    await click(stationBtn);
    expect(stationBtn?.getAttribute('aria-pressed')).toBe('true');
    const stationItems = el.querySelectorAll('[role="list"] [role="listitem"]');
    expect(stationItems.length).toBe(2);
    expect(el.textContent).toContain(roleCases[0].title);
    expect(el.textContent).not.toContain(roleCases[2].title);

    // Rol filtresi: İş Analisti (2)
    const baBtn = findBtn(el, 'İş Analisti (2)');
    await click(baBtn);
    expect(baBtn?.getAttribute('aria-pressed')).toBe('true');
    const baItems = el.querySelectorAll('[role="list"] [role="listitem"]');
    expect(baItems.length).toBe(2);
    expect(el.textContent).toContain(roleCases[2].title);
    expect(el.textContent).not.toContain(roleCases[0].title);

    // Tümü (4)
    await click(findBtn(el, 'Tümü (4)'));
    expect(el.querySelectorAll('[role="list"] [role="listitem"]').length).toBe(4);
  });

  it('rol vakası taslak ve model cevap durumlarını gösterir', async () => {
    localStorage.setItem(
      'dm:rcase:' + roleCases[0].id,
      JSON.stringify({ notes: 'Taslak çözüm satırı', revealed: false, checkedRubric: [], updatedAt: new Date().toISOString() }),
    );
    localStorage.setItem(
      'dm:rcase:' + roleCases[1].id,
      JSON.stringify({ notes: 'Tamamlanan çözüm', revealed: true, checkedRubric: [0, 2, 4], updatedAt: new Date().toISOString() }),
    );

    const { el } = await mount('/vakalar');
    expect(el.textContent).toContain('Çözüm taslağın var');
    expect(el.textContent).toContain('Model cevap açıldı · 3/5 ölçüt');
  });
});

describe('/vakalar/rol/:id detay sayfası', () => {
  it('bilinmeyen ID için EmptyState ve Vakalara dön bağlantısı gösterir', async () => {
    const { el } = await mount('/vakalar/rol/bilinmeyen-vaka');
    expect(el.textContent).toContain('Rol vakası bulunamadı.');
    const back = findBtn(el, 'Vakalara dön');
    expect(back?.getAttribute('href')).toBe('/vakalar');
  });

  it('revealed öncesinde modelAnswer içeriğini DOM’da render etmez, boş onay ve Ctrl+Enter akışını çalıştırır', async () => {
    const rc = roleCases[0];
    const { el } = await mount('/vakalar/rol/' + rc.id);

    // Bağlam, veri tablosu, kısıtlar, görevler ve yetkinlik bağlantıları
    expect(el.textContent).toContain(rc.title);
    expect(el.textContent).toContain(`${rc.roleLabel} · ${rc.duration}`);
    expect(el.textContent).toContain(rc.context);
    expect(el.querySelector('table caption')?.textContent).toBe(rc.dataTable.caption);
    const wrap = el.querySelector('.rc-table-wrap');
    expect(wrap?.getAttribute('tabindex')).toBe('0');
    expect(el.querySelector(`a[href="/yetkinlikler/${rc.competencyIds[0]}"]`)).toBeTruthy();

    // KRİTİK: revealed === false iken modelAnswer hiçbir parçasıyla DOM'da olmamalı
    expect(el.textContent).not.toContain(rc.modelAnswer.executiveSummary);
    expect(el.textContent).not.toContain(rc.modelAnswer.rootCauses[0]);
    expect(el.textContent).not.toContain(rc.modelAnswer.qaResponses[0].question);
    expect(el.textContent).not.toContain(rc.modelAnswer.weakTraps[0]);
    expect(el.textContent).not.toContain(rc.modelAnswer.rubric[0]);
    expect(el.textContent).not.toContain('Örnek model cevap');

    // Boş metinle açma talebi -> satır içi onay
    await click(findBtn(el, 'Örnek model cevabı göster'));
    expect(el.textContent).toContain('Henüz çözüm yazmadın.');
    expect(el.textContent).toContain('Önce kendin denemen öğrenmeyi artırır.');
    expect(el.textContent).not.toContain(rc.modelAnswer.executiveSummary);

    // Yazmaya dön -> textarea'ya odaklanır
    await click(findBtn(el, 'Yazmaya dön'));
    await act(async () => {
      await new Promise((r) => setTimeout(r, 20));
    });
    const ta = el.querySelector('textarea')!;
    expect(document.activeElement).toBe(ta);

    // Metin yaz -> 500ms debounce kaydı ve satır sayacı
    await act(async () => {
      const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!;
      setter.call(ta, 'Kök neden: OJT eksikliği\nKarar: Buddy sistemi');
      ta.dispatchEvent(new Event('input', { bubbles: true }));
    });
    expect(el.textContent).toContain('2 satır');
    expect(el.textContent).toContain('Kaydediliyor…');

    await act(async () => {
      await new Promise((r) => setTimeout(r, 600));
    });
    expect(el.textContent).toContain('Kaydedildi');
    const savedBeforeReveal = JSON.parse(localStorage.getItem('dm:rcase:' + rc.id)!);
    expect(savedBeforeReveal.notes).toBe('Kök neden: OJT eksikliği\nKarar: Buddy sistemi');
    expect(savedBeforeReveal.revealed).toBe(false);

    // Ctrl+Enter ile model cevabı aç
    await act(async () => {
      ta.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', ctrlKey: true, bubbles: true }));
    });

    expect(el.textContent).toContain('Senin çözümün');
    expect(el.textContent).toContain('Örnek model cevap');
    expect(el.textContent).toContain(rc.modelAnswer.executiveSummary);
    expect(el.textContent).toContain(rc.modelAnswer.rootCauses[0]);
    expect(el.textContent).toContain(rc.modelAnswer.prioritizedDecisions[0].decision);
    expect(el.textContent).toContain(rc.modelAnswer.roadmap[0].phase);

    // Q&A ve Weak Traps Callout
    expect(el.textContent).toContain('Zorlayıcı panel soru-cevapları');
    expect(el.textContent).toContain(rc.modelAnswer.qaResponses[0].question);
    expect(el.textContent).toContain('Güçlü Model Yanıt');
    expect(el.textContent).toContain('Zayıf Aday Tuzağı');
    expect(el.textContent).toContain(rc.modelAnswer.weakTraps[0]);

    // BARS rubriği ve checkbox kalıcılığı
    expect(el.textContent).toContain('0/5 ölçütü karşıladın');
    const checkboxes = el.querySelectorAll<HTMLInputElement>('input[type="checkbox"]');
    expect(checkboxes.length).toBe(5);
    await click(checkboxes[1]);
    await click(checkboxes[3]);
    expect(el.textContent).toContain('2/5 ölçütü karşıladın');

    const savedAfterReveal = JSON.parse(localStorage.getItem('dm:rcase:' + rc.id)!);
    expect(savedAfterReveal.revealed).toBe(true);
    expect(savedAfterReveal.checkedRubric).toEqual([1, 3]);

    // Sıradaki rol vakası bağlantısı
    const nextLink = findBtn(el, 'Sıradaki rol vakası');
    expect(nextLink?.getAttribute('href')).toBe('/vakalar/rol/' + roleCases[1].id);

    // Notlarımı sil akışı (revealed ve checkedRubric korunur)
    await click(findBtn(el, 'Notlarımı sil'));
    const confirmDel = [...el.querySelectorAll('.case-confirm button')].find((b) => b.textContent === 'Notlarımı sil') ?? null;
    await click(confirmDel);
    const afterDelete = JSON.parse(localStorage.getItem('dm:rcase:' + rc.id)!);
    expect(afterDelete.notes).toBe('');
    expect(afterDelete.revealed).toBe(true);
    expect(afterDelete.checkedRubric).toEqual([1, 3]);
  });

  it('boş metinde "Yine de göster" ile modeli açar ve dar ekranda Tabs gösterir', async () => {
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      configurable: true,
      value: (query: string) => ({
        matches: query === '(max-width: 767px)',
        media: query,
        onchange: null,
        addListener: () => {},
        removeListener: () => {},
        addEventListener: () => {},
        removeEventListener: () => {},
        dispatchEvent: () => false,
      }),
    });

    const rc = roleCases[2];
    const { el } = await mount('/vakalar/rol/' + rc.id);
    await click(findBtn(el, 'Örnek model cevabı göster'));
    await click(findBtn(el, 'Yine de göster'));

    const tabs = el.querySelectorAll('[role="tab"]');
    expect(tabs.length).toBe(2);
    expect(tabs[0].textContent).toBe('Senin çözümün');
    expect(tabs[1].textContent).toBe('Örnek model cevap');
    expect(tabs[1].getAttribute('aria-selected')).toBe('true');

    await click(tabs[0]);
    expect(tabs[0].getAttribute('aria-selected')).toBe('true');
    expect(el.textContent).toContain('Henüz çözüm yazmadın.');
  });

  it('yeniden açıldığında kalıcı revealed ve checkedRubric durumunu yükler', async () => {
    const rc = roleCases[3];
    localStorage.setItem(
      'dm:rcase:' + rc.id,
      JSON.stringify({
        notes: 'AS-IS -> TO-BE akışı\nGherkin UAT senaryosu',
        revealed: true,
        checkedRubric: [0, 3, 4],
        updatedAt: new Date().toISOString(),
      }),
    );

    const { el } = await mount('/vakalar/rol/' + rc.id);
    expect(el.textContent).toContain(rc.modelAnswer.executiveSummary);
    expect(el.textContent).toContain('3/5 ölçütü karşıladın');
    const checkboxes = el.querySelectorAll<HTMLInputElement>('input[type="checkbox"]');
    expect(checkboxes[0].checked).toBe(true);
    expect(checkboxes[1].checked).toBe(false);
    expect(checkboxes[3].checked).toBe(true);
    expect(checkboxes[4].checked).toBe(true);
    expect(el.textContent).toContain('AS-IS -> TO-BE akışı');
  });
});
