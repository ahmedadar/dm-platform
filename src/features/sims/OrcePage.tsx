import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, ArrowRight, CheckCircle2, Circle, ExternalLink, LogOut, MessageSquareQuote, RotateCcw, XCircle } from 'lucide-react';
import { Button, EmptyState, Kbd, LinkButton, PageHeader } from '../../components/ui';
import { competencies } from '../../data/competencies';
import { orceItems } from '../../data/sims';
import { getCompetency } from '../../data';
import { saveSimScore } from '../../lib/progress';
import { useLocalStorage } from '../../lib/useLocalStorage';
import { Notice, StatusPill, isActivatable, isTypingTarget } from '../tools/shared';
import {
  KIND_LABEL,
  ORCE_SESSION_SIZE,
  buildOptionIds,
  completedCount,
  createSession,
  evaluateSession,
  excerpt,
  isNoteComplete,
  noteResult,
  type Kind,
  type OrceStore,
} from './orceLogic';
import './OrcePage.css';

const LEAD =
  'ORCE: Gözlemle–Kaydet–Sınıflandır–Değerlendir (Observe–Record–Classify–Evaluate). Her notu önce türüne, sonra yetkinliğe ayır.';

const compName = (id?: string) => (id ? getCompetency(id)?.name ?? id : '');

export default function OrcePage() {
  const [store, setStore] = useLocalStorage<OrceStore>('orce', {});
  const [view, setView] = useState<'auto' | 'intro'>('auto');
  const feedbackRef = useRef<HTMLDivElement>(null);
  const noteRef = useRef<HTMLDivElement>(null);
  const summaryRef = useRef<HTMLHeadingElement>(null);

  const session = store.session;
  const enoughNotes =
    orceItems.filter((i) => i.kind === 'gozlem').length >= 5 && orceItems.filter((i) => i.kind === 'yorum').length >= 5;

  const patch = useCallback(
    (fn: (s: OrceStore) => OrceStore) => setStore((prev) => fn(prev ?? {})),
    [setStore],
  );

  const stage: 'intro' | 'play' | 'summary' =
    view === 'intro' || !session ? 'intro' : session.finished ? 'summary' : 'play';

  const startSession = (ids?: string[]) => {
    const seed = (Date.now() ^ Math.floor(Math.random() * 0xffffffff)) >>> 0;
    const s = createSession(orceItems, seed, ids);
    if (!s) return;
    patch((prev) => ({ ...prev, session: s }));
    setView('auto');
  };

  // ---- Giriş ---------------------------------------------------------------
  if (stage === 'intro') {
    const resumable = session && !session.finished;
    const done = session ? completedCount(session, orceItems) : 0;
    return (
      <>
        <PageHeader title="ORCE Stüdyosu" lead={LEAD} />
        {!enoughNotes ? (
          <EmptyState
            icon={<AlertTriangle size={28} />}
            title="Bu oturum için yeterli not yok."
            description="Not havuzu en az 5 gözlem ve 5 yorum içermeli."
          />
        ) : (
          <div className="orce-card">
            <p className="orce-intro">
              Her oturumda 10 not gelir: 5 gözlem, 5 yorum, karışık sırada. Önce notun gözlem mi yorum mu olduğunu
              seç. Gözlemse hangi yetkinliğin kanıtı olduğunu da belirle. Her seçimden sonra açıklamayı hemen görürsün.
            </p>
            <div className="f3-actionbar f3-actionbar--sticky">
              {resumable ? (
                <>
                  <Button variant="primary" icon={<ArrowRight size={18} aria-hidden="true" />} onClick={() => setView('auto')}>
                    {`Devam et (${Math.min(done + 1, session.order.length)}/${session.order.length})`}
                  </Button>
                  <Button icon={<RotateCcw size={18} aria-hidden="true" />} onClick={() => startSession()}>
                    Yeni oturum
                  </Button>
                </>
              ) : (
                <Button variant="primary" icon={<ArrowRight size={18} aria-hidden="true" />} onClick={() => startSession()}>
                  {`Oturumu başlat (${ORCE_SESSION_SIZE} not)`}
                </Button>
              )}
            </div>
          </div>
        )}
      </>
    );
  }

  if (!session) return null;

  if (stage === 'summary') {
    return (
      <SummaryView
        session={session}
        headingRef={summaryRef}
        onRetryWrong={(ids) => startSession(ids)}
        onNew={() => startSession()}
      />
    );
  }

  return (
    <PlayView
      session={session}
      store={store}
      patch={patch}
      onExit={() => setView('intro')}
      feedbackRef={feedbackRef}
      noteRef={noteRef}
    />
  );
}

