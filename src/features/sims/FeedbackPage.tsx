import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowRight,
  ArrowUp,
  CheckCircle2,
  ChevronDown,
  CircleDashed,
  Minus,
  RotateCcw,
  Send,
  Undo2,
  User,
  UserRound,
  XCircle,
} from 'lucide-react';
import { Button, Checkbox, EmptyState, Kbd, LinkButton, PageHeader, Radio, RadioGroup } from '../../components/ui';
import { feedbackTree } from '../../data/sims';
import { saveSimScore } from '../../lib/progress';
import { useLocalStorage } from '../../lib/useLocalStorage';
import { StatusPill, isActivatable, isTypingTarget, useReducedMotion } from '../tools/shared';
import {
  OPENNESS_LABEL,
  deltaKind,
  deltaLabel,
  opennessLevel,
  replayPath,
  rubricFor,
  treeHasCriteria,
  type Criterion,
  type FeedbackStore,
  type RubricResult,
} from './feedbackLogic';
import { usePrefs } from './prefs';
import './FeedbackPage.css';

const LEAD = 'Katılımcıyla görüş. Durum–Davranış–Etki (Situation–Behavior–Impact, SBI) diliyle yanıt ver; açıklığı artır.';
const TYPING_MS = 600;
const SHOW_FIRST = 4;

function DeltaPill({ delta }: { delta: number }) {
  const kind = deltaKind(delta);
  if (kind === 'up') return <StatusPill tone="success" icon={<ArrowUp size={14} />}>{deltaLabel(delta)}</StatusPill>;
  if (kind === 'down') return <StatusPill tone="danger" icon={<ArrowDown size={14} />}>{deltaLabel(delta)}</StatusPill>;
  return <StatusPill tone="neutral" icon={<Minus size={14} />}>{deltaLabel(delta)}</StatusPill>;
}

const RUBRIC_TEXT: Record<RubricResult, string> = {
  gosterdin: 'Gösterdin',
  kismen: 'Kısmen',
  gosteremedin: 'Gösteremedin',
  'firsat-yok': 'Bu yolda fırsat çıkmadı',
};

const RUBRIC_ROWS: { id: Criterion; title: string; tip: string }[] = [
  { id: 'sbi', title: 'Durum–Davranış–Etki (SBI)', tip: 'Somut durumu, gözlenen davranışı ve etkisini adlandır; kişilik yorumundan kaçın.' },
  { id: 'empati', title: 'Empati', tip: 'Önce duyguyu tanı, sonra kanıtı yeniden çerçevele.' },
  { id: 'idp', title: 'Bireysel Gelişim Planı (IDP) bağlantısı', tip: 'Görüşmeyi 30–60–90 günlük somut bir adımla kapat.' },
];

function RubricIcon({ r }: { r: RubricResult }) {
  if (r === 'gosterdin') return <CheckCircle2 size={18} aria-hidden="true" />;
  if (r === 'kismen') return <CircleDashed size={18} aria-hidden="true" />;
  if (r === 'gosteremedin') return <XCircle size={18} aria-hidden="true" />;
  return <Minus size={18} aria-hidden="true" />;
}

