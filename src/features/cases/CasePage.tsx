import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Link, useParams } from 'react-router-dom';
import { CheckCircle2, ChevronRight, Info } from 'lucide-react';
import { Button, Checkbox, EmptyState, Kbd, LinkButton, PageHeader, Tabs, Textarea } from '../../components/ui';
import { cases, getCase } from '../../data';
import type { CaseStudy } from '../../data/types';
import { readStorage, removeStorage, writeStorage } from '../../lib/useLocalStorage';
import { useIsNarrow, type CaseRecord } from '../learn/records';
import './cases.css';

const DEBOUNCE_MS = 500;

export default function CasePage() {
  const { id = '' } = useParams();
  const c = getCase(id);
  if (!c) {
    return (
      <>
        <PageHeader title="Vakalar" />
        <EmptyState
          title="Vaka bulunamadı."
          description="Adres değişmiş olabilir. Vakalar listesinden birini seç."
          action={<LinkButton to="/vakalar">Vakalara dön</LinkButton>}
        />
      </>
    );
  }
  return <CaseView key={c.id} study={c} />;
}

const countLines = (s: string) => s.split('\n').filter((l) => l.trim() !== '').length;

type SaveState = 'idle' | 'saving' | 'saved';

function CaseView({ study }: { study: CaseStudy }) {
  const key = 'case:' + study.id;
  const narrow = useIsNarrow();
  const initial = useRef(readStorage<CaseRecord | null>(key, null)).current;

  const [notes, setNotes] = useState(initial?.notes ?? '');
  const [revealed, setRevealed] = useState(!!initial?.revealed);
  const [found, setFound] = useState<number[]>(Array.isArray(initial?.found) ? initial.found : []);
  const [saveState, setSaveState] = useState<SaveState>(initial?.notes?.trim() ? 'saved' : 'idle');
  const [confirmEmpty, setConfirmEmpty] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);
  const [editing, setEditing] = useState(false);

  const latest = useRef({ notes, revealed, found });
  const timer = useRef<number | undefined>(undefined);
  const dirty = useRef(false);
  const mounted = useRef(true);

  const write = (silent = false) => {
    window.clearTimeout(timer.current);
    const { notes: n, revealed: r, found: f } = latest.current;
    if (!n.trim() && !r && f.length === 0) removeStorage(key);
    else writeStorage<CaseRecord>(key, { notes: n, revealed: r, found: f, updatedAt: new Date().toISOString() });
    dirty.current = false;
    if (!silent && mounted.current) setSaveState(n.trim() ? 'saved' : 'idle');
  };

  const scheduleSave = () => {
    dirty.current = true;
    setSaveState('saving');
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => write(), DEBOUNCE_MS);
  };

  // Sekme kapanır / sayfa değişirse bekleyen notu kaybetme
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

  const toggleFound = (i: number) => {
    const next = found.includes(i) ? found.filter((x) => x !== i) : [...found, i].sort((a, b) => a - b);
    setFound(next);
    latest.current.found = next;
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
    window.setTimeout(() => document.getElementById('case-notes')?.focus(), 0);
  };

  const idx = cases.findIndex((c) => c.id === study.id);
  const nextCase = cases.length > 1 ? cases[(idx + 1) % cases.length] : undefined;
  const lineCount = countLines(notes);
  const foundValid = found.filter((i) => i >= 0 && i < study.errors.length);

  const statusText = saveState === 'saving' ? 'Kaydediliyor…' : saveState === 'saved' ? 'Kaydedildi' : '';

  const editor = (
    <div className="case-write">
      <Textarea
        id="case-notes"
        label="Tespitlerin"
        hint="Her hatayı ayrı satıra yaz."
        placeholder="Örn. Tek egzersiz kullanılmış; çoklu simülasyon yok."
        value={notes}
        rows={6}
        onChange={(e) => changeNotes(e.target.value)}
        onKeyDown={(e) => {
          if ((e.ctrlKey || e.metaKey) && e.key === 'Enter' && !revealed) {
            e.preventDefault();
            requestReveal();
          }
        }}
      />
      <p className="case-write__status">
        <span aria-live="polite">{statusText}</span>
        {statusText && ' · '}
        <span>{lineCount} tespit</span>
      </p>
    </div>
  );

  const deleteBlock = notes.trim() !== '' && (
    <div className="case-delete">
      {confirmDelete ? (
        <div ref={confirmRef} className="case-confirm case-confirm--danger" role="alertdialog" aria-labelledby="case-del-title">
          <p id="case-del-title">{revealed ? 'Notların silinecek. Uzman teşhisi açık kalır.' : 'Notların silinecek.'}</p>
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
        <h2>Senin tespitlerin</h2>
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
        <p className="case-muted">Henüz tespit yazmadın.</p>
      )}
      {deleteBlock}
    </div>
  );

  const expert: ReactNode = (
    <div className="case-expert">
      <h2>Uzman teşhisi</h2>
      <p className="case-expert__count" role="status">
        {foundValid.length}/{study.errors.length} hatayı buldun
      </p>
      <ul className="case-errors">
        {study.errors.map((er, i) => (
          <li key={i} className="case-error">
            <h3>{er.title}</h3>
            <p>{er.detail}</p>
            <Checkbox label="Bunu ben de bulmuştum" checked={found.includes(i)} onChange={() => toggleFound(i)} />
          </li>
        ))}
      </ul>
    </div>
  );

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

      <PageHeader title={study.title} lead={study.sector} />

      <section className="case-section" aria-labelledby="case-scenario">
        <h2 id="case-scenario">Senaryo</h2>
        <p className="case-scenario">{study.scenario}</p>
      </section>

      {!revealed ? (
        <section className="case-section" aria-labelledby="case-first">
          <h2 id="case-first">Önce sen bul</h2>
          {editor}
          {deleteBlock}
          {confirmEmpty ? (
            <div ref={confirmRef} className="case-confirm" role="alertdialog" aria-labelledby="case-empty-title" aria-describedby="case-empty-body">
              <p id="case-empty-title" className="case-confirm__title">
                <Info size={18} aria-hidden="true" /> Henüz tespit yazmadın.
              </p>
              <p id="case-empty-body">Önce kendin denemen öğrenmeyi artırır.</p>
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
                Uzman teşhisini göster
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
                defaultValue="expert"
                items={[
                  { id: 'yours', label: 'Senin notların', content: yours },
                  { id: 'expert', label: 'Uzman teşhisi', content: expert },
                ]}
              />
            ) : (
              <div className="case-compare">
                {yours}
                {expert}
              </div>
            )}
          </section>

          <section className="case-section" aria-labelledby="case-fixes">
            <h2 id="case-fixes">Düzeltmeler</h2>
            <ul className="case-fixes">
              {study.fixes.map((f, i) => (
                <li key={i}>
                  <CheckCircle2 size={18} aria-hidden="true" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </section>

          <div className="case-cta">
            {nextCase ? (
              <LinkButton to={`/vakalar/${nextCase.id}`} variant="primary">
                Sıradaki vaka
              </LinkButton>
            ) : (
              <LinkButton to="/vakalar" variant="primary">
                Tüm vakalar
              </LinkButton>
            )}
            {nextCase && <p className="case-cta__hint">{nextCase.title}</p>}
          </div>
        </>
      )}
    </div>
  );
}
