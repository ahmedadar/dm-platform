/// <reference types="node" />
import { existsSync } from 'node:fs';
import { resolve } from 'node:path';
import { describe, expect, it } from 'vitest';
import {
  articles,
  AVIATION_QUIZ_TOPICS,
  aviationCompetencies,
  aviationQuizQuestions,
  barsCases,
  baseCandidateRoleplays,
  buildCandidateDebriefPrompt,
  buildStarAiPrompt,
  candidateRoleplays,
  cases,
  competencies,
  consistencyDimensions,
  consistencyItems,
  corpCompetencies,
  corpDimensions,
  corporateValues,
  crisisScenarios,
  crossThemeMappings,
  decisionOutcomes,
  decisionQuestions,
  derivedCandidateRoleplays,
  DM_DAY_TOTAL_MINUTES,
  dmApplicationGuides,
  dmDayStages,
  exercises,
  feedbackStartId,
  feedbackTree,
  getArticle,
  getCandidateRoleplay,
  getCase,
  getCompetency,
  getCrisisScenario,
  getExercise,
  getLevel,
  getRoleCase,
  getRolePlayScenario,
  getRolePlayVersion,
  getTemplate,
  glossary,
  levels,
  orceItems,
  roleCases,
  rolePlayScenarios,
  rolePlayVersions,
  sjtScenarios,
  standardDelayCodes,
  STAR_CHECKLIST_ITEMS,
  starImprovementQuestions,
  starProbePatterns,
  starQuestions,
  stationInbasketScenario,
  stationProcessCards,
  templates,
} from '../index';

// vitest proje kökünden (cwd) çalışır; bilgi tabanı content/bilgi-tabani altındadır.
const kbDir = resolve(process.cwd(), 'content', 'bilgi-tabani') + '/';
const exerciseIds = ['etray', 'grup', 'rol', 'vaka', 'sunum', 'bilgi', 'mulakat'];

describe('yetkinlikler', () => {
  it('15 yetkinlik (12 genel + 3 HRO), benzersiz id', () => {
    expect(competencies).toHaveLength(15);
    expect(competencies.filter((c) => c.group === 'genel')).toHaveLength(12);
    expect(competencies.filter((c) => c.group === 'hro')).toHaveLength(3);
    expect(new Set(competencies.map((c) => c.id)).size).toBe(15);
  });

  it('her yetkinlikte 5 BARS seviyesi (1..5) ve gösterge listeleri dolu', () => {
    for (const c of competencies) {
      expect(c.bars.map((b) => b.level), c.id).toEqual([1, 2, 3, 4, 5]);
      for (const b of c.bars) expect(b.text.length, `${c.id} BARS ${b.level}`).toBeGreaterThan(10);
      expect(c.positive.length, c.id).toBeGreaterThanOrEqual(3);
      expect(c.negative.length, c.id).toBeGreaterThanOrEqual(3);
      expect(c.pitfalls.length, c.id).toBeGreaterThan(10);
    }
  });

  it('her yetkinliğin ≥2 birincil egzersizi var (matristen); eksik olanlar raporlanır', () => {
    const failing = competencies
      .filter((c) => c.exercises.filter((e) => e.weight === 'birincil').length < 2)
      .map((c) => `${c.no}. ${c.name} (${c.exercises.filter((e) => e.weight === 'birincil').length} birincil)`);
    expect(failing, `≥2 birincil egzersizi olmayan yetkinlikler: ${failing.join(' | ')}`).toEqual([]);
  });

  it('egzersiz eşlemeleri geçerli ve tekrarsız', () => {
    for (const c of competencies) {
      const ids = c.exercises.map((e) => e.exerciseId);
      expect(new Set(ids).size, c.id).toBe(ids.length);
      for (const id of ids) expect(exerciseIds, `${c.id} -> ${id}`).toContain(id);
    }
  });
});

describe('egzersizler', () => {
  it('7 egzersiz, beklenen id kümesi', () => {
    expect(exercises.map((e) => e.id).sort()).toEqual([...exerciseIds].sort());
    for (const e of exercises) {
      expect(e.steps.length, e.id).toBeGreaterThanOrEqual(3);
      expect(e.mistakes.length, e.id).toBeGreaterThanOrEqual(2);
      expect(e.primaryCompetencies.length, e.id).toBeGreaterThan(0);
    }
  });
});