// ===========================================================================
// Not ekranı
// ===========================================================================

interface PlayProps {
  session: NonNullable<OrceStore['session']>;
  store: OrceStore;
  patch: (fn: (s: OrceStore) => OrceStore) => void;
  onExit: () => void;
  feedbackRef: React.RefObject<HTMLDivElement>;
  noteRef: React.RefObject<HTMLDivElement>;
}

function PlayView({ session, patch, onExit, feedbackRef, noteRef }: PlayProps) {
  const n = session.order.length;
  const item = orceItems.find((i) => i.id === session.order[session.idx]);
  const answer = session.answers[item?.id ?? ''];
  const isGozlem = item?.kind === 'gozlem';
  const step1Done = !!answer?.kind;
  const step2Done = answer?.comp !== undefined;
  const complete = item ? isNoteComplete(item, answer) : false;
  const isLast = session.idx >= n - 1;
  const optionIds = useMemo(() => (item ? buildOptionIds(item, competencies) : []), [item]);
  const [focusTick, setFocusTick] = useState(0);

  // Cevap sonrası odak geri bildirim alanına (K9)
  useEffect(() => {
    if (focusTick > 0) feedbackRef.current?.focus();
  }, [focusTick, feedbackRef]);

  // Not değişince not kutusuna odak
  const firstIdx = useRef(session.idx);
  useEffect(() => {
    if (firstIdx.current === session.idx) return;
    noteRef.current?.focus();
  }, [session.idx, noteRef]);

  const setAnswer = useCallback(
    (part: { kind?: Kind; comp?: string }) => {
      if (!item) return;
      patch((prev) => {
        const s = prev.session;
        if (!s) return prev;
        const cur = s.answers[item.id] ?? {};
        return { ...prev, session: { ...s, answers: { ...s.answers, [item.id]: { ...cur, ...part } } } };
      });
      setFocusTick((t) => t + 1);
    },
    [item, patch],
  );

  const chooseKind = useCallback(
    (kind: Kind) => {
      if (step1Done) return;
      setAnswer({ kind });
    },
    [setAnswer, step1Done],
  );

  const chooseComp = useCallback(
    (id: string) => {
      if (!isGozlem || !step1Done || step2Done) return;
      setAnswer({ comp: id });
    },
    [isGozlem, setAnswer, step1Done, step2Done],
  );

  const goNext = useCallback(() => {
    if (!complete) return;
    if (isLast) {
      patch((prev) => {
        const s = prev.session;
        if (!s) return prev;
        const ev = evaluateSession(s.order, s.answers, orceItems);
        if (!s.scoreSaved) saveSimScore('orce', ev.accuracyPct);
        return {
          ...prev,
          session: { ...s, finished: true, scoreSaved: true },
          last: {
            at: new Date().toISOString(),
            total: ev.total,
            step1Correct: ev.step1Correct,
            step2Correct: ev.step2Correct,
            step2Total: ev.step2Total,
            accuracyPct: ev.accuracyPct,
          },
        };
      });
    } else {
      patch((prev) => (prev.session ? { ...prev, session: { ...prev.session, idx: prev.session.idx + 1 } } : prev));
    }
  }, [complete, isLast, patch]);

  // Klavye: G/Y/1/2 (adım 1), 1–4 (adım 2), Enter sonraki
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || isTypingTarget(e.target)) return;
      const k = e.key.toLowerCase();
      if (!step1Done) {
        if (k === 'g' || k === '1') {
          e.preventDefault();
          chooseKind('gozlem');
        } else if (k === 'y' || k === '2') {
          e.preventDefault();
          chooseKind('yorum');
        }
        return;
      }
      if (isGozlem && !step2Done && /^[1-4]$/.test(k)) {
        const id = optionIds[Number(k) - 1];
        if (id) {
          e.preventDefault();
          chooseComp(id);
        }
        return;
      }
      if (k === 'enter' && complete && !isActivatable(e.target)) {
        e.preventDefault();
        goNext();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [step1Done, step2Done, isGozlem, complete, optionIds, chooseKind, chooseComp, goNext]);

  if (!item) {
    return (
      <>
        <PageHeader title="ORCE Stüdyosu" lead={LEAD} />
        <EmptyState title="Bu oturum için yeterli not yok." action={<Button onClick={onExit}>Girişe dön</Button>} />
      </>
    );
  }

  const kindOk = answer?.kind === item.kind;
  const compOk = answer?.comp === item.competencyId;

  return (
    <>
      <PageHeader title="ORCE Stüdyosu" lead={LEAD} />
      <div className="orce-card">
        <div className="orce-top">
          <p className="orce-count tabular-nums" aria-live="polite">{`Not ${session.idx + 1}/${n}`}</p>
          <Button variant="ghost" size="sm" icon={<LogOut size={16} aria-hidden="true" />} onClick={onExit}>
            Oturumdan çık
          </Button>
        </div>
        <ol className="orce-segments" aria-label="Oturum ilerlemesi">
          {session.order.map((id, i) => {
            const it = orceItems.find((x) => x.id === id);
            const r = it ? noteResult(it, session.answers[id]) : 'bekliyor';
            const current = i === session.idx;
            const label =
              r === 'dogru' ? 'doğru' : r === 'yanlis' ? 'yanlış' : current ? 'şu anki not' : 'bekliyor';
            return (
              <li
                key={id}
                className={`orce-seg orce-seg--${r}${current ? ' orce-seg--current' : ''}`}
                aria-current={current ? 'step' : undefined}
              >
                {r === 'dogru' ? (
                  <CheckCircle2 size={16} aria-hidden="true" />
                ) : r === 'yanlis' ? (
                  <XCircle size={16} aria-hidden="true" />
                ) : (
                  <Circle size={16} aria-hidden="true" />
                )}
                <span className="sr-only">{`Not ${i + 1}: ${label}`}</span>
              </li>
            );
          })}
        </ol>

        <div className="orce-note" tabIndex={-1} ref={noteRef}>
          <MessageSquareQuote size={20} aria-hidden="true" />
          <blockquote>{item.text}</blockquote>
        </div>

        <section aria-labelledby="orce-s1" className="orce-step">
          <h2 id="orce-s1" className="orce-step__title">Bu not gözlem mi, yorum mu?</h2>
          <div className="orce-choices" role="group" aria-labelledby="orce-s1">
            {(['gozlem', 'yorum'] as Kind[]).map((k, i) => {
              const picked = answer?.kind === k;
              const isRight = step1Done && k === item.kind;
              return (
                <button
                  key={k}
                  type="button"
                  className={`orce-choice${picked ? ' orce-choice--picked' : ''}${step1Done && isRight ? ' orce-choice--right' : ''}${picked && !isRight ? ' orce-choice--wrong' : ''}`}
                  aria-pressed={picked}
                  aria-disabled={step1Done}
                  onClick={() => chooseKind(k)}
                >
                  <span className="orce-choice__head">
                    <Kbd>{i + 1}</Kbd>
                    <strong>{k === 'gozlem' ? 'Gözlem' : 'Yorum'}</strong>
                    {step1Done && picked && (isRight ? <CheckCircle2 size={18} aria-hidden="true" /> : <XCircle size={18} aria-hidden="true" />)}
                  </span>
                  <span className="orce-choice__hint">
                    {k === 'gozlem' ? 'Ham davranış: ne dedi, ne yaptı.' : 'Etiket ya da çıkarım: “agresif”, “kendine güvenli”.'}
                  </span>
                </button>
              );
            })}
          </div>
          {!step1Done && (
            <p className="orce-keys"><Kbd>G</Kbd> / <Kbd>Y</Kbd> ya da <Kbd>1</Kbd> / <Kbd>2</Kbd></p>
          )}
        </section>

        <div ref={feedbackRef} tabIndex={-1} className="orce-feedback" aria-live="polite">
          {step1Done && (
            <div className={`orce-fb ${kindOk ? 'orce-fb--ok' : 'orce-fb--bad'}`}>
              <p className="orce-fb__title">
                {kindOk ? <CheckCircle2 size={18} aria-hidden="true" /> : <XCircle size={18} aria-hidden="true" />}
                <span>{kindOk ? `Doğru: bu bir ${KIND_LABEL[item.kind]}.` : `Yanlış: bu bir ${KIND_LABEL[item.kind]}.`}</span>
              </p>
              <p className="orce-fb__why">{item.why}</p>
            </div>
          )}
          {step1Done && !isGozlem && (
            <Notice tone="info" icon={<AlertTriangle size={18} />}>
              <p>Yorumlar yetkinliğe atanmaz. Ham davranışa çevir.</p>
            </Notice>
          )}
          {step2Done && isGozlem && (
            <div className={`orce-fb ${compOk ? 'orce-fb--ok' : 'orce-fb--bad'}`}>
              <p className="orce-fb__title">
                {compOk ? <CheckCircle2 size={18} aria-hidden="true" /> : <XCircle size={18} aria-hidden="true" />}
                <span>
                  {compOk ? `Doğru: ${compName(item.competencyId)}.` : `Yanlış: doğru yetkinlik ${compName(item.competencyId)}.`}
                </span>
              </p>
              {item.competencyId && (
                <LinkButton variant="ghost" size="sm" to={`/yetkinlikler/${item.competencyId}`} icon={<ExternalLink size={16} aria-hidden="true" />}>
                  Yetkinliği incele
                </LinkButton>
              )}
            </div>
          )}
        </div>

        {step1Done && isGozlem && (
          <section aria-labelledby="orce-s2" className="orce-step">
            <h2 id="orce-s2" className="orce-step__title">Hangi yetkinliğin kanıtı?</h2>
            <div className="orce-options" role="group" aria-labelledby="orce-s2">
              {optionIds.map((id, i) => {
                const picked = answer?.comp === id;
                const right = step2Done && id === item.competencyId;
                return (
                  <button
                    key={id}
                    type="button"
                    className={`orce-choice orce-choice--comp${picked ? ' orce-choice--picked' : ''}${right ? ' orce-choice--right' : ''}${picked && !right ? ' orce-choice--wrong' : ''}`}
                    aria-pressed={picked}
                    aria-disabled={step2Done}
                    onClick={() => chooseComp(id)}
                  >
                    <span className="orce-choice__head">
                      <Kbd>{i + 1}</Kbd>
                      <strong>{compName(id)}</strong>
                      {step2Done && right && <CheckCircle2 size={18} aria-hidden="true" />}
                      {step2Done && picked && !right && <XCircle size={18} aria-hidden="true" />}
                    </span>
                  </button>
                );
              })}
            </div>
            {!step2Done && <p className="orce-keys"><Kbd>1</Kbd>–<Kbd>4</Kbd></p>}
          </section>
        )}

        <div className="f3-actionbar f3-actionbar--sticky orce-next">
          {complete ? (
            <Button variant="primary" icon={<ArrowRight size={18} aria-hidden="true" />} onClick={goNext}>
              {isLast ? 'Özeti gör' : 'Sonraki not'}
            </Button>
          ) : (
            <Button variant="primary" aria-disabled="true" icon={<ArrowRight size={18} aria-hidden="true" />}>
              Sonraki not
            </Button>
          )}
        </div>
      </div>
    </>
  );
}

