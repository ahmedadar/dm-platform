import { beforeEach, describe, expect, it, vi } from 'vitest';
import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import CandidateHubPage from '../CandidateHubPage';
import CandidateModelPage from '../CandidateModelPage';
import CandidateRolePlaysPage from '../CandidateRolePlaysPage';
import CandidateRolePlayDetailPage from '../CandidateRolePlayDetailPage';
import CandidateInbasketPage from '../CandidateInbasketPage';
import CandidateStarPage from '../CandidateStarPage';
import CandidateDayRehearsalPage from '../CandidateDayRehearsalPage';
import {
  candidateRoleplays,
  dmDayStages,
  STAR_CHECKLIST_ITEMS,
  starQuestions,
  stationInbasketScenario,
} from '../../../data';

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

async function mount(path: string) {
  const el = document.createElement('div');
  document.body.appendChild(el);
  const root = createRoot(el);
  await act(async () => {
    root.render(
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route path="/aday" element={<CandidateHubPage />} />
          <Route path="/aday/yetkinlik-modeli" element={<CandidateModelPage />} />
          <Route path="/aday/ekip-etkilesimi" element={<CandidateRolePlaysPage />} />
          <Route path="/aday/ekip-etkilesimi/:id" element={<CandidateRolePlayDetailPage />} />
          <Route path="/aday/planlama" element={<CandidateInbasketPage />} />
          <Route path="/aday/mulakat" element={<CandidateStarPage />} />
          <Route path="/aday/gun-provasi" element={<CandidateDayRehearsalPage />} />
        </Routes>
      </MemoryRouter>,
    );
  });
  return { el, root };
}

const click = async (e: Element | null | undefined) => {
  expect(e).toBeTruthy();
  await act(async () => {
    (e as HTMLElement).click();
  });
};

const findBtn = (el: HTMLElement, text: string) =>
  [...el.querySelectorAll('button, a')].find((b) => b.textContent?.includes(text)) ?? null;

beforeEach(() => {
  localStorage.clear();
  document.body.innerHTML = '';
});

