import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  Circle,
  CircleDot,
  Eye,
  EyeOff,
  LogOut,
  Minus,
  OctagonX,
  RotateCcw,
} from 'lucide-react';
import { Button, Card, EmptyState, Kbd, LinkButton, PageHeader, Radio, RadioGroup } from '../../components/ui';
import { barsCases } from '../../data/sims';
import { getCompetency, getExercise } from '../../data';
import { saveSimScore } from '../../lib/progress';
import { useLocalStorage } from '../../lib/useLocalStorage';
import { exLabel } from '../tools/matrixLogic';
import { Notice, StatusPill, isActivatable, isTypingTarget } from '../tools/shared';
import {
  BARS_CASE_COUNT,
  centralTendency,
  classifyBias,
  createBarsSession,
  diffInfo,
  diffLabel,
  directionText,
  exactCount,
  formatDecimal,
  meanAbs,
  meanSigned,
  rowsFor,
  trapsFallen,
  validCases,
  worstCompetencyId,
  type BarsRow,
  type BarsStore,
  type DiffInfo,
} from './barsLogic';
import { usePrefs } from './prefs';
import './BarsPage.css';

const LEAD =
  'Kanıt paketini oku, Davranışa Dayalı Çıpalı Ölçek (Behaviorally Anchored Rating Scale, BARS) ile 1–5 puan ver. Uzman puanı, sen puanı kilitledikten sonra açılır.';

function DiffPill({ info }: { info: DiffInfo }) {
  if (info.level === 'same') return <StatusPill tone="success" icon={<CheckCircle2 size={16} />}>{diffLabel(0)}</StatusPill>;
  if (info.level === 'near') return <StatusPill tone="warning" icon={<AlertTriangle size={16} />}>{diffLabel(1)}</StatusPill>;
  return <StatusPill tone="danger" icon={<OctagonX size={16} />}>{diffLabel(info.abs)}</StatusPill>;
}

const compName = (id: string) => getCompetency(id)?.name ?? id;

export default function BarsPage() {
  const [store, setStore] = useLocalStorage<BarsStore>('bars', {});
  const [prefs, updatePrefs] = usePrefs();
  const [params] = useSearchParams();
  const [view, setView] = useState<'auto' | 'intro' | 'profile'>('auto');

  const cases = useMemo(() => validCases(barsCases), []);
  const enough = cases.length >= BARS_CASE_COUNT;
  const session = store.session;

  const patch = useCallback((fn: (s: BarsStore) => BarsStore) => setStore((prev) => ({ ...fn(prev ?? {}), updatedAt: new Date().toISOString() })), [setStore]);

  const start = () => {
    patch((prev) => ({ ...prev, session: createBarsSession(cases, params.get('yetkinlik')) }));
    setView('auto');
  };

  const stage: 'intro' | 'play' | 'profile' =
    !session || view === 'intro' ? 'intro' : session.finished || view === 'profile' ? 'profile' : 'play';

  if (stage === 'intro') {
    const resumable = session && !session.finished;
    const comparedN = session?.compared.length ?? 0;
    return (
      <>
        <PageHeader title="BARS Arenası" lead={LEAD} />
        {!enough ? (
          <EmptyState icon={<AlertTriangle size={28} />} title="Bu arena için yeterli vaka yok." description="En az 6 geçerli vaka gerekir." />
        ) : (
          <Card>
            <div className="bars-intro">
              <p>
                6 kısa vaka gelir. Her vakada ORCE kanıtını oku, davranışa uyan BARS basamağını seç ve uzmanla
                karşılaştır. Sonunda hoşgörü, katılık ve merkezi eğilim açısından yanlılık profilini görürsün.
              </p>
              <div className="f3-actionbar f3-actionbar--sticky">
                {resumable ? (
                  <>
                    <Button variant="primary" icon={<ArrowRight size={18} aria-hidden="true" />} onClick={() => setView('auto')}>
                      {`Devam et (${Math.min(session.idx + 1, session.order.length)}/${session.order.length})`}
                    </Button>
                    <Button icon={<RotateCcw size={18} aria-hidden="true" />} onClick={start}>
                      Yeniden başla
                    </Button>
                  </>
                ) : (
                  <Button variant="primary" icon={<ArrowRight size={18} aria-hidden="true" />} onClick={start}>
                    {`Başla (${BARS_CASE_COUNT} vaka)`}
                  </Button>
                )}
              </div>
              {resumable && comparedN > 0 && (
                <button type="button" className="f3-link-btn" onClick={() => setView('profile')}>
                  {`Geçici profili gör (${comparedN}/${session.order.length})`}
                </button>
              )}
            </div>
          </Card>
        )}
      </>
    );
  }

  if (!session) return null;

  if (stage === 'profile') {
    return (
      <ProfileView
        session={session}
        cases={cases}
        onRetry={start}
        onResume={() => setView('auto')}
      />
    );
  }

  return (
    <PlayView
      session={session}
      cases={cases}
      anchors={prefs.anchors}
      onToggleAnchors={() => updatePrefs({ anchors: !prefs.anchors })}
      patch={patch}
      onExit={() => setView('intro')}
    />
  );
}