export default function FeedbackPage() {
  const [store, setStore] = useLocalStorage<FeedbackStore>('feedback', {});
  const [prefs, updatePrefs] = usePrefs();
  const reduced = useReducedMotion();
  const session = store.session;
  const replay = useMemo(() => replayPath(session?.path ?? []), [session]);

  const [entered, setEntered] = useState(() => !!session && replayPath(session.path).ended);
  const [selected, setSelected] = useState<number | null>(null);
  const [typing, setTyping] = useState(false);
  const [noteOpen, setNoteOpen] = useState<Record<number, boolean>>({});
  const [showAllPath, setShowAllPath] = useState(false);

  const timer = useRef<number | undefined>(undefined);
  const endRef = useRef<HTMLDivElement>(null);
  const composerRef = useRef<HTMLDivElement>(null);
  const endedRef = useRef<HTMLHeadingElement>(null);
  const wantFocus = useRef(false);
  const mounted = useRef(false);

  const patch = useCallback((fn: (s: FeedbackStore) => FeedbackStore) => setStore((prev) => ({ ...fn(prev ?? {}), updatedAt: new Date().toISOString() })), [setStore]);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  const path = session?.path ?? [];
  const turn = replay.ended ? path.length : path.length + 1;

  // Bitişte skoru bir kez kaydet
  useEffect(() => {
    if (!session || !replay.ended || session.scoreSaved) return;
    saveSimScore('feedback', replay.openness);
    patch((prev) =>
      prev.session
        ? {
            ...prev,
            session: { ...prev.session, scoreSaved: true },
            last: { at: new Date().toISOString(), openness: replay.openness, turns: prev.session.path.length },
          }
        : prev,
    );
  }, [session, replay.ended, replay.openness, patch]);

  // Bitiş başlığına odak
  useEffect(() => {
    if (replay.ended && entered) endedRef.current?.focus();
  }, [replay.ended, entered]);

  // Yeni seçenekler geldiğinde ilk seçeneğe odak; sohbeti alta kaydır (odağı çalmadan)
  useEffect(() => {
    if (!mounted.current) {
      mounted.current = true;
      return;
    }
    endRef.current?.scrollIntoView?.({ block: 'nearest', behavior: reduced ? 'auto' : 'smooth' });
    if (wantFocus.current && replay.current && !typing) {
      wantFocus.current = false;
      composerRef.current?.querySelector<HTMLInputElement>('input[type="radio"]')?.focus({ preventScroll: true });
    }
  }, [path.length, typing, replay.current, reduced]); // eslint-disable-line react-hooks/exhaustive-deps

  const start = () => {
    if (!session) patch((prev) => ({ ...prev, session: { path: [] } }));
    setEntered(true);
    wantFocus.current = true;
  };

  const restart = () => {
    window.clearTimeout(timer.current);
    setTyping(false);
    setSelected(null);
    setNoteOpen({});
    setShowAllPath(false);
    patch((prev) => ({ ...prev, session: { path: [] } }));
    setEntered(true);
    wantFocus.current = true;
  };

  const say = useCallback(() => {
    const node = replay.current;
    if (!node || selected === null || typing) return;
    const option = node.options[selected];
    if (!option) return;
    patch((prev) => ({
      ...prev,
      session: { path: [...(prev.session?.path ?? []), { nodeId: node.id, optionIdx: selected }] },
    }));
    setSelected(null);
    wantFocus.current = true;
    if (!reduced && option.next !== null) {
      setTyping(true);
      window.clearTimeout(timer.current);
      timer.current = window.setTimeout(() => setTyping(false), TYPING_MS);
    }
  }, [replay, selected, typing, patch, reduced]);

  const undo = () => {
    if (path.length === 0) return;
    window.clearTimeout(timer.current);
    setTyping(false);
    setSelected(null);
    setNoteOpen((prev) => {
      const next = { ...prev };
      delete next[path.length - 1];
      return next;
    });
    patch((prev) => (prev.session ? { ...prev, session: { path: prev.session.path.slice(0, -1) } } : prev));
    wantFocus.current = true;
  };

  // Klavye: 1–4 seç, Enter söyle
  useEffect(() => {
    if (!entered || !replay.current || typing) return;
    const node = replay.current;
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey || isTypingTarget(e.target)) return;
      if (/^[1-4]$/.test(e.key)) {
        const i = Number(e.key) - 1;
        if (i < node.options.length) {
          e.preventDefault();
          setSelected(i);
        }
      } else if (e.key === 'Enter' && !isActivatable(e.target)) {
        e.preventDefault();
        say();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [entered, replay, typing, say]);

  // ---- Hata ----------------------------------------------------------------
  if (feedbackTree.length === 0 || replay.error) {
    return (
      <>
        <PageHeader title="Geri Bildirim Görüşmesi" lead={LEAD} />
        <EmptyState
          icon={<AlertTriangle size={28} />}
          title="Görüşme yüklenemedi."
          description="Baştan başla; ilerlemen korunur."
          action={
            <Button variant="primary" icon={<RotateCcw size={18} aria-hidden="true" />} onClick={restart}>
              Baştan başla
            </Button>
          }
        />
      </>
    );
  }

  // ---- Giriş ---------------------------------------------------------------
  if (!entered) {
    const half = path.length > 0 && !replay.ended;
    return (
      <>
        <PageHeader title="Geri Bildirim Görüşmesi" lead={LEAD} />
        <div className="fb-card">
          <p className="fb-intro">
            Değerlendirme sonrası görüşmede savunmaya geçmiş bir katılımcıyla konuşursun. Her turda 2–4 yanıttan birini
            seçersin; açıklık göstergesi katılımcının sana ne kadar açıldığını gösterir. Koç notları, seçimini neden
            böyle okuduğumuzu anlatır.
          </p>
          <div className="f3-actionbar f3-actionbar--sticky">
            <Button variant="primary" icon={<ArrowRight size={18} aria-hidden="true" />} onClick={start}>
              {half ? 'Devam et' : 'Görüşmeyi başlat'}
            </Button>
            {half && (
              <Button icon={<RotateCcw size={18} aria-hidden="true" />} onClick={restart}>
                Baştan başla
              </Button>
            )}
          </div>
        </div>
      </>
    );
  }

  // ---- Görüşme -----------------------------------------------------------------
  const level = opennessLevel(replay.openness);
  const levelText = OPENNESS_LABEL[level];
  const steps = replay.steps;
  const pendingNode = replay.current;
  const showTyping = typing && !!pendingNode;
  const hasRubric = treeHasCriteria();
  const shownPath = showAllPath ? steps : steps.slice(0, SHOW_FIRST);

  return (
    <>
      <PageHeader title="Geri Bildirim Görüşmesi" lead={LEAD} />

      <div className="fb-bar">
        <div className="fb-bar__top">
          <h2 className="fb-bar__title tabular-nums">{`Tur ${turn}`}</h2>
          <div className="fb-bar__meter">
            <span className="fb-bar__label">Açıklık: {levelText}</span>
            <div
              className="fb-meter"
              role="meter"
              aria-label="Açıklık"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={replay.openness}
              aria-valuetext={`Açıklık: ${levelText}`}
            >
              <div className="fb-meter__fill" style={{ width: `${replay.openness}%` }} />
            </div>
            <span className="fb-bar__num tabular-nums">{`${replay.openness}/100`}</span>
          </div>
        </div>
        <div className="fb-bar__tools">
          <Checkbox
            label="Koç notlarını açık tut"
            checked={prefs.coachOpen}
            onChange={(e) => updatePrefs({ coachOpen: e.target.checked })}
          />
          <Button
            size="sm"
            icon={<Undo2 size={16} aria-hidden="true" />}
            aria-disabled={path.length === 0}
            onClick={undo}
          >
            Son seçimi geri al
          </Button>
        </div>
      </div>

      <div className="fb-chat" role="log" aria-live="polite" aria-label="Görüşme">
        {steps.map((s, i) => {
          const open = noteOpen[i] ?? prefs.coachOpen;
          return (
            <div key={`${i}-${s.node.id}`} className="fb-turn">
              <div className="fb-msg fb-msg--p">
                <p className="fb-msg__who"><User size={16} aria-hidden="true" /> Katılımcı</p>
                <p className="fb-msg__text">{s.node.line}</p>
              </div>
              <div className="fb-msg fb-msg--me">
                <p className="fb-msg__who"><UserRound size={16} aria-hidden="true" /> Sen</p>
                <p className="fb-msg__text">{s.option.text}</p>
                <div className="fb-msg__meta">
                  <DeltaPill delta={s.option.delta} />
                  <button
                    type="button"
                    className="fb-coachbtn"
                    aria-expanded={open}
                    aria-controls={`fb-note-${i}`}
                    onClick={() => setNoteOpen((p) => ({ ...p, [i]: !open }))}
                  >
                    Koç notu <ChevronDown size={16} aria-hidden="true" className={open ? 'fb-chev fb-chev--open' : 'fb-chev'} />
                  </button>
                </div>
                <p id={`fb-note-${i}`} className="fb-msg__note" hidden={!open}>
                  {s.option.note}
                </p>
              </div>
            </div>
          );
        })}
        {pendingNode && !showTyping && (
          <div className="fb-msg fb-msg--p">
            <p className="fb-msg__who"><User size={16} aria-hidden="true" /> Katılımcı</p>
            <p className="fb-msg__text">{pendingNode.line}</p>
          </div>
        )}
        {showTyping && (
          <div className="fb-msg fb-msg--p">
            <p className="fb-msg__who"><User size={16} aria-hidden="true" /> Katılımcı</p>
            <p className="fb-msg__text fb-typing">Katılımcı yazıyor…</p>
          </div>
        )}
        <div ref={endRef} />
      </div>

      {pendingNode && !showTyping && (
        <div className="fb-composer" ref={composerRef}>
          <RadioGroup legend="Yanıtını seç">
            {pendingNode.options.map((o, i) => (
              <Radio
                key={`${pendingNode.id}-${i}`}
                name={`fb-${pendingNode.id}-${path.length}`}
                className={`fb-opt${selected === i ? ' fb-opt--on' : ''}`}
                checked={selected === i}
                onChange={() => setSelected(i)}
                label={
                  <span className="fb-opt__row">
                    <Kbd>{i + 1}</Kbd>
                    <span>{o.text}</span>
                  </span>
                }
              />
            ))}
          </RadioGroup>
          <div className="fb-composer__act">
            <Button variant="primary" icon={<Send size={18} aria-hidden="true" />} aria-disabled={selected === null} onClick={say}>
              Söyle
            </Button>
            <span className="fb-composer__hint"><Kbd>1</Kbd>–<Kbd>{pendingNode.options.length}</Kbd> seç · <Kbd>Enter</Kbd> söyle</span>
          </div>
        </div>
      )}

      {replay.ended && (
        <section className="fb-card fb-end" aria-labelledby="fb-end-h">
          <h2 id="fb-end-h" className="fb-end__title" tabIndex={-1} ref={endedRef}>Görüşme bitti.</h2>
          <p className="fb-end__open">
            {level === 'acik' ? <CheckCircle2 size={18} aria-hidden="true" /> : <AlertTriangle size={18} aria-hidden="true" />}
            <span>{`Son açıklık: ${levelText} (${replay.openness}/100)`}</span>
          </p>

          {hasRubric && (
            <div className="fb-rubric">
              <h3 className="fb-h3">Görüşmeni üç ölçüte göre değerlendir</h3>
              <ul>
                {RUBRIC_ROWS.map((row) => {
                  const r = rubricFor(steps, row.id);
                  return (
                    <li key={row.id}>
                      <span className={`fb-rubric__r fb-rubric__r--${r}`}><RubricIcon r={r} /> {RUBRIC_TEXT[r]}</span>
                      <strong>{row.title}</strong>
                      <span className="f3-muted">{row.tip}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          )}

          <div className="fb-path">
            <h3 className="fb-h3">Seçtiğin yol</h3>
            <ol>
              {shownPath.map((s, i) => (
                <li key={`${i}-${s.node.id}`}>
                  <p className="fb-path__t"><span className="tabular-nums">{`Tur ${i + 1}`}</span> <DeltaPill delta={s.option.delta} /></p>
                  <p className="fb-path__a">{s.option.text}</p>
                  <p className="fb-path__n">{s.option.note}</p>
                </li>
              ))}
            </ol>
            {steps.length > SHOW_FIRST && (
              <button type="button" className="f3-link-btn" aria-expanded={showAllPath} onClick={() => setShowAllPath((v) => !v)}>
                {showAllPath ? 'Daha az göster' : `Tümü (${steps.length})`}
              </button>
            )}
          </div>

          <div className="f3-actionbar f3-actionbar--sticky">
            <Button variant="primary" icon={<RotateCcw size={18} aria-hidden="true" />} onClick={restart}>
              Farklı bir yol dene
            </Button>
            <LinkButton to="/sablonlar/geri-bildirim-raporu" icon={<ArrowRight size={18} aria-hidden="true" />}>
              Geri bildirim rehberini aç (Şablon 6)
            </LinkButton>
          </div>
        </section>
      )}
    </>
  );
}
