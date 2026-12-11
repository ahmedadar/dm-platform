import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, ArrowLeft, ArrowRight, Check, Copy, Info, RotateCcw } from 'lucide-react';
import { Button, EmptyState, Kbd, LinkButton, PageHeader, ProgressBar, Radio, RadioGroup } from '../../components/ui';
import { decisionOutcomes, decisionQuestions } from '../../data/sims';
import { copyToClipboard } from '../../lib/download';
import { useLocalStorage } from '../../lib/useLocalStorage';
import {
  AVOID_ITEMS,
  OUTCOME_HEADING,
  OUTCOME_SHORT,
  buildDecisionMarkdown,
  computeResult,
  emptyDecision,
  featuredAvoid,
  firstOpenStep,
  getOutcome,
  normalizeDecision,
  type DecisionState,
} from './decisionLogic';
import { Notice, Toast, isActivatable, isTypingTarget, useToast } from './shared';
import './DecisionPage.css';

const TOTAL = decisionQuestions.length;

export default function DecisionPage() {
  const [raw, setRaw] = useLocalStorage<DecisionState>('decision', emptyDecision());
  const state = useMemo(() => normalizeDecision(raw), [raw]);
  const { toast, show, dismiss } = useToast();

  const [step, setStep] = useState(() => firstOpenStep(state.answers));
  const [tried, setTried] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const mounted = useRef(false);

  const save = useCallback(
    (next: DecisionState) => setRaw({ ...next, updatedAt: new Date().toISOString() }),
    [setRaw],
  );

  const complete = state.completedAt !== undefined && state.answers.every((a) => a !== null);
  const stage: 'intro' | 'wizard' | 'result' = complete ? 'result' : state.started ? 'wizard' : 'intro';

  // Odak: adım/sahne değişince başlığa taşınır (ilk render hariç)
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    headingRef.current?.focus();
  }, [step, stage]);

  const question = decisionQuestions[step];
  const answer = state.answers[step] ?? null;

  const start = () => {
    save({ ...state, started: true });
    setStep(firstOpenStep(state.answers));
  };

  const choose = useCallback(
    (index: number) => {
      const answers = [...state.answers];
      answers[step] = index;
      setRaw({ ...state, answers, started: true, completedAt: undefined, updatedAt: new Date().toISOString() });
      setTried(false);
    },
    [setRaw, state, step],
  );

  const next = useCallback(() => {
    if (state.answers[step] === null || state.answers[step] === undefined) {
      setTried(true);
      return;
    }
    setTried(false);
    if (step < TOTAL - 1) {
      setStep(step + 1);
      return;
    }
    if (state.answers.every((a) => a !== null)) {
      setRaw({ ...state, completedAt: new Date().toISOString(), updatedAt: new Date().toISOString() });
    } else {
      setStep(firstOpenStep(state.answers));
    }
  }, [setRaw, state, step]);

  const back = useCallback(() => {
    setTried(false);
    setStep((s) => Math.max(0, s - 1));
  }, []);

  const restart = () => {
    const prev = state;
    setRaw({ ...emptyDecision(), started: true, updatedAt: new Date().toISOString() });
    setStep(0);
    setTried(false);
    show('Yanıtların temizlendi.', () => {
      setRaw(prev);
      setStep(firstOpenStep(prev.answers));
    });
  };

  // Klavye: 1–4 seç, Enter ileri, Alt+← geri
  useEffect(() => {
    if (stage !== 'wizard' || !question) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey) return;
      if (e.altKey && e.key === 'ArrowLeft') {
        e.preventDefault();
        back();
        return;
      }
      if (e.altKey || isTypingTarget(e.target)) return;
      if (/^[1-4]$/.test(e.key)) {
        const i = Number(e.key) - 1;
        if (i < question.options.length) {
          e.preventDefault();
          choose(i);
        }
      } else if (e.key === 'Enter' && !isActivatable(e.target)) {
        e.preventDefault();
        next();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [stage, question, choose, next, back]);

  const result = useMemo(() => (complete ? computeResult(state.answers) : null), [complete, state.answers]);

  const copyResult = async () => {
    if (!result) return;
    const ok = await copyToClipboard(buildDecisionMarkdown(result, state.answers, new Date()));
    show(ok ? 'Kopyalandı.' : 'Kopyalanamadı. Metni elle seçip kopyala.');
  };

  if (decisionQuestions.length === 0 || decisionOutcomes.length === 0) {
    return (
      <>
        <PageHeader title="DM Gerekli mi?" />
        <EmptyState title="Karar soruları yüklenemedi." description="Sayfayı yenile." />
      </>
    );
  }

  const lead = '6 kısa soruyla kurumuna AC, DC ya da bir alternatifin uygun olup olmadığını gör.';

  // ---- Giriş ---------------------------------------------------------------
  if (stage === 'intro') {
    return (
      <>
        <PageHeader title="DM Gerekli mi?" lead={lead} />
        <div className="dec-card">
          <p className="dec-intro">
            Değerlendirme/Gelişim Merkezi (DM; Assessment/Development Center) her kurum için doğru yöntem değildir.
            Yanıtların, Değerlendirme Merkezi (Assessment Center, AC), Gelişim Merkezi (Development Center, DC) ya da
            bir alternatif arasında gerekçeli bir öneriye dönüşür. Yanıtların bu tarayıcıda kalır.
          </p>
          <div className="f3-actionbar f3-actionbar--sticky">
            <Button variant="primary" icon={<ArrowRight size={18} aria-hidden="true" />} onClick={start}>
              Başla
            </Button>
          </div>
        </div>
        <Toast toast={toast} onDismiss={dismiss} />
      </>
    );
  }

  // ---- Sonuç ---------------------------------------------------------------
  if (stage === 'result' && result) {
    const outcome = getOutcome(result.winner);
    const featured = featuredAvoid(result.winner);
    return (
      <>
        <PageHeader title="DM Gerekli mi?" lead={lead} />
        <div className="dec-result">
          <section className="dec-card" aria-labelledby="dec-result-h">
            <h2 id="dec-result-h" tabIndex={-1} ref={headingRef} className="dec-result__title">
              {OUTCOME_HEADING[result.winner]}
            </h2>
            {outcome && <p className="dec-result__desc">{outcome.description}</p>}
            <div role="status">
              {result.close && (
                <Notice tone="warning" icon={<AlertTriangle size={18} />}>
                  <p>
                    {result.tie
                      ? `Sonuç sınırda: ${OUTCOME_SHORT[result.winner]} ve ${OUTCOME_SHORT[result.runnerUp]} eşit puanda.`
                      : `Sonuç sınırda: ${OUTCOME_SHORT[result.runnerUp]} de uygun olabilir.`}{' '}
                    İkisinin farkını Kütüphane Bölüm 1.1&apos;de gör.
                  </p>
                </Notice>
              )}
            </div>

            <h3 className="dec-h3">Neden bu öneri?</h3>
            <ul className="dec-why">
              {result.reasons.map((r) => (
                <li key={r.questionId}>
                  <Check size={18} aria-hidden="true" />
                  <span>
                    <span className="f3-muted">{r.prompt}</span> → <strong>{r.answerLabel}</strong>
                  </span>
                </li>
              ))}
            </ul>

            {outcome && (
              <>
                <h3 className="dec-h3">Sonraki adımlar</h3>
                <ol className="dec-steps">
                  {outcome.nextSteps.slice(0, 6).map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ol>
              </>
            )}

            <h3 className="dec-h3">Ne zaman kullanılmamalı?</h3>
            <p className="dec-avoid__lead">Şu durumlardan biri geçerliyse bu öneri değişir.</p>
            <ul className="dec-avoid">
              {featured.map((t) => (
                <li key={t}>
                  <AlertTriangle size={18} aria-hidden="true" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
            <details className="dec-all">
              <summary>Tüm durumlar (6)</summary>
              <ul className="dec-avoid">
                {AVOID_ITEMS.map((t) => (
                  <li key={t}>
                    <AlertTriangle size={18} aria-hidden="true" />
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </details>
          </section>

          <div className="f3-actionbar f3-actionbar--sticky">
            {result.winner === 'alt' ? (
              <LinkButton variant="primary" to="/kutuphane/temel-kavramlar" icon={<ArrowRight size={18} aria-hidden="true" />}>
                Bölüm 1.2&apos;yi oku
              </LinkButton>
            ) : (
              <LinkButton variant="primary" to="/araclar/matris" icon={<ArrowRight size={18} aria-hidden="true" />}>
                Matris Oluşturucu&apos;ya geç
              </LinkButton>
            )}
            <Button icon={<Copy size={18} aria-hidden="true" />} onClick={copyResult}>
              Sonucu kopyala (Markdown)
            </Button>
            <button type="button" className="f3-link-btn" onClick={restart}>
              <RotateCcw size={16} aria-hidden="true" /> Baştan başla
            </button>
          </div>
        </div>
        <Toast toast={toast} onDismiss={dismiss} />
      </>
    );
  }

  // ---- Sihirbaz --------------------------------------------------------------
  const isLast = step === TOTAL - 1;
  return (
    <>
      <PageHeader title="DM Gerekli mi?" lead={lead} />
      <div className="dec-card">
        <div className="dec-progress">
          <p className="dec-progress__text tabular-nums">{`Soru ${step + 1}/${TOTAL}`}</p>
          <ProgressBar value={step + 1} max={TOTAL} label={`Soru ${step + 1}/${TOTAL}`} />
          <ol className="dec-steplist" aria-label="Sorular">
            {decisionQuestions.map((q, i) => {
              const done = state.answers[i] !== null && state.answers[i] !== undefined;
              const current = i === step;
              return (
                <li key={q.id}>
                  <button
                    type="button"
                    className={`dec-stepbtn${current ? ' dec-stepbtn--current' : ''}${done ? ' dec-stepbtn--done' : ''}`}
                    aria-current={current ? 'step' : undefined}
                    aria-label={`Soru ${i + 1}${done ? ', yanıtlandı' : ''}`}
                    disabled={!done && !current}
                    onClick={() => {
                      setTried(false);
                      setStep(i);
                    }}
                  >
                    {done && !current ? <Check size={16} aria-hidden="true" /> : <span className="tabular-nums">{i + 1}</span>}
                  </button>
                </li>
              );
            })}
          </ol>
        </div>

        <h2 className="dec-question" tabIndex={-1} ref={headingRef} id={`dec-q-${question.id}`}>
          {question.prompt}
        </h2>
        <RadioGroup legend={<span className="sr-only">{question.prompt}</span>}>
          {question.options.map((o, i) => (
            <Radio
              key={`${question.id}-${i}`}
              name={`dec-${question.id}`}
              className="dec-option"
              checked={answer === i}
              onChange={() => choose(i)}
              label={
                <span className="dec-option__row">
                  <Kbd>{i + 1}</Kbd>
                  <span>{o.label}</span>
                </span>
              }
            />
          ))}
        </RadioGroup>

        <p className="dec-hint">
          <Info size={16} aria-hidden="true" />
          <span>
            <Kbd>1</Kbd>–<Kbd>{question.options.length}</Kbd> seç · <Kbd>Enter</Kbd> ileri · <Kbd>Alt</Kbd>+<Kbd>←</Kbd> geri
          </span>
        </p>
        <div role="status" className="dec-pick">
          {answer === null && (
            <span className={tried ? 'dec-pick--alert' : 'f3-muted'}>
              {tried && <AlertTriangle size={16} aria-hidden="true" />} Bir seçenek seç.
            </span>
          )}
        </div>

        <div className="f3-actionbar f3-actionbar--sticky dec-nav">
          <Button icon={<ArrowLeft size={18} aria-hidden="true" />} onClick={back} aria-disabled={step === 0}>
            Geri
          </Button>
          <Button
            variant="primary"
            icon={isLast ? undefined : <ArrowRight size={18} aria-hidden="true" />}
            aria-disabled={answer === null}
            onClick={next}
          >
            {isLast ? 'Sonucu gör' : 'İleri'}
          </Button>
        </div>
        <div className="dec-restart">
          <button type="button" className="f3-link-btn" onClick={restart}>
            <RotateCcw size={16} aria-hidden="true" /> Baştan başla
          </button>
        </div>
      </div>
      <Toast toast={toast} onDismiss={dismiss} />
    </>
  );
}
