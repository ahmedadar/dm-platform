import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, CheckCircle2, ChevronRight, FileQuestion, Info } from 'lucide-react';
import {
  Badge,
  Button,
  Callout,
  Checkbox,
  EmptyState,
  Kbd,
  LinkButton,
  PageHeader,
  Tabs,
  Textarea,
} from '../../components/ui';
import { getCompetency, getRoleCase, roleCases } from '../../data';
import type { RoleCaseStudy } from '../../data/types';
import { readStorage, removeStorage, writeStorage } from '../../lib/useLocalStorage';
import { useIsNarrow, type RoleCaseRecord } from '../learn/records';
import './cases.css';

const DEBOUNCE_MS = 500;

export default function RoleCasePage() {
  const { id = '' } = useParams();
  const rc = getRoleCase(id);
  if (!rc) {
    return (
      <>
        <PageHeader title="Rol Vaka Analizi" />
        <EmptyState
          icon={<FileQuestion size={32} />}
          title="Rol vakası bulunamadı."
          description="Adres değişmiş olabilir. Vakalar listesinden bir rol vakası seçebilirsin."
          action={
            <LinkButton to="/vakalar" variant="primary">
              Vakalara dön
            </LinkButton>
          }
        />
      </>
    );
  }
  return <RoleCaseView key={rc.id} study={rc} />;
}

const countLines = (s: string) => s.split('\n').filter((l) => l.trim() !== '').length;

type SaveState = 'idle' | 'saving' | 'saved';

