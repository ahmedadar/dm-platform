// Test modu (UX-SPEC §3.3): tek seçimli sorular, anında kayıt, açıklama paneli, sonuç ekranı.
import { useEffect, useMemo, useRef, useState, type RefObject } from 'react';
import { Link, useNavigate, useSearchParams } from 'react-router-dom';
import { CheckCircle2, Circle, XCircle } from 'lucide-react';
import { Button, Kbd, LinkButton, PageHeader, Radio, RadioGroup } from '../../components/ui';
import { levels } from '../../data';
import type { Level } from '../../data/types';
import { getQuizScores, saveQuizScore } from '../../lib/progress';
import type { QuizRecord } from './records';
import {
  LETTERS,
  checkAnswer,
  currentIndex,
  isComplete,
  resolveSession,
  selectAnswer,
  withFreshSession,
  type UrlMode,
} from './quizStore';

/** "4'ünü", "5'ini" — belirtme hâli ekli sayı (Türkçe ünlü uyumu). */
export function accusative(n: number): string {
  const table = ["0'ı", "1'ini", "2'sini", "3'ünü", "4'ünü", "5'ini", "6'sını", "7'sini", "8'ini", "9'unu", "10'unu"];
  return table[n] ?? `${n}'i`;
}

interface Props {
  level: Level;
  record: QuizRecord | null;
  setRecord: (next: QuizRecord | null) => void;
  urlMode: UrlMode;
}

