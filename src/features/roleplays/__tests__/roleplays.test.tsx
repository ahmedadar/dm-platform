// @vitest-environment jsdom
import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { getCompetency, rolePlayScenarios, rolePlayVersions } from '../../../data';
import RolePlayDetailPage from '../RolePlayDetailPage';
import RolePlaysPage from '../RolePlaysPage';

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

let host: HTMLDivElement;
let root: Root;

async function mountRoute(initialUrl: string) {
  await act(async () => {
    root.render(
      <MemoryRouter initialEntries={[initialUrl]}>
        <Routes>
          <Route path="/pratik/roleplay" element={<RolePlaysPage />} />
          <Route path="/pratik/roleplay/:id" element={<RolePlayDetailPage />} />
        </Routes>
      </MemoryRouter>,
    );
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

async function typeTextarea(el: HTMLTextAreaElement, value: string) {
  await act(async () => {
    const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')!.set!;
    setter.call(el, value);
    el.dispatchEvent(new Event('input', { bubbles: true }));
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

describe('Role-Play Atölyesi liste sayfası', () => {
  it('4 versiyon sekmesini, 6 senaryoyu ve rol filtresini gösterir', async () => {
    await mountRoute('/pratik/roleplay');

    expect(host.textContent).toContain('Role-Play Atölyesi');

    // 4 versiyon sekmesi ve sekme geçişi
    const versionTablist = q('[role="tablist"][aria-label="Role-Play versiyonları"]')!;
    expect(versionTablist).toBeTruthy();
    const versionTabs = [...versionTablist.querySelectorAll('[role="tab"]')];
    expect(versionTabs).toHaveLength(4);
    expect(host.textContent).toContain(rolePlayVersions[0].name);
    expect(host.textContent).toContain(rolePlayVersions[0].purpose);

    await click(versionTabs[2]); // Yukarıya Doğru Etki
    expect(host.textContent).toContain(rolePlayVersions[2].name);
    expect(host.textContent).toContain(rolePlayVersions[2].nameEn);
    expect(host.textContent).toContain(rolePlayVersions[2].traps[0]);

    // 6 senaryo listesi
    expect(qa('.rp-list .rp-row')).toHaveLength(6);
    expect(host.textContent).toContain('Tümü (6)');
    expect(host.textContent).toContain('Havayolu İstasyon Şefi (3)');
    expect(host.textContent).toContain('İş Analisti (3)');
    expect(host.textContent).toContain('Başlamadın');

    // Rol filtresi: Havayolu İstasyon Şefi tıklanınca 3 senaryo
    await click(byText('button.rp-filter-btn', 'Havayolu İstasyon Şefi'));
    expect(qa('.rp-list .rp-row')).toHaveLength(3);
    expect(qa('.rp-list .rp-row').every((row) => row.textContent?.includes('İstasyon Şefi'))).toBe(true);

    // Rol filtresi: İş Analisti tıklanınca 3 senaryo
    await click(byText('button.rp-filter-btn', 'İş Analisti'));
    expect(qa('.rp-list .rp-row')).toHaveLength(3);
    expect(qa('.rp-list .rp-row').every((row) => row.textContent?.includes('İş Analisti'))).toBe(true);

    // Tümü tıklanınca yeniden 6 senaryo
    await click(byText('button.rp-filter-btn', 'Tümü (6)'));
    expect(qa('.rp-list .rp-row')).toHaveLength(6);
  });

  it('dm:rp:<id> kayıtlarına göre senaryo durumunu gösterir', async () => {
    const s0 = rolePlayScenarios[0];
    const s1 = rolePlayScenarios[1];
    const s2 = rolePlayScenarios[2];

    window.localStorage.setItem(
      `dm:rp:${s0.id}`,
      JSON.stringify({ prepNotes: 'Açılış notu', updatedAt: new Date().toISOString() }),
    );
    window.localStorage.setItem(
      `dm:rp:${s1.id}`,
      JSON.stringify({
        turnAnswers: { [s1.practiceTurns[0].id]: 0 },
        updatedAt: new Date().toISOString(),
      }),
    );
    window.localStorage.setItem(
      `dm:rp:${s2.id}`,
      JSON.stringify({
        turnAnswers: {
          [s2.practiceTurns[0].id]: 0,
          [s2.practiceTurns[1].id]: 1,
          [s2.practiceTurns[2].id]: 2,
        },
        updatedAt: new Date().toISOString(),
      }),
    );

    await mountRoute('/pratik/roleplay');
    const rows = qa('.rp-list .rp-row');
    expect(rows[0].textContent).toContain('Hazırlık notun var');
    expect(rows[1].textContent).toContain('Pratik: 1/3 tur');
    expect(rows[2].textContent).toContain('Pratik tamamlandı');
    expect(rows[3].textContent).toContain('Başlamadın');
  });
});

describe('Role-Play detay sayfası', () => {
  it('bilinmeyen senaryo ID için EmptyState ve listeye dönüş bağlantısı gösterir', async () => {
    await mountRoute('/pratik/roleplay/olmayan-senaryo');
    expect(q('.ui-empty')).toBeTruthy();
    expect(host.textContent).toContain('Role-Play senaryosu bulunamadı.');
    const backLink = q<HTMLAnchorElement>('.ui-empty a');
    expect(backLink?.getAttribute('href')).toBe('/pratik/roleplay');
  });

  it('4 sekme geçişi, hazırlık notu kaydı, pratik değerlendirmesi, rubrik ve rehber çalışır', async () => {
    const scenario = rolePlayScenarios[0];
    await mountRoute(`/pratik/roleplay/${scenario.id}`);

    // Breadcrumb, başlık ve yetkinlik linkleri
    expect(q('.crumbs')?.textContent).toContain('Pratik');
    expect(q('.crumbs')?.textContent).toContain('Role-Play Atölyesi');
    expect(q('h1')?.textContent).toBe(scenario.title);
    for (const cid of scenario.competencyIds) {
      const link = q<HTMLAnchorElement>(`a[href="/yetkinlikler/${cid}"]`);
      expect(link?.textContent).toContain(getCompetency(cid)!.name);
    }

    // 4 sekme var
    const detailTablist = q('[role="tablist"][aria-label="Role-Play senaryo bölümleri"]')!;
    const tabs = [...detailTablist.querySelectorAll('[role="tab"]')];
    expect(tabs).toHaveLength(4);
    expect(tabs.map((t) => t.textContent)).toEqual([
      'Aday Brifingi',
      'İnteraktif Pratik (3 Tur)',
      'Model Cevaplar & Rubrik',
      'Rol Oyuncusu Rehberi',
    ]);

    // Sekme 1: Aday Brifingi ve Hazırlık Notların kaydı
    expect(host.textContent).toContain(scenario.candidateBrief.yourRole);
    expect(host.textContent).toContain(scenario.candidateBrief.facts[0]);
    const textarea = q<HTMLTextAreaElement>('textarea')!;
    await typeTextarea(textarea, 'Önce ticari kaygıyı doğrula, ardından OCC bilgisini sor.');
    expect(host.textContent).toContain('Kaydedildi');
    const savedAfterNotes = JSON.parse(window.localStorage.getItem(`dm:rp:${scenario.id}`)!);
    expect(savedAfterNotes.prepNotes).toBe('Önce ticari kaygıyı doğrula, ardından OCC bilgisini sor.');
    expect(savedAfterNotes.updatedAt).toBeTruthy();

    // Sekme 2: İnteraktif Pratik (3 Tur)
    await click(tabs[1]);
    expect(host.textContent).toContain('0/3 tur yanıtlandı');
    const turn0 = scenario.practiceTurns[0];
    expect(host.textContent).not.toContain(turn0.modelReply);

    // Tur 1'de seçenek seçip değerlendir (güçlü seçenek)
    const turnArticles = qa('.rp-turn');
    expect(turnArticles).toHaveLength(3);
    const evalBtn0 = byText('.rp-turn button', 'Yanıtı değerlendir') as HTMLButtonElement;
    expect(evalBtn0.disabled).toBe(true);

    const strongIdx0 = turn0.options.findIndex((o) => o.level === 'guclu');
    const turn0Radios = [...turnArticles[0].querySelectorAll<HTMLInputElement>('input[type="radio"]')];
    await click(turn0Radios[strongIdx0]);
    expect(evalBtn0.disabled).toBe(false);
    await click(evalBtn0);

    expect(host.textContent).toContain('1/3 tur yanıtlandı');
    expect(turnArticles[0].textContent).toContain('4–5 Güçlü');
    expect(turnArticles[0].textContent).toContain(turn0.options[strongIdx0].feedback);
    expect(turnArticles[0].textContent).toContain(turn0.modelReply);
    expect(
      [...turnArticles[0].querySelectorAll<HTMLInputElement>('input[type="radio"]')].every((r) => r.disabled),
    ).toBe(true);

    const savedAfterTurn1 = JSON.parse(window.localStorage.getItem(`dm:rp:${scenario.id}`)!);
    expect(savedAfterTurn1.turnAnswers[turn0.id]).toBe(strongIdx0);
    expect(savedAfterTurn1.updatedAt).toBeTruthy();

    // Tur 2 ve Tur 3'ü tamamla (Tur 2 orta, Tur 3 zayıf)
    const turn1 = scenario.practiceTurns[1];
    const midIdx1 = turn1.options.findIndex((o) => o.level === 'orta');
    await click([...turnArticles[1].querySelectorAll<HTMLInputElement>('input[type="radio"]')][midIdx1]);
    await click(turnArticles[1].querySelector('button'));
    expect(turnArticles[1].textContent).toContain('3 Rol Standardı');

    const turn2 = scenario.practiceTurns[2];
    const weakIdx2 = turn2.options.findIndex((o) => o.level === 'zayif');
    await click([...turnArticles[2].querySelectorAll<HTMLInputElement>('input[type="radio"]')][weakIdx2]);
    await click(turnArticles[2].querySelector('button'));
    expect(turnArticles[2].textContent).toContain('1–2 Gelişime Açık');

    expect(host.textContent).toContain('3/3 tur yanıtlandı');
    expect(host.textContent).toContain('1/3 güçlü yanıt');
    expect(byText('button', 'Pratiği sıfırla ve tekrar dene')).toBeTruthy();

    // Pratiği sıfırla: turnAnswers sıfırlanır ama prepNotes korunur
    await click(byText('button', 'Pratiği sıfırla ve tekrar dene'));
    expect(host.textContent).toContain('0/3 tur yanıtlandı');
    expect(host.textContent).not.toContain(turn0.modelReply);
    const afterReset = JSON.parse(window.localStorage.getItem(`dm:rp:${scenario.id}`)!);
    expect(afterReset.turnAnswers).toEqual({});
    expect(afterReset.prepNotes).toBe('Önce ticari kaygıyı doğrula, ardından OCC bilgisini sor.');

    // Sekme 3: Model Cevaplar & Rubrik
    await click(tabs[2]);
    expect(host.textContent).toContain('Güçlü Model Akışı (BARS 4–5)');
    expect(host.textContent).toContain(scenario.modelAnswer.strongFlow[0].sampleLine);
    expect(host.textContent).toContain(scenario.modelAnswer.weakExamples[0].badLine);
    expect(host.textContent).toContain('0/5 ölçüt');

    const checklistBoxes = qa<HTMLInputElement>('.rp-checklist input[type="checkbox"]');
    expect(checklistBoxes).toHaveLength(5);
    await click(checklistBoxes[0]);
    await click(checklistBoxes[2]);
    expect(host.textContent).toContain('2/5 ölçüt');
    const savedChecklist = JSON.parse(window.localStorage.getItem(`dm:rp:${scenario.id}`)!);
    expect(savedChecklist.checkedChecklist).toEqual([0, 2]);

    // Sekme 4: Rol Oyuncusu Rehberi
    await click(tabs[3]);
    expect(host.textContent).toContain('Değerlendirici ve rol oyuncusu içindir; gerçek uygulamada adayla paylaşılmaz.');
    expect(host.textContent).toContain(scenario.rolePlayerGuide.openingTone);
    expect(host.textContent).toContain(scenario.rolePlayerGuide.hiddenInfo);
    expect(host.textContent).toContain(scenario.rolePlayerGuide.objections[0].line);
    expect(host.textContent).toContain(scenario.rolePlayerGuide.conditionalRules[0]);
  });
});