function RoleCaseView({ study }: { study: RoleCaseStudy }) {
  const key = 'rcase:' + study.id;
  const narrow = useIsNarrow();
  const initial = useRef(readStorage<RoleCaseRecord | null>(key, null)).current;

  const rubricCount = study.modelAnswer.rubric.length;
  const initialNotes = typeof initial?.notes === 'string' ? initial.notes : '';
  const initialRevealed = Boolean(initial?.revealed);
  const initialChecked = Array.isArray(initial?.checkedRubric)
    ? Array.from(
        new Set(initial.checkedRubric.filter((i) => Number.isInteger(i) && i >= 0 && i < rubricCount)),
      ).sort((a, b) => a - b)
    : [];

  const [notes, setNotes] = useState(initialNotes);
  const [revealed, setRevealed] = useState(initialRevealed);
  const [checkedRubric, setCheckedRubric] = useState<number[]>(initialChecked);
  const [saveState, setSaveState] = useState<SaveState>(initialNotes.trim() ? 'saved' : 'idle');
  const [confirmEmpty, setConfirmEmpty] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [editing, setEditing] = useState(false);

  const latest = useRef({ notes: initialNotes, revealed: initialRevealed, checkedRubric: initialChecked });
  const timer = useRef<number | undefined>(undefined);
  const dirty = useRef(false);
  const mounted = useRef(true);

  const write = (silent = false) => {
    window.clearTimeout(timer.current);
    const { notes: n, revealed: r, checkedRubric: cr } = latest.current;
    if (!n.trim() && !r && cr.length === 0) {
      removeStorage(key);
    } else {
      writeStorage<RoleCaseRecord>(key, {
        notes: n,
        revealed: r,
        checkedRubric: cr,
        updatedAt: new Date().toISOString(),
      });
    }
    dirty.current = false;
    if (!silent && mounted.current) setSaveState(n.trim() ? 'saved' : 'idle');
  };

  const scheduleSave = () => {
    dirty.current = true;
    setSaveState('saving');
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => write(), DEBOUNCE_MS);
  };

  useEffect(() => {
    mounted.current = true;
    const flush = () => {
      if (dirty.current) write(true);
    };
    window.addEventListener('pagehide', flush);
    return () => {
      mounted.current = false;
      window.removeEventListener('pagehide', flush);
      flush();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const changeNotes = (v: string) => {
    setNotes(v);
    latest.current.notes = v;
    scheduleSave();
  };

  const reveal = () => {
    setConfirmEmpty(false);
    setRevealed(true);
    latest.current.revealed = true;
    write();
  };

  const requestReveal = () => {
    if (notes.trim() === '') setConfirmEmpty(true);
    else reveal();
  };

  const toggleRubric = (i: number) => {
    const next = checkedRubric.includes(i)
      ? checkedRubric.filter((x) => x !== i)
      : [...checkedRubric, i].sort((a, b) => a - b);
    setCheckedRubric(next);
    latest.current.checkedRubric = next;
    write();
  };

  const deleteNotes = () => {
    setNotes('');
    latest.current.notes = '';
    setConfirmDelete(false);
    setEditing(false);
    write();
  };

  const confirmRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (confirmEmpty || confirmDelete) confirmRef.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus();
  }, [confirmEmpty, confirmDelete]);

  const backToWriting = () => {
    setConfirmEmpty(false);
    window.setTimeout(() => document.getElementById('rc-notes')?.focus(), 0);
  };

  const idx = roleCases.findIndex((c) => c.id === study.id);
  const nextRoleCase = roleCases.length > 1 ? roleCases[(idx + 1) % roleCases.length] : undefined;
  const lineCount = countLines(notes);
  const checkedValid = checkedRubric.filter((i) => i >= 0 && i < rubricCount);
  const statusText = saveState === 'saving' ? 'Kaydediliyor…' : saveState === 'saved' ? 'Kaydedildi' : '';

  const editor = (
    <div className="case-write">
      <Textarea
        id="rc-notes"
        label="Çözüm taslağın"
        hint="Her kararı, adımı veya sayısal hesabı ayrı satıra yazabilirsin."
        placeholder="Örn. Kök neden: ...&#10;Öncelik 1: ...&#10;Faz 1 (0–15 gün): ..."
        value={notes}
        rows={8}
        onChange={(e) => changeNotes(e.target.value)}
        onKeyDown={(e) => {
          if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && !revealed) {
            e.preventDefault();
            requestReveal();
          }
        }}
      />
      <p className="case-write__status tabular-nums">
        <span aria-live="polite">{statusText}</span>
        {statusText && ' · '}
        <span>{lineCount} satır</span>
      </p>
    </div>
  );

  const deleteBlock = notes.trim() !== '' && (
    <div className="case-delete">
      {confirmDelete ? (
        <div ref={confirmRef} className="case-confirm case-confirm--danger" role="alertdialog" aria-labelledby="rc-del-title">
          <p id="rc-del-title">{revealed ? 'Notların silinecek. Örnek model cevap açık kalır.' : 'Notların silinecek.'}</p>
          <div className="case-confirm__actions">
            <Button size="sm" variant="secondary" data-autofocus="true" onClick={() => setConfirmDelete(false)}>
              Vazgeç
            </Button>
            <Button size="sm" variant="ghost" className="case-danger" onClick={deleteNotes}>
              Notlarımı sil
            </Button>
          </div>
        </div>
      ) : (
        <button type="button" className="case-linkbtn" onClick={() => setConfirmDelete(true)}>
          Notlarımı sil
        </button>
      )}
    </div>
  );

  const yours: ReactNode = (
    <div className="case-yours">
      <div className="case-yours__head">
        <h2>Senin çözümün</h2>
        <Button variant="ghost" size="sm" onClick={() => setEditing((v) => !v)}>
          {editing ? 'Düzenlemeyi bitir' : 'Düzenle'}
        </Button>
      </div>
      {editing ? (
        editor
      ) : notes.trim() ? (
        <ul className="case-yours__list">
          {notes
            .split('\n')
            .filter((l) => l.trim())
            .map((l, i) => (
              <li key={i}>{l.trim()}</li>
            ))}
        </ul>
      ) : (
        <p className="case-muted">Henüz çözüm yazmadın.</p>
      )}
      {deleteBlock}
    </div>
  );

  const modelAnswerView: ReactNode = revealed ? (
    <div className="rc-model">
      <div className="rc-model__head">
        <h2>Örnek model cevap</h2>
        <Badge tone="accent">BARS 4–5</Badge>
      </div>

      <div className="rc-model__block">
        <h3>Yönetici özeti</h3>
        <p className="rc-prose">{study.modelAnswer.executiveSummary}</p>
      </div>

      <div className="rc-model__block">
        <h3>Kök nedenler</h3>
        <ul className="rc-bullets">
          {study.modelAnswer.rootCauses.map((cause, i) => (
            <li key={i}>{cause}</li>
          ))}
        </ul>
      </div>

      <div className="rc-model__block">
        <h3>Öncelikli kararlar ve ödünleşimler</h3>
        <ul className="rc-decisions">
          {study.modelAnswer.prioritizedDecisions.map((item, i) => (
            <li key={i} className="rc-decision">
              <h4>{item.decision}</h4>
              <p>
                <strong>Gerekçe:</strong> {item.rationale}
              </p>
              <p className="rc-decision__tradeoff">
                <strong>Ödünleşim:</strong> {item.tradeoff}
              </p>
            </li>
          ))}
        </ul>
      </div>

      <div className="rc-model__block">
        <h3>Faz bazlı yol haritası</h3>
        <ol className="rc-roadmap">
          {study.modelAnswer.roadmap.map((step, i) => (
            <li key={i} className="rc-roadmap__step">
              <h4>{step.phase}</h4>
              <p>{step.actions}</p>
              <p className="rc-roadmap__metric">{step.ownerOrMetric}</p>
            </li>
          ))}
        </ol>
      </div>
    </div>
  ) : null;

  return (
    <div className="case">
      <nav aria-label="Bulunduğun yer" className="case-crumbs">
        <ol>
          <li>
            <Link to="/vakalar">Vakalar</Link>
          </li>
          <li aria-hidden="true" className="case-crumbs__sep">
            <ChevronRight size={16} />
          </li>
          <li aria-current="page">{study.title}</li>
        </ol>
      </nav>

      <PageHeader title={study.title} lead={`${study.roleLabel} · ${study.duration}`} />

      <section className="case-section" aria-labelledby="rc-comps">
        <h2 id="rc-comps">Değerlendirilen yetkinlikler</h2>
        <ul className="rc-comp-list">
          {study.competencyIds.map((cid) => {
            const comp = getCompetency(cid);
            return (
              <li key={cid}>
                <Link to={`/yetkinlikler/${cid}`} className="rc-comp-link">
                  {comp ? comp.name : cid}
                </Link>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="case-section" aria-labelledby="rc-context">
        <h2 id="rc-context">Vaka bağlamı</h2>
        <p className="case-scenario">{study.context}</p>
      </section>

      <section className="case-section" aria-labelledby="rc-data">
        <h2 id="rc-data">Veri tablosu</h2>
        <p className="rc-table-cap">{study.dataTable.caption}</p>
        <div className="rc-table-wrap" tabIndex={0} role="region" aria-label={study.dataTable.caption}>
          <table className="rc-table tabular-nums">
            <caption className="sr-only">{study.dataTable.caption}</caption>
            <thead>
              <tr>
                {study.dataTable.headers.map((header, i) => (
                  <th key={i} scope="col">
                    {header}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {study.dataTable.rows.map((row, rIdx) => (
                <tr key={rIdx}>
                  {row.map((cell, cIdx) =>
                    cIdx === 0 ? (
                      <th key={cIdx} scope="row">
                        {cell}
                      </th>
                    ) : (
                      <td key={cIdx}>{cell}</td>
                    ),
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="case-section" aria-labelledby="rc-constraints">
        <h2 id="rc-constraints">Kısıtlar</h2>
        <ul className="rc-bullets">
          {study.constraints.map((c, i) => (
            <li key={i}>{c}</li>
          ))}
        </ul>
      </section>

      <section className="case-section" aria-labelledby="rc-tasks">
        <h2 id="rc-tasks">Görevler</h2>
        <ol className="rc-tasks">
          {study.tasks.map((task, i) => (
            <li key={i} className="rc-tasks__item">
              <span className="rc-tasks__num tabular-nums" aria-hidden="true">
                {i + 1}
              </span>
              <span className="rc-tasks__text">{task}</span>
            </li>
          ))}
        </ol>
      </section>

      {!revealed ? (
        <section className="case-section" aria-labelledby="rc-first">
          <h2 id="rc-first">Önce kendi çözümünü yaz</h2>
          {editor}
          {deleteBlock}
          {confirmEmpty ? (
            <div
              ref={confirmRef}
              className="case-confirm"
              role="alertdialog"
              aria-labelledby="rc-empty-title"
              aria-describedby="rc-empty-body"
            >
              <p id="rc-empty-title" className="case-confirm__title">
                <Info size={18} aria-hidden="true" /> Henüz çözüm yazmadın.
              </p>
              <p id="rc-empty-body">Önce kendin denemen öğrenmeyi artırır.</p>
              <div className="case-confirm__actions">
                <Button variant="primary" data-autofocus="true" onClick={backToWriting}>
                  Yazmaya dön
                </Button>
                <Button variant="secondary" onClick={reveal}>
                  Yine de göster
                </Button>
              </div>
            </div>
          ) : (
            <div className="case-cta">
              <Button variant="primary" onClick={requestReveal}>
                Örnek model cevabı göster
              </Button>
              <p className="case-cta__hint">
                <Kbd>Ctrl</Kbd> + <Kbd>Enter</Kbd> ile de açabilirsin.
              </p>
            </div>
          )}
        </section>
      ) : (
        <>
          <section className="case-section" aria-label="Karşılaştırma">
            {narrow ? (
              <Tabs
                ariaLabel="Karşılaştırma"
                defaultValue="model"
                items={[
                  { id: 'yours', label: 'Senin çözümün', content: yours },
                  { id: 'model', label: 'Örnek model cevap', content: modelAnswerView },
                ]}
              />
            ) : (
              <div className="rc-compare">
                {yours}
                {modelAnswerView}
              </div>
            )}
          </section>

          <section className="case-section" aria-labelledby="rc-qa">
            <h2 id="rc-qa">Zorlayıcı panel soru-cevapları</h2>
            <ol className="rc-qa-list">
              {study.modelAnswer.qaResponses.map((qa, i) => (
                <li key={i} className="rc-qa-item">
                  <h3 className="rc-qa-item__q">{qa.question}</h3>
                  <div className="rc-qa-pair">
                    <div className="rc-qa-box rc-qa-box--strong">
                      <p className="rc-qa-box__label">
                        <CheckCircle2 size={16} aria-hidden="true" />
                        <span>Güçlü Model Yanıt</span>
                      </p>
                      <p className="rc-qa-box__text">{qa.strongAnswer}</p>
                    </div>
                    <div className="rc-qa-box rc-qa-box--weak">
                      <p className="rc-qa-box__label">
                        <AlertTriangle size={16} aria-hidden="true" />
                        <span>Zayıf Aday Tuzağı</span>
                      </p>
                      <p className="rc-qa-box__text">{qa.weakTrap}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="case-section" aria-labelledby="rc-traps">
            <h2 id="rc-traps">Kaçınılması gereken zayıf cevaplar</h2>
            <Callout variant="warning" title="">
              <ul className="rc-traps-list">
                {study.modelAnswer.weakTraps.map((trap, i) => (
                  <li key={i}>{trap}</li>
                ))}
              </ul>
            </Callout>
          </section>

          <section className="case-section" aria-labelledby="rc-rubric">
            <h2 id="rc-rubric">Öz-değerlendirme BARS rubriği</h2>
            <p className="case-expert__count tabular-nums" role="status">
              {checkedValid.length}/{rubricCount} ölçütü karşıladın
            </p>
            <ul className="rc-rubric">
              {study.modelAnswer.rubric.map((item, i) => (
                <li key={i} className="rc-rubric__item">
                  <Checkbox
                    label={item}
                    checked={checkedRubric.includes(i)}
                    onChange={() => toggleRubric(i)}
                  />
                </li>
              ))}
            </ul>
          </section>

          <div className="rc-next">
            {nextRoleCase ? (
              <LinkButton to={`/vakalar/rol/${nextRoleCase.id}`} variant="primary">
                Sıradaki rol vakası
              </LinkButton>
            ) : (
              <LinkButton to="/vakalar" variant="primary">
                Tüm vakalar
              </LinkButton>
            )}
            {nextRoleCase && <p className="rc-next__hint">{nextRoleCase.title}</p>}
          </div>
        </>
      )}
    </div>
  );
}