// ===========================================================================
// Vaka ekranı
// ===========================================================================

interface PlayProps {
  session: NonNullable<BarsStore['session']>;
  cases: ReturnType<typeof validCases>;
  anchors: boolean;
  onToggleAnchors: () => void;
  patch: (fn: (s: BarsStore) => BarsStore) => void;
  onExit: () => void;
}

function PlayView({ session, cases, anchors, onToggleAnchors, patch, onExit }: PlayProps) {
  const n = session.order.length;
  const c = cases.find((x) => x.id === session.order[session.idx]);
  const competency = c ? getCompetency(c.competencyId) : undefined;
  const exercise = c ? getExercise(c.exerciseId) : undefined;
  const score = c ? session.scores[c.id] : undefined;
  const compared = !!c && session.compared.includes(c.id);
  const isLast = session.idx >= n - 1;

  const resultRef = useRef<HTMLHeadingElement>(null);
  const caseRef = useRef<HTMLHeadingElement>(null);
  const [compareTick, setCompareTick] = useState(0);
  const firstIdx = useRef(session.idx);

  useEffect(() => {
    if (compareTick > 0) resultRef.current?.focus();
  }, [compareTick]);
  useEffect(() => {
    if (firstIdx.current === session.idx) return;
    caseRef.current?.focus();
  }, [session.idx]);

  const select = useCallback(
    (value: number) => {
      if (!c || compared) return;
      patch((prev) =>
        prev.session ? { ...prev, session: { ...prev.session, scores: { ...prev.session.scores, [c.id]: value } } } : prev,
      );
    },
    [c, compared, patch],
  );

  const compare = useCallback(() => {
    if (!c || score === undefined || compared) return;
    patch((prev) =>
      prev.session && !prev.session.compared.includes(c.id)
        ? { ...prev, session: { ...prev.session, compared: [...prev.session.compared, c.id] } }
        : prev,
    );
    setCompareTick((t) => t + 1);
  }, [c, score, compared, patch]);

  const next = useCallback(() => {
    if (!compared) return;
    if (!isLast) {
      patch((prev) => (prev.session ? { ...prev, session: { ...prev.session, idx: prev.session.idx + 1 } } : prev));
      return;
    }
    patch((prev) => {
      const s = prev.session;
      if (!s) return prev;
      const rows = rowsFor(s, cases);
      const exact = exactCount(rows);
      if (!s.scoreSaved) saveSimScore('bars', exact);
      return {
        ...prev,
        session: { ...s, finished: true, scoreSaved: true },
        last: { at: new Date().toISOString(), meanSigned: meanSigned(rows), meanAbs: meanAbs(rows), exact, n: rows.length },
      };
    });
  }, [compared, isLast, patch, cases]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || isTypingTarget(e.target)) return;
      if (/^[1-5]$/.test(e.key)) {
        e.preventDefault();
        select(Number(e.key));
      } else if (e.key.toLowerCase() === 'c') {
        e.preventDefault();
        onToggleAnchors();
      } else if (e.key === 'Enter' && !isActivatable(e.target)) {
        e.preventDefault();
        if (compared) next();
        else compare();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [select, compare, next, compared, onToggleAnchors]);

  if (!c || !competency) {
    return (
      <>
        <PageHeader title="BARS Arenası" lead={LEAD} />
        <EmptyState title="Bu vaka yüklenemedi." action={<Button onClick={onExit}>Girişe dön</Button>} />
      </>
    );
  }

  const levels = [...competency.bars].sort((a, b) => b.level - a.level);
  const expertLevel = competency.bars.find((b) => b.level === c.expertScore);
  const userLevel = score !== undefined ? competency.bars.find((b) => b.level === score) : undefined;
  const info = compared && score !== undefined ? diffInfo(score, c.expertScore) : null;
  const dir = info ? directionText(info) : null;

  return (
    <>
      <PageHeader
        title="BARS Arenası"
        lead={LEAD}
        actions={
          <Button size="sm" variant="ghost" icon={<LogOut size={16} aria-hidden="true" />} onClick={onExit}>
            Oturumdan çık
          </Button>
        }
      />

      <div className="bars-head">
        <h2 className="bars-head__title" tabIndex={-1} ref={caseRef}>
          <span className="tabular-nums">{`Vaka ${session.idx + 1}/${n}`}</span>
          {` · ${c.candidate} · ${competency.name} · ${exercise ? exLabel(exercise) : c.exerciseId}`}
        </h2>
        <Button
          size="sm"
          variant="ghost"
          aria-pressed={!anchors}
          icon={anchors ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
          onClick={onToggleAnchors}
        >
          {anchors ? 'Çıpaları gizle' : 'Çıpaları göster'}
        </Button>
      </div>
      <ol className="bars-segments" aria-label="Oturum ilerlemesi">
        {session.order.map((id, i) => {
          const cs = cases.find((x) => x.id === id);
          const done = session.compared.includes(id);
          const sc = session.scores[id];
          const d = done && cs && sc !== undefined ? diffInfo(sc, cs.expertScore) : null;
          const current = i === session.idx;
          return (
            <li
              key={id}
              className={`bars-seg${current ? ' bars-seg--current' : ''}${d ? (d.abs === 0 ? ' bars-seg--same' : ' bars-seg--diff') : ''}`}
              aria-current={current ? 'step' : undefined}
            >
              {d ? d.abs === 0 ? <CheckCircle2 size={16} aria-hidden="true" /> : <AlertTriangle size={16} aria-hidden="true" /> : current ? <CircleDot size={16} aria-hidden="true" /> : <Circle size={16} aria-hidden="true" />}
              <span className="sr-only">
                {`Vaka ${i + 1}: ${d ? (d.abs === 0 ? 'uzmanla aynı puan' : diffLabel(d.abs)) : current ? 'şu anki vaka' : 'bekliyor'}`}
              </span>
            </li>
          );
        })}
      </ol>

      <div className="bars-grid">
        <Card as="section" aria-labelledby="bars-ev-h" className="bars-evidence">
          <h3 id="bars-ev-h" className="bars-h3">Kanıt paketi</h3>
          <div>
            <p className="bars-label">Bağlam</p>
            <p className="bars-context">{c.context}</p>
          </div>
          <ol className="bars-evlist">
            {c.evidence.map((line, i) => (
              <li key={i}>{line}</li>
            ))}
          </ol>
        </Card>

        <Card as="section" aria-labelledby="bars-score-h" className="bars-scorecard">
          <RadioGroup legend={<span id="bars-score-h" className="bars-h3">Puanın (BARS 1–5)</span>}>
            {levels.map((lv) => (
              <Radio
                key={lv.level}
                name="bars-score"
                className={`bars-opt${score === lv.level ? ' bars-opt--on' : ''}`}
                checked={score === lv.level}
                disabled={compared}
                onChange={() => select(lv.level)}
                label={
                  <span className="bars-opt__row">
                    <span className="bars-opt__n tabular-nums">{lv.level}</span>
                    <strong>{lv.label}</strong>
                  </span>
                }
                description={anchors ? lv.text : undefined}
              />
            ))}
          </RadioGroup>
          <p className="bars-keys">
            <Kbd>1</Kbd>–<Kbd>5</Kbd> puan · <Kbd>Enter</Kbd> {compared ? 'sonraki' : 'karşılaştır'} · <Kbd>C</Kbd> çıpalar
          </p>
          {compared ? (
            <p className="bars-locked" role="status">
              <CheckCircle2 size={16} aria-hidden="true" /> Puanın kilitlendi.
            </p>
          ) : (
            <>
              {score === undefined && <p className="bars-pick" role="status">Bir puan seç.</p>}
              <div className="f3-actionbar bars-actions">
                <Button variant="primary" aria-disabled={score === undefined} onClick={compare}>
                  Uzmanla karşılaştır
                </Button>
              </div>
            </>
          )}
        </Card>
      </div>

      {compared && info && (
        <Card as="section" aria-labelledby="bars-res-h" className="bars-result">
          <h3 id="bars-res-h" className="bars-h3" tabIndex={-1} ref={resultRef}>Karşılaştırma</h3>
          <div className="bars-result__scores">
            <p>
              <span className="bars-label">Senin puanın</span>
              <span className="bars-big tabular-nums">{score}</span>
            </p>
            <p>
              <span className="bars-label">Uzman puanı</span>
              <span className="bars-big tabular-nums">{c.expertScore}</span>
            </p>
            <div className="bars-result__diff">
              <DiffPill info={info} />
              {dir && <p className="bars-dir">{dir}</p>}
            </div>
          </div>
          <div>
            <p className="bars-label">Uzman gerekçesi</p>
            <p className="bars-rationale">{c.rationale}</p>
          </div>
          {c.trapBias && (
            <Notice tone="warning" icon={<AlertTriangle size={18} />}>
              <p>{`Bu vakadaki tuzak: ${c.trapBias}`}</p>
            </Notice>
          )}
          <details className="bars-anchors">
            <summary>Çıpaları karşılaştır</summary>
            <dl>
              {userLevel && (
                <>
                  <dt>{`Senin puanın (${userLevel.level}) · ${userLevel.label}`}</dt>
                  <dd>{userLevel.text}</dd>
                </>
              )}
              {expertLevel && (
                <>
                  <dt>{`Uzman puanı (${expertLevel.level}) · ${expertLevel.label}`}</dt>
                  <dd>{expertLevel.text}</dd>
                </>
              )}
            </dl>
          </details>
          <div className="f3-actionbar bars-actions">
            <Button variant="primary" icon={<ArrowRight size={18} aria-hidden="true" />} onClick={next}>
              {isLast ? 'Profilimi gör' : 'Sonraki vaka'}
            </Button>
          </div>
        </Card>
      )}
    </>
  );
}

// ===========================================================================
// Yanlılık profili
// ===========================================================================

function ProfileView({
  session,
  cases,
  onRetry,
  onResume,
}: {
  session: NonNullable<BarsStore['session']>;
  cases: ReturnType<typeof validCases>;
  onRetry: () => void;
  onResume: () => void;
}) {
  const rows: BarsRow[] = useMemo(() => rowsFor(session, cases), [session, cases]);
  const headRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    headRef.current?.focus();
  }, []);

  const total = session.order.length;
  const temp = !session.finished && rows.length < total;
  const mean = meanSigned(rows);
  const bias = classifyBias(mean);
  const exact = exactCount(rows);
  const mad = meanAbs(rows);
  const traps = trapsFallen(rows);
  const worst = worstCompetencyId(rows);

  const headline =
    bias === 'hosgoru'
      ? `Uzmandan ortalama ${formatDecimal(mean)} puan yüksek verdin: hoşgörü eğilimi.`
      : bias === 'katilik'
        ? `Uzmandan ortalama ${formatDecimal(mean)} puan düşük verdin: katılık eğilimi.`
        : 'Puanların uzmanla dengeli: belirgin bir eğilim yok.';

  return (
    <>
      <PageHeader title="BARS Arenası" lead={LEAD} />
      <Card as="section" aria-labelledby="bars-prof-h" className="bars-profile">
        <h2 id="bars-prof-h" className="bars-profile__title" tabIndex={-1} ref={headRef}>
          Yanlılık profilin
        </h2>
        {temp && (
          <p>
            <StatusPill tone="info" icon={<AlertTriangle size={16} />}>{`Geçici profil (${rows.length}/${total} vaka)`}</StatusPill>
          </p>
        )}
        {rows.length === 0 ? (
          <p className="f3-muted">Henüz karşılaştırdığın vaka yok.</p>
        ) : (
          <>
            <p className={`bars-headline bars-headline--${bias}`}>
              {bias === 'hosgoru' ? <ArrowUp size={22} aria-hidden="true" /> : bias === 'katilik' ? <ArrowDown size={22} aria-hidden="true" /> : <Minus size={22} aria-hidden="true" />}
              <span>
                <strong>{bias === 'hosgoru' ? 'Hoşgörü eğilimi' : bias === 'katilik' ? 'Katılık eğilimi' : 'Dengeli'}</strong>
                {' — '}
                {headline}
              </span>
            </p>
            <p className="bars-side tabular-nums">
              {`Birebir aynı puan: ${exact}/${total} · Ortalama mutlak fark: ${formatDecimal(mad)}`}
            </p>
            {centralTendency(rows) && (
              <Notice tone="warning" icon={<AlertTriangle size={18} />}>
                <p>Çoğu puanın 3. Orta noktaya yaslanıyor olabilirsin.</p>
              </Notice>
            )}

            <div className="bars-tablewrap">
              <table className="bars-table">
                <caption className="sr-only">Vaka bazlı puan karşılaştırması</caption>
                <thead>
                  <tr>
                    <th scope="col">Vaka</th>
                    <th scope="col">Sen</th>
                    <th scope="col">Uzman</th>
                    <th scope="col">Fark</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.case.id}>
                      <th scope="row">
                        <span>{r.case.candidate}</span>
                        <span className="bars-table__sub">{compName(r.case.competencyId)}</span>
                      </th>
                      <td className="tabular-nums bars-table__n">{r.user}</td>
                      <td className="tabular-nums bars-table__n">{r.expert}</td>
                      <td><DiffPill info={r.info} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {traps.length > 0 && (
              <section aria-labelledby="bars-traps-h" className="bars-traps">
                <h3 id="bars-traps-h" className="bars-h3">Bu tuzaklara düşmüş olabilirsin</h3>
                <ul>
                  {traps.map((r) => (
                    <li key={r.case.id}>
                      <AlertTriangle size={18} aria-hidden="true" />
                      <span>
                        <strong>{r.case.candidate}:</strong> {r.case.trapBias}
                      </span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </>
        )}
        <p className="bars-note">6 vaka kesin hüküm değil, bir işarettir.</p>
      </Card>

      <div className="f3-actionbar f3-actionbar--sticky bars-actions">
        {temp ? (
          <Button variant="primary" icon={<ArrowRight size={18} aria-hidden="true" />} onClick={onResume}>
            {`Devam et (${Math.min(session.idx + 1, total)}/${total})`}
          </Button>
        ) : (
          <Button variant="primary" icon={<RotateCcw size={18} aria-hidden="true" />} onClick={onRetry}>
            Yeniden dene
          </Button>
        )}
        {worst && (
          <LinkButton to={`/yetkinlikler/${worst}`} icon={<ArrowRight size={18} aria-hidden="true" />}>
            En çok saptığın yetkinliği incele
          </LinkButton>
        )}
        {temp && (
          <button type="button" className="f3-link-btn" onClick={onRetry}>
            Yeniden başla
          </button>
        )}
      </div>
    </>
  );
}