describe('öğrenme seviyeleri', () => {
  it('3 seviye × 5 soru; correctIndex aralıkta; 4 seçenek', () => {
    expect(levels).toHaveLength(3);
    for (const l of levels) {
      expect(l.quiz, l.id).toHaveLength(5);
      for (const q of l.quiz) {
        expect(q.options, q.id).toHaveLength(4);
        expect(q.correctIndex, q.id).toBeGreaterThanOrEqual(0);
        expect(q.correctIndex, q.id).toBeLessThan(q.options.length);
        expect(q.explanation.length, q.id).toBeGreaterThan(20);
      }
      for (const slug of l.articleSlugs) expect(getArticle(slug), `${l.id} -> ${slug}`).toBeDefined();
    }
  });

  it('soru id\'leri benzersiz', () => {
    const ids = levels.flatMap((l) => l.quiz.map((q) => q.id));
    expect(new Set(ids).size).toBe(15);
  });
});

describe('sözlük, vakalar, şablonlar', () => {
  it('36 sözlük terimi, TR alfabetik sırada', () => {
    expect(glossary).toHaveLength(36);
    const sorted = [...glossary].sort((a, b) => a.tr.localeCompare(b.tr, 'tr'));
    expect(glossary.map((g) => g.tr)).toEqual(sorted.map((g) => g.tr));
  });

  it('3 vaka, 7 şablon (şablon 1 legalNote içerir)', () => {
    expect(cases).toHaveLength(3);
    for (const c of cases) expect(c.errors.length, c.id).toBeGreaterThanOrEqual(3);
    expect(templates).toHaveLength(7);
    expect(templates.map((t) => t.no)).toEqual([1, 2, 3, 4, 5, 6, 7]);
    expect(templates[0].legalNote).toBeTruthy();
    for (const t of templates) expect(t.body.length, t.id).toBeGreaterThan(200);
    expect(templates[5].body).toContain('6B');
  });
});

describe('makaleler', () => {
  it('8 makale; fileName bilgi tabanında gerçekten var', () => {
    expect(articles).toHaveLength(8);
    for (const a of articles) {
      expect(existsSync(kbDir + a.fileName), `${a.slug} -> ${a.fileName}`).toBe(true);
      expect(a.readingMinutes).toBeGreaterThan(0);
      expect(a.summary.length).toBeGreaterThan(50);
    }
  });
});