// ===========================================================================
// Özet
// ===========================================================================

function SummaryView({
  session,
  headingRef,
  onRetryWrong,
  onNew,
}: {
  session: NonNullable<OrceStore['session']>;
  headingRef: React.RefObject<HTMLHeadingElement>;
  onRetryWrong: (ids: string[]) => void;
  onNew: () => void;
}) {
  const ev = useMemo(() => evaluateSession(session.order, session.answers, orceItems), [session]);
  const [showAll, setShowAll] = useState(false);
  useEffect(() => {
    headingRef.current?.focus();
  }, [headingRef]);

  const wrongItems = ev.wrongIds
    .map((id) => orceItems.find((i) => i.id === id))
    .filter((i): i is NonNullable<typeof i> => !!i);
  const shown = showAll ? wrongItems : wrongItems.slice(0, 4);

  const dirLabel = (d: 'yorum-gozlem' | 'gozlem-yorum') => (d === 'yorum-gozlem' ? 'Yorumu gözlem sandın' : 'Gözlemi yorum sandın');

  return (
    <>
      <PageHeader title="ORCE Stüdyosu" lead={LEAD} />
      <div className="orce-card">
        <h2 className="orce-sum__title" tabIndex={-1} ref={headingRef}>
          {`${ev.total} nottan ${ev.step1Correct}'ini doğru sınıfladın.`}
        </h2>
        <ul className="orce-sum__lines">
          <li>
            {ev.step1Correct === ev.total ? <CheckCircle2 size={18} aria-hidden="true" /> : <AlertTriangle size={18} aria-hidden="true" />}
            <span className="tabular-nums">{`Gözlem/yorum ayrımı: ${ev.step1Correct}/${ev.total}`}</span>
          </li>
          <li>
            {ev.step2Correct === ev.step2Total ? <CheckCircle2 size={18} aria-hidden="true" /> : <AlertTriangle size={18} aria-hidden="true" />}
            <span className="tabular-nums">{`Yetkinlik ataması: ${ev.step2Correct}/${ev.step2Total}`}</span>
          </li>
        </ul>

        <section aria-labelledby="orce-conf" className="orce-conf">
          <h3 id="orce-conf" className="orce-h3">En çok karıştırdığın</h3>
          {ev.patterns.length === 0 ? (
            <p className="orce-conf__none">
              {ev.perfect ? <CheckCircle2 size={18} aria-hidden="true" /> : <AlertTriangle size={18} aria-hidden="true" />}
              <span>{ev.perfect ? 'Hatasız oturum.' : 'Belirgin bir karışıklık örüntün yok.'}</span>
            </p>
          ) : (
            <ul className="orce-conf__list">
              {ev.patterns.map((p) => {
                const ex = orceItems.find((i) => i.id === p.exampleId);
                return (
                  <li key={p.type === 'direction' ? p.direction : `${p.correctId}>${p.chosenId}`}>
                    <p className="orce-conf__head">
                      <AlertTriangle size={18} aria-hidden="true" />
                      <strong>
                        {p.type === 'direction'
                          ? `${dirLabel(p.direction)}: ${p.count} kez`
                          : `Çoğunlukla ${compName(p.correctId)} yerine ${compName(p.chosenId)} seçtin: ${p.count} kez`}
                      </strong>
                    </p>
                    {ex && (
                      <>
                        <p className="orce-conf__quote">{`“${excerpt(ex.text)}”`}</p>
                        <p className="orce-conf__why">{ex.why}</p>
                      </>
                    )}
                  </li>
                );
              })}
            </ul>
          )}
          <LinkButton variant="ghost" size="sm" to="/sablonlar/orce-formu" icon={<ExternalLink size={16} aria-hidden="true" />}>
            ORCE formunu aç (Şablon 3)
          </LinkButton>
        </section>

        {wrongItems.length > 0 && (
          <section aria-labelledby="orce-missed" className="orce-missed">
            <h3 id="orce-missed" className="orce-h3">Yanlış sınıflanan notlar</h3>
            <ul className="orce-missed__list">
              {shown.map((it) => {
                const a = session.answers[it.id];
                return (
                  <li key={it.id}>
                    <p className="orce-conf__quote">{`“${excerpt(it.text, 180)}”`}</p>
                    <p className="orce-missed__meta">
                      <StatusPill tone="danger" icon={<XCircle size={14} />}>
                        {a?.kind !== it.kind
                          ? `Bu bir ${KIND_LABEL[it.kind]}`
                          : `Doğru yetkinlik: ${compName(it.competencyId)}`}
                      </StatusPill>
                    </p>
                  </li>
                );
              })}
            </ul>
            {wrongItems.length > 4 && (
              <button type="button" className="f3-link-btn" aria-expanded={showAll} onClick={() => setShowAll((v) => !v)}>
                {showAll ? 'Daha az göster' : `Tümü (${wrongItems.length})`}
              </button>
            )}
          </section>
        )}

        <div className="f3-actionbar f3-actionbar--sticky">
          {wrongItems.length > 0 ? (
            <Button variant="primary" icon={<RotateCcw size={18} aria-hidden="true" />} onClick={() => onRetryWrong(ev.wrongIds)}>
              {`Yanlışları tekrar et (${ev.wrongIds.length})`}
            </Button>
          ) : (
            <Button variant="primary" icon={<RotateCcw size={18} aria-hidden="true" />} onClick={onNew}>
              Yeni oturum
            </Button>
          )}
          <LinkButton to="/pratik/bars" icon={<ArrowRight size={18} aria-hidden="true" />}>
            BARS Arenası&apos;na geç
          </LinkButton>
          {wrongItems.length > 0 && (
            <button type="button" className="f3-link-btn" onClick={onNew}>
              Yeni oturum
            </button>
          )}
        </div>
      </div>
    </>
  );
}