export function QuizView({ level, record, setRecord, urlMode }: Props) {
  const navigate = useNavigate();
  const [, setParams] = useSearchParams();
  const levelNo = levels.findIndex((l) => l.id === level.id) + 1;

  const resolved = useMemo(() => resolveSession(record, urlMode, level), [record, urlMode, level]);

  // Oturum yoksa yaz; URL modunu oturuma göre düzelt; yanlış yoksa testten çık.
  const kind = resolved.kind;
  const persist = resolved.kind === 'session' && resolved.persist;
  const resolvedUrl = resolved.kind === 'session' ? resolved.urlMode : null;
  const resolvedRecord = resolved.kind === 'session' ? resolved.record : null;
  useEffect(() => {
    if (kind === 'exit') {
      setParams({}, { replace: true });
      return;
    }
    if (persist && resolvedRecord) setRecord(resolvedRecord);
    if (resolvedUrl && resolvedUrl !== urlMode) setParams({ test: resolvedUrl }, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kind, persist, resolvedUrl, urlMode]);

  const session = resolved.kind === 'session' ? resolved.session : null;
  const base = resolved.kind === 'session' ? resolved.record : null;

  const [viewIdx, setViewIdx] = useState(() => (session ? Math.min(currentIndex(session), session.qids.length - 1) : 0));
  const [viewingResult, setViewingResult] = useState(() => (session ? isComplete(session) : false));

  const headingRef = useRef<HTMLHeadingElement>(null);
  const feedbackRef = useRef<HTMLHeadingElement>(null);
  const resultRef = useRef<HTMLHeadingElement>(null);
  const focusTarget = useRef<'question' | 'feedback' | 'result' | null>(null);

  useEffect(() => {
    const t = focusTarget.current;
    focusTarget.current = null;
    if (t === 'question') headingRef.current?.focus();
    else if (t === 'feedback') feedbackRef.current?.focus();
    else if (t === 'result') resultRef.current?.focus();
  });

  const q = session ? level.quiz.find((x) => x.id === session.qids[viewIdx]) : undefined;
  const selected = q && session ? session.answers[q.id] : undefined;
  const isChecked = !!(q && session?.checked.includes(q.id));
  const hasSelection = selected !== undefined;
  const isLast = !!session && viewIdx >= session.qids.length - 1;

  const select = (index: number) => {
    if (!base || !q || isChecked) return;
    setRecord(selectAnswer(base, q.id, index));
  };

  const check = () => {
    if (!base || !q || isChecked || !hasSelection) return;
    const prevBest = getQuizScores()[level.id]?.best ?? 0;
    const out = checkAnswer(base, level, q.id, prevBest);
    setRecord(out.record);
    if (out.completedFull) saveQuizScore(level.id, out.completedFull.score, out.completedFull.total);
    focusTarget.current = 'feedback';
  };

  const next = () => {
    if (!session) return;
    if (isLast) {
      setViewingResult(true);
      focusTarget.current = 'result';
    } else {
      setViewIdx(viewIdx + 1);
      focusTarget.current = 'question';
    }
  };

  const primary = () => (isChecked ? next() : check());

  const startFresh = (mode: 'full' | 'wrong') => {
    const fresh = withFreshSession(base ?? record, level, mode);
    if (!fresh) return;
    setRecord(fresh);
    setViewIdx(0);
    setViewingResult(false);
    focusTarget.current = 'question';
    setParams({ test: mode === 'full' ? '1' : 'wrong' });
  };

  // Klavye: 1–4 / A–D seçer, Enter kontrol/sonraki. Esc testten çıkarmaz.
  const keyRef = useRef({ select, primary, isChecked, viewingResult });
  keyRef.current = { select, primary, isChecked, viewingResult };
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      const t = e.target as HTMLElement | null;
      const tag = t?.tagName;
      if (tag === 'TEXTAREA' || tag === 'SELECT' || t?.isContentEditable) return;
      if (tag === 'INPUT' && (t as HTMLInputElement).type !== 'radio') return;
      const cur = keyRef.current;
      if (cur.viewingResult) return;
      if (!cur.isChecked) {
        const k = e.key.toLowerCase();
        const i = '1234'.indexOf(k) !== -1 ? '1234'.indexOf(k) : 'abcd'.indexOf(k);
        if (k.length === 1 && i !== -1) {
          e.preventDefault();
          cur.select(i);
          return;
        }
      }
      if (e.key === 'Enter') {
        if (tag === 'BUTTON' || tag === 'A' || tag === 'SUMMARY') return; // yerel etkinleştirme
        e.preventDefault();
        cur.primary();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  if (!session || !base) return null;

  const exit = () => navigate(`/ogren/${level.id}`, { replace: true });

  // ---- Sonuç ----
  if (viewingResult && session.result && isComplete(session)) {
    const nextLevel = levels[levelNo] as Level | undefined;
    return (
      <ResultView
        level={level}
        levelNo={levelNo}
        record={base}
        headingRef={resultRef}
        nextLevel={nextLevel}
        onRetryWrong={() => startFresh('wrong')}
        onRetake={() => startFresh('full')}
      />
    );
  }

  if (!q) return null;

  const total = session.qids.length;
  const correct = isChecked && selected === q.correctIndex;
  const pickHintId = 'quiz-pick-hint';

  return (
    <div className="quiz">
      <PageHeader
        title={`Seviye ${levelNo} testi`}
        actions={
          <Button variant="ghost" size="sm" onClick={exit}>
            Testten çık
          </Button>
        }
      />
      <p className="quiz-note">Yanıtların kayıtlı; kaldığın yerden devam edersin.</p>

      <div className="quiz-progress">
        <h2 className="quiz-progress__title" ref={headingRef} tabIndex={-1}>
          {session.mode === 'wrong' ? 'Yanlışları tekrar et · ' : ''}Soru {viewIdx + 1}/{total}
        </h2>
        <ol className="quiz-segments">
          {session.qids.map((id, i) => {
            const done = session.checked.includes(id);
            const ok = done && session.answers[id] === level.quiz.find((x) => x.id === id)?.correctIndex;
            const label = done ? (ok ? 'doğru' : 'yanlış') : i === viewIdx ? 'şu anki' : 'bekliyor';
            return (
              <li key={id} className="quiz-seg" aria-label={`Soru ${i + 1}: ${label}`} aria-current={i === viewIdx ? 'step' : undefined}>
                {done ? (
                  ok ? <CheckCircle2 size={22} aria-hidden="true" className="quiz-seg--ok" /> : <XCircle size={22} aria-hidden="true" className="quiz-seg--bad" />
                ) : i === viewIdx ? (
                  <Circle size={22} aria-hidden="true" fill="currentColor" className="quiz-seg--now" />
                ) : (
                  <Circle size={22} aria-hidden="true" className="quiz-seg--wait" />
                )}
              </li>
            );
          })}
        </ol>
      </div>

      <div className="quiz-body" key={q.id}>
        <RadioGroup legend={<span className="quiz-prompt">{q.prompt}</span>}>
          {q.options.map((opt, i) => {
            const isSel = selected === i;
            const isRight = i === q.correctIndex;
            const state = isChecked ? (isRight ? 'correct' : isSel ? 'wrong' : 'idle') : isSel ? 'selected' : 'idle';
            return (
              <Radio
                key={i}
                name={`quiz-${q.id}`}
                value={i}
                checked={isSel}
                disabled={isChecked}
                onChange={() => select(i)}
                className={`quiz-opt quiz-opt--${state}`}
                label={
                  <>
                    <span className="quiz-opt__row">
                      <span className="quiz-opt__letter">{LETTERS[i]}</span>
                      <span className="quiz-opt__text">{opt}</span>
                    </span>
                    {isChecked && (isSel || isRight) && (
                      <span className="quiz-opt__marks">
                        {isSel && (
                          <span className="quiz-opt__mark">
                            {isRight ? <CheckCircle2 size={16} aria-hidden="true" /> : <XCircle size={16} aria-hidden="true" />}
                            Senin cevabın
                          </span>
                        )}
                        {isRight && (
                          <span className="quiz-opt__mark quiz-opt__mark--ok">
                            <CheckCircle2 size={16} aria-hidden="true" />
                            Doğru cevap
                          </span>
                        )}
                      </span>
                    )}
                  </>
                }
              />
            );
          })}
        </RadioGroup>

        <div className="quiz-live" aria-live="polite">
          {isChecked && (
            <section className={`quiz-feedback ${correct ? 'quiz-feedback--ok' : 'quiz-feedback--bad'}`}>
              <h3 className="quiz-feedback__title" ref={feedbackRef} tabIndex={-1}>
                {correct ? <CheckCircle2 size={20} aria-hidden="true" /> : <XCircle size={20} aria-hidden="true" />}
                {correct ? 'Doğru' : `Yanlış — doğru cevap: ${LETTERS[q.correctIndex]}`}
              </h3>
              <p className="quiz-feedback__text">{q.explanation}</p>
            </section>
          )}
        </div>
      </div>

      <div className="quiz-actions">
        {!isChecked && !hasSelection && (
          <p className="quiz-hint" id={pickHintId}>
            Bir seçenek seç.
          </p>
        )}
        <Button
          variant="primary"
          aria-disabled={!isChecked && !hasSelection ? true : undefined}
          aria-describedby={!isChecked && !hasSelection ? pickHintId : undefined}
          onClick={primary}
        >
          {isChecked ? (isLast ? 'Sonucu gör' : 'Sonraki soru') : 'Kontrol et'}
        </Button>
        <p className="quiz-keys" aria-hidden="true">
          <Kbd>1</Kbd>–<Kbd>4</Kbd> / <Kbd>A</Kbd>–<Kbd>D</Kbd> seçer · <Kbd>Enter</Kbd> {isChecked ? 'ilerler' : 'kontrol eder'}
        </p>
      </div>
    </div>
  );
}

interface ResultProps {
  level: Level;
  levelNo: number;
  record: QuizRecord;
  headingRef: RefObject<HTMLHeadingElement>;
  nextLevel: Level | undefined;
  onRetryWrong: () => void;
  onRetake: () => void;
}

function ResultView({ level, levelNo, record, headingRef, nextLevel, onRetryWrong, onRetake }: ResultProps) {
  const s = record.session!;
  const r = s.result!;
  const wrongLeft = record.lastWrongIds.length;
  const isFull = s.mode === 'full';

  // Sonuç ekranı açıldığında başlığa odak
  useEffect(() => {
    headingRef.current?.focus();
  }, [headingRef]);

  const title = isFull
    ? `${r.total} sorudan ${accusative(r.score)} doğru yanıtladın.`
    : `${s.qids.length} yanlıştan ${accusative(r.fixed ?? 0)} düzelttin.`;

  const scoreLine = isFull
    ? r.isNewBest
      ? `Yeni en iyi skorun: ${r.score}/5.`
      : `En iyi skorun ${r.prevBest}/5 olarak kaldı.`
    : 'Bu tekrar en iyi skorunu değiştirmez.';

  return (
    <div className="quiz quiz-result">
      <PageHeader title={`Seviye ${levelNo} testi`} />
      <h2 className="quiz-result__title" ref={headingRef} tabIndex={-1} aria-live="polite">
        {title}
      </h2>
      <p className="quiz-result__line">{scoreLine}</p>
      {isFull && r.score === 5 && <p className="quiz-result__line">Beşte beş. Bu seviyeyi tamamladın.</p>}

      <h3 className="quiz-result__list-title">Soru soru sonuç</h3>
      <ol className="quiz-result__list">
        {s.qids.map((id, i) => {
          const qq = level.quiz.find((x) => x.id === id);
          if (!qq) return null;
          const mine = s.answers[id];
          const ok = mine === qq.correctIndex;
          return (
            <li key={id}>
              <details className="quiz-result__item">
                <summary>
                  {ok ? <CheckCircle2 size={20} aria-hidden="true" className="quiz-seg--ok" /> : <XCircle size={20} aria-hidden="true" className="quiz-seg--bad" />}
                  <span className="quiz-result__state">{ok ? 'Doğru' : 'Yanlış'}</span>
                  <span className="quiz-result__q">
                    <span className="sr-only">Soru {i + 1}: </span>
                    {qq.prompt}
                  </span>
                </summary>
                <div className="quiz-result__detail">
                  {!ok && mine !== undefined && (
                    <p>
                      <strong>Senin cevabın:</strong> {LETTERS[mine]}. {qq.options[mine]}
                    </p>
                  )}
                  <p>
                    <strong>Doğru cevap:</strong> {LETTERS[qq.correctIndex]}. {qq.options[qq.correctIndex]}
                  </p>
                  <p>{qq.explanation}</p>
                </div>
              </details>
            </li>
          );
        })}
      </ol>

      <div className="quiz-result__actions">
        {wrongLeft > 0 ? (
          <Button variant="primary" onClick={onRetryWrong}>
            Yanlışları tekrar et ({wrongLeft})
          </Button>
        ) : nextLevel ? (
          <LinkButton to={`/ogren/${nextLevel.id}`} variant="primary">
            Sıradaki seviyeye geç
          </LinkButton>
        ) : (
          <LinkButton to="/ogren" variant="primary">
            Öğrenme yoluna dön
          </LinkButton>
        )}
        <Button variant="secondary" onClick={onRetake}>
          Testi yeniden çöz
        </Button>
        <Link to={`/ogren/${level.id}`} className="quiz-result__back">
          Seviyeye dön
        </Link>
      </div>
    </div>
  );
}