describe('simülasyon verileri', () => {
  it('ORCE: ≥16 öğe, gözlem/yorum dengeli, competencyId geçerli', () => {
    expect(orceItems.length).toBeGreaterThanOrEqual(16);
    const g = orceItems.filter((o) => o.kind === 'gozlem');
    const y = orceItems.filter((o) => o.kind === 'yorum');
    expect(g.length).toBeGreaterThanOrEqual(8);
    expect(y.length).toBeGreaterThanOrEqual(8);
    for (const o of g) {
      expect(o.competencyId, o.id).toBeDefined();
      expect(getCompetency(o.competencyId as string), `${o.id} -> ${o.competencyId}`).toBeDefined();
    }
    for (const o of orceItems) expect(o.why.length, o.id).toBeGreaterThan(20);
    expect(new Set(orceItems.map((o) => o.id)).size).toBe(orceItems.length);
  });

  it('BARS vakaları: 6 vaka, 4–6 kanıt, geçerli yetkinlik/egzersiz, ≥2 havacılık/HRO', () => {
    expect(barsCases).toHaveLength(6);
    for (const b of barsCases) {
      expect(getCompetency(b.competencyId), b.id).toBeDefined();
      expect(getExercise(b.exerciseId), b.id).toBeDefined();
      expect(b.evidence.length, b.id).toBeGreaterThanOrEqual(4);
      expect(b.evidence.length, b.id).toBeLessThanOrEqual(6);
      expect([1, 2, 3, 4, 5]).toContain(b.expertScore);
      expect(b.rationale.length, b.id).toBeGreaterThan(40);
      expect(b.trapBias, b.id).toBeTruthy();
    }
    const hro = barsCases.filter((b) => getCompetency(b.competencyId)?.group === 'hro');
    expect(hro.length).toBeGreaterThanOrEqual(2);
  });

  it('geri bildirim ağacı: 8–10 düğüm; tüm next geçerli; start\'tan her düğüme erişilir; ≥2 bitiş', () => {
    expect(feedbackTree.length).toBeGreaterThanOrEqual(8);
    expect(feedbackTree.length).toBeLessThanOrEqual(10);
    const ids = new Set(feedbackTree.map((n) => n.id));
    expect(ids.size).toBe(feedbackTree.length);
    expect(ids.has(feedbackStartId)).toBe(true);

    const endings = new Set<string>();
    for (const n of feedbackTree) {
      expect(n.options.length, n.id).toBeGreaterThanOrEqual(2);
      expect(n.options.length, n.id).toBeLessThanOrEqual(4);
      for (const o of n.options) {
        expect(o.delta, n.id).toBeGreaterThanOrEqual(-2);
        expect(o.delta, n.id).toBeLessThanOrEqual(2);
        if (o.next === null) endings.add(`${n.id}:${o.text}`);
        else expect(ids.has(o.next), `${n.id} -> ${o.next}`).toBe(true);
      }
    }
    expect(endings.size).toBeGreaterThanOrEqual(2);

    const seen = new Set<string>([feedbackStartId]);
    const stack = [feedbackStartId];
    while (stack.length) {
      const current = stack.pop();
      const node = feedbackTree.find((n) => n.id === current);
      for (const o of node?.options ?? []) {
        if (o.next && !seen.has(o.next)) {
          seen.add(o.next);
          stack.push(o.next);
        }
      }
    }
    const unreachable = feedbackTree.filter((n) => !seen.has(n.id)).map((n) => n.id);
    expect(unreachable, `erişilemeyen düğümler: ${unreachable.join(', ')}`).toEqual([]);
  });

  it('karar aracı: 6 soru, 3 çıktı, her çıktı bir yanıtla kazanılabilir', () => {
    expect(decisionQuestions).toHaveLength(6);
    expect(decisionOutcomes.map((o) => o.id).sort()).toEqual(['ac', 'alt', 'dc']);
    for (const q of decisionQuestions) expect(q.options.length, q.id).toBeGreaterThanOrEqual(2);
    for (const key of ['ac', 'dc', 'alt'] as const) {
      const total = decisionQuestions.reduce((sum, q) => sum + Math.max(...q.options.map((o) => o.scores[key])), 0);
      expect(total, key).toBeGreaterThan(0);
    }
  });
});

describe('yardımcılar', () => {
  it('getX fonksiyonları kayıtları döndürür', () => {
    expect(getCompetency('analitik-dusunme')?.no).toBe(1);
    expect(getExercise('etray')?.id).toBe('etray');
    expect(getArticle('kaynakca')?.no).toBe(8);
    expect(getLevel('ileri')?.quiz).toHaveLength(5);
    expect(getCase(cases[0].id)).toBeDefined();
    expect(getTemplate('wash-up')?.no).toBe(5);
    expect(getRolePlayVersion('kocluk')?.id).toBe('kocluk');
    expect(getRolePlayScenario('rp-istasyon-emniyet-baski')).toBeDefined();
    expect(getRoleCase('rc-istasyon-otp-donusum')).toBeDefined();
    expect(getCompetency('yok')).toBeUndefined();
  });
});

describe('role-play versiyonları ve senaryoları', () => {
  it('4 versiyon ve 6 senaryo (3 istasyon şefi, 3 iş analisti)', () => {
    expect(rolePlayVersions).toHaveLength(4);
    expect(rolePlayScenarios).toHaveLength(6);
    expect(rolePlayScenarios.filter((s) => s.role === 'istasyon-sefi')).toHaveLength(3);
    expect(rolePlayScenarios.filter((s) => s.role === 'is-analisti')).toHaveLength(3);
    expect(new Set(rolePlayScenarios.map((s) => s.id)).size).toBe(6);
  });

  it('her senaryoda geçerli versiyon, geçerli yetkinlikler, 3 pratik turu ve model cevap bulunur', () => {
    for (const s of rolePlayScenarios) {
      expect(getRolePlayVersion(s.versionId), s.id).toBeDefined();
      expect(s.competencyIds.length, s.id).toBeGreaterThanOrEqual(3);
      for (const cid of s.competencyIds) expect(getCompetency(cid), `${s.id} -> ${cid}`).toBeDefined();
      expect(s.practiceTurns, s.id).toHaveLength(3);
      for (const t of s.practiceTurns) {
        expect(t.options, `${s.id}/${t.id}`).toHaveLength(3);
        const lvls = new Set(t.options.map((o) => o.level));
        expect(lvls, `${s.id}/${t.id}`).toEqual(new Set(['guclu', 'orta', 'zayif']));
      }
      expect(s.modelAnswer.strongFlow).toHaveLength(4);
      expect(s.modelAnswer.weakExamples.length).toBeGreaterThanOrEqual(3);
      expect(s.modelAnswer.assessorChecklist).toHaveLength(5);
    }
  });
});