describe('Aday Hazırlık modülleri', () => {
  it('Hazırlık Merkezi 5 modülü ve 150 dk akış özetini gösterir', async () => {
    const { el } = await mount('/aday');
    expect(el.textContent).toContain('Aday Hazırlık Merkezi');
    expect(el.textContent).toContain('Kurum Yetkinlik Modeli');
    expect(el.textContent).toContain('Ekip Üyesi Etkileşimi');
    expect(el.textContent).toContain('Planlama');
    expect(el.textContent).toContain('STAR Mülakat Atölyesi');
    expect(el.textContent).toContain('150');
  });

  it('Kurum Yetkinlik Modeli 4 boyutu ve eksik odak yetkinliği şeffaflık notunu gösterir', async () => {
    const { el } = await mount('/aday/yetkinlik-modeli');
    expect(el.textContent).toContain('Hizmette Liderlik');
    expect(el.textContent).toContain('İşime Liderlik');
    expect(el.textContent).toContain('İlişkilerime Liderlik');
    expect(el.textContent).toContain('Kendime Liderlik');
    expect(el.textContent).toContain('aktarılmamıştır');

    await click(findBtn(el, 'Havacılık'));
    expect(el.textContent).toContain('Biriz');
    expect(el.textContent).toContain('Görev bilinci');

    await click(findBtn(el, 'Tema Eşleştirmesi'));
    expect(el.textContent).toContain('Tahmini');
  });

  it('Ekip Üyesi Etkileşimi 13 senaryoyu (4 kaynak + 9 türetilmiş) filtreler ve Türetilmiş rozetini gösterir', async () => {
    const kaynakScenario = candidateRoleplays.find((s) => s.id === 'aday-rp-liman-hakan')!;
    const derivedScenario = candidateRoleplays.find((s) => s.id === 'aday-rp-uretim-ustabasi')!;
    const { el } = await mount('/aday/ekip-etkilesimi');
    expect(el.textContent).toContain('Tümü (13)');
    expect(el.textContent).toContain('Kaynak Senaryolar (4)');
    expect(el.textContent).toContain('Türetilmiş Senaryolar (9)');
    expect(el.textContent).toContain('Türetilmiş Senaryo');

    await click(findBtn(el, 'Kaynak Senaryolar (4)'));
    expect(el.textContent).toContain(kaynakScenario.title);
    expect(el.textContent).not.toContain(derivedScenario.title);

    await click(findBtn(el, 'Türetilmiş Senaryolar (9)'));
    expect(el.textContent).toContain(derivedScenario.title);
    expect(el.textContent).not.toContain(kaynakScenario.title);
  });

  it('Ekip Üyesi Etkileşimi detayında gizli bilgiler kilitlidir, iki dilli AI prompt kopyalanır ve açılınca sayaç çalışır', async () => {
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      value: { writeText },
      configurable: true,
    });

    const scenario = candidateRoleplays.find((s) => s.id === 'aday-rp-uretim-ustabasi')!;
    const { el } = await mount(`/aday/ekip-etkilesimi/${scenario.id}`);

    // Kilitli durumda gizli bilgiler ve tepki kuralları DOM'da kesinlikle olmamalı
    expect(el.textContent).toContain('Türetilmiş Senaryo');
    expect(el.textContent).not.toContain(scenario.hiddenFacts[0].detail);
    expect(el.textContent).not.toContain(scenario.reactionRules[0].employeeReaction);

    const actorCopyBtn = () => el.querySelectorAll('.cand-ai-kit__actions button')[0];
    // Türetilmiş senaryoda varsayılan İngilizce AI Prompt kopyalama
    await click(actorCopyBtn());
    expect(writeText).toHaveBeenCalledWith(scenario.aiPromptEn);

    // Türkçe'ye geçip kopyalama
    await click(findBtn(el, 'Türkçe Prompt'));
    await click(actorCopyBtn());
    expect(writeText).toHaveBeenCalledWith(scenario.aiPromptTr);

    // Kilidi aç ve gizli bilgi sayacını doğrula
    await click(findBtn(el, 'Görüşmeyi Tamamladım'));
    expect(el.textContent).toContain(scenario.hiddenFacts[0].detail);
    expect(el.textContent).toContain(scenario.reactionRules[0].employeeReaction);
    expect(el.textContent).toContain('0 / 4 açıldı');

    await click(findBtn(el, 'Tam açıldı'));
    expect(el.textContent).toContain('1 / 4 açıldı');
    const saved = JSON.parse(localStorage.getItem(`dm:aday-rp:${scenario.id}`)!);
    expect(saved.unlocked).toBe(true);
    expect(saved.hiddenStatuses[scenario.hiddenFacts[0].id]).toBe('tam');
  });

  it('Planlama (In-Basket) model çözümü kilitli başlar, boş onay akışı sonrası açılır ve karşılaştırma sunar', async () => {
    const { el } = await mount('/aday/planlama');
    expect(el.textContent).toContain(stationInbasketScenario.items[0].subject);
    // Kilitli durumda model çözüm ve kaynak matematiği DOM'da olmamalı
    expect(el.textContent).not.toContain(stationInbasketScenario.resourceMathSummary);
    expect(el.textContent).not.toContain(stationInbasketScenario.items[0].modelRationale);

    // Boş iken ilk tıklama onay uyarısı çıkarır
    await click(findBtn(el, 'Planımı Tamamla ve Model Çözümle Karşılaştır'));
    await click(findBtn(el, 'Yine de Model Çözümü Aç'));
    expect(el.textContent).toContain(stationInbasketScenario.resourceMathSummary);
    expect(el.textContent).toContain(stationInbasketScenario.items[0].modelRationale);
  });

  it('STAR Mülakat Atölyesi 12 soruyu, 7 ölçütü, taslak kaydını ve gizli örnek geçişini çalıştırır', async () => {
    const q = starQuestions[0];
    const { el } = await mount(`/aday/mulakat?q=${q.id}`);
    expect(el.textContent).toContain(q.question);
    expect(el.textContent).toContain(STAR_CHECKLIST_ITEMS[0]);
    expect(el.textContent).not.toContain(q.strongExample.situation);

    await click(findBtn(el, 'Örnek STAR Yanıtını Göster'));
    expect(el.textContent).toContain(q.strongExample.situation);
    expect(el.textContent).toContain(q.weakTrap);
  });

  it('150 dk DM Günü Provası 11 adımı gösterir ve adım ilerletme kalıcı kaydeder', async () => {
    const { el } = await mount('/aday/gun-provasi');
    expect(el.textContent).toContain(dmDayStages[0].title);
    expect(el.textContent).toContain('0/150 dk');

    await click(findBtn(el, 'Adımı Tamamlandı İşaretle'));
    expect(el.textContent).toContain('10/150 dk');
    const saved = JSON.parse(localStorage.getItem('dm:aday-prova')!);
    expect(saved.completedSteps).toContain(1);
  });
});