describe('rol vakaları', () => {
  it('4 rol vakası (2 istasyon şefi, 2 iş analisti) ve tutarlı tablolar', () => {
    expect(roleCases).toHaveLength(4);
    expect(roleCases.filter((c) => c.role === 'istasyon-sefi')).toHaveLength(2);
    expect(roleCases.filter((c) => c.role === 'is-analisti')).toHaveLength(2);
    expect(new Set(roleCases.map((c) => c.id)).size).toBe(4);
    for (const rc of roleCases) {
      for (const cid of rc.competencyIds) expect(getCompetency(cid), `${rc.id} -> ${cid}`).toBeDefined();
      expect(rc.dataTable.headers.length, rc.id).toBeGreaterThanOrEqual(3);
      for (const row of rc.dataTable.rows) {
        expect(row.length, `${rc.id} tablo satırı`).toBe(rc.dataTable.headers.length);
      }
      expect(rc.modelAnswer.qaResponses).toHaveLength(3);
      expect(rc.modelAnswer.rubric).toHaveLength(5);
      expect(rc.modelAnswer.weakTraps.length).toBeGreaterThanOrEqual(3);
    }
  });
});

describe('aday hazırlık veri katmanı', () => {
  it('kurum yetkinlik modeli 4 boyut, 15 yetkinlik, 10 havacılık yetkinliği, 6 değer ve geçerli eşleştirmeler içerir', () => {
    expect(corpDimensions).toHaveLength(4);
    expect(corpDimensions.find((d) => d.id === 'hizmette')?.focusNote).toBeTruthy();
    expect(corpCompetencies).toHaveLength(15);
    expect(aviationCompetencies).toHaveLength(10);
    expect(corporateValues).toHaveLength(6);
    expect(dmApplicationGuides).toHaveLength(3);
    expect(crossThemeMappings).toHaveLength(7);
    for (const c of corpCompetencies) {
      expect(c.keyConcepts.length, c.id).toBeGreaterThanOrEqual(3);
      for (const gid of c.linkedGeneralCompetencyIds) expect(getCompetency(gid), `${c.id}->${gid}`).toBeDefined();
    }
    for (const a of aviationCompetencies) {
      for (const gid of a.linkedGeneralCompetencyIds) expect(getCompetency(gid), `${a.id}->${gid}`).toBeDefined();
    }
  });

  it('gizli bilgili ekip etkileşimi: 4 kaynak + 9 türetilmiş = 13 senaryo, iki dilli promptlar ve debrief üretici', () => {
    expect(baseCandidateRoleplays).toHaveLength(4);
    expect(derivedCandidateRoleplays).toHaveLength(9);
    expect(candidateRoleplays).toHaveLength(13);
    expect(new Set(candidateRoleplays.map((s) => s.id)).size).toBe(13);
    expect(getCandidateRoleplay('aday-rp-uretim-ustabasi')).toBeDefined();
    for (const s of candidateRoleplays) {
      expect(s.aiPromptTr.length, s.id).toBeGreaterThan(200);
      expect(s.aiPromptEn.length, s.id).toBeGreaterThan(200);
      expect(s.reactionRules, s.id).toHaveLength(4);
      expect(s.authorityLimits.length, s.id).toBeGreaterThanOrEqual(2);
      if (s.origin === 'kaynak') {
        expect(s.hiddenFacts, s.id).toHaveLength(3);
      } else {
        expect(s.originNote, s.id).toBeTruthy();
        expect(s.hiddenFacts, s.id).toHaveLength(4);
      }
      for (const cid of s.linkedCompetencyIds) expect(getCompetency(cid), `${s.id}->${cid}`).toBeDefined();
      const trDebrief = buildCandidateDebriefPrompt(s, 'tr');
      const enDebrief = buildCandidateDebriefPrompt(s, 'en');
      expect(trDebrief).toContain(s.hiddenFacts[0].id);
      expect(enDebrief).toContain(s.hiddenFacts[0].id);
    }
  });

  it('in-basket (12 madde), STAR (12 soru, 7 ölçüt) ve 150 dk DM günü akışı (11 adım) tutarlıdır', () => {
    expect(stationInbasketScenario.items).toHaveLength(12);
    expect(stationInbasketScenario.items.some((i) => i.urgentBadge && i.modelTier === 'ertelenen')).toBe(true);
    expect(stationInbasketScenario.items.some((i) => i.modelTier === 'emniyet')).toBe(true);
    expect(stationInbasketScenario.items.some((i) => !i.inAuthority)).toBe(true);

    expect(STAR_CHECKLIST_ITEMS).toHaveLength(7);
    expect(starQuestions).toHaveLength(12);
    expect(new Set(starQuestions.map((q) => q.id)).size).toBe(12);
    for (const q of starQuestions) {
      expect(getCompetency(q.linkedGeneralCompetencyId), q.id).toBeDefined();
      expect(buildStarAiPrompt(q, 'tr').length).toBeGreaterThan(100);
      expect(buildStarAiPrompt(q, 'en').length).toBeGreaterThan(100);
    }

    expect(dmDayStages).toHaveLength(11);
    const total = dmDayStages.reduce((acc, st) => acc + st.durationMinutes, 0);
    expect(total).toBe(DM_DAY_TOTAL_MINUTES);
    expect(total).toBe(150);
    expect(dmDayStages[0].cumulativeStart).toBe(0);
    expect(dmDayStages[dmDayStages.length - 1].cumulativeEnd).toBe(150);
  });

  it('kriz simülatörü (8x4), psikometrik & SJT (10+36), alan bilgisi (30+20+12) ve STAR probe (16+16) tutarlı ve marka-nötrdür', () => {
    expect(crisisScenarios).toHaveLength(8);
    expect(getCrisisScenario('kriz-ctot-irrops')).toBeDefined();
    for (const c of crisisScenarios) {
      expect(c.steps, c.id).toHaveLength(4);
      for (const st of c.steps) {
        expect(st.options, `${c.id}#${st.stepNo}`).toHaveLength(4);
        expect(new Set(st.options.map((o) => o.quality))).toEqual(new Set([1, 2, 3, 4]));
      }
      for (const cid of c.linkedCompetencyIds) expect(getCompetency(cid), `${c.id}->${cid}`).toBeDefined();
    }

    expect(sjtScenarios).toHaveLength(10);
    for (const s of sjtScenarios) {
      expect(getCompetency(s.linkedCompetencyId), s.id).toBeDefined();
      expect(s.options, s.id).toHaveLength(4);
      expect(new Set(s.options.map((o) => o.effectiveness))).toEqual(new Set([1, 2, 3, 4]));
      for (const o of s.options) expect(o.rationale.length, `${s.id}/${o.id}`).toBeGreaterThan(20);
    }

    expect(consistencyDimensions).toHaveLength(6);
    expect(consistencyItems).toHaveLength(36);
    const pairIds = new Set(consistencyItems.map((i) => i.pairId).filter(Boolean));
    expect(pairIds.size).toBe(6);

    expect(AVIATION_QUIZ_TOPICS).toHaveLength(5);
    expect(aviationQuizQuestions).toHaveLength(30);
    expect(standardDelayCodes).toHaveLength(20);
    expect(stationProcessCards).toHaveLength(12);
    for (const p of stationProcessCards) {
      for (const cid of p.linkedCompetencyIds) expect(getCompetency(cid), `${p.id}->${cid}`).toBeDefined();
    }

    expect(starProbePatterns).toHaveLength(16);
    expect(starImprovementQuestions).toHaveLength(16);

    const serialized = JSON.stringify({
      crisisScenarios,
      sjtScenarios,
      consistencyDimensions,
      consistencyItems,
      aviationQuizQuestions,
      standardDelayCodes,
      stationProcessCards,
      starProbePatterns,
      starImprovementQuestions,
    });
    expect(serialized).not.toMatch(/Nartio|Psylabs|Taurus|vertexaisearch/i);
  });
});
