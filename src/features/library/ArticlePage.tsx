import { useCallback, useEffect, useMemo, useRef, useState, type MouseEvent } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, ListTree, Lightbulb, X, FileQuestion } from 'lucide-react';
import { articles } from '../../data';
import { Button, EmptyState, EvidenceBadge, LinkButton, PageHeader, ProgressBar } from '../../components/ui';
import type { EvidenceLevel } from '../../data/types';
import { useFocusTrap } from '../../components/layout/useFocusTrap';
import { extractToc, MarkdownView, type TocItem } from '../../lib/markdown';
import { getRawArticle } from '../../lib/rawArticles';
import { useProgress } from '../../lib/progress';
import { readStorage, writeStorage } from '../../lib/useLocalStorage';
import { Breadcrumb } from './Breadcrumb';
import type { ReadRecord } from './LibraryPage';
import './library.css';

/** `./02-yetkinlik-kutuphanesi.md#x` gibi bağlantıları kütüphane rotasına çevirir. */
function resolveArticleLink(href: string): string | undefined {
  const file = href.split('#')[0].split('?')[0].split('/').pop();
  if (!file || !file.toLowerCase().endsWith('.md')) return undefined;
  const target = articles.find((a) => a.fileName === file);
  return target ? `/kutuphane/${target.slug}` : undefined;
}

const BADGES: { level: EvidenceLevel; text: string }[] = [
  { level: 'guclu', text: 'Hakemli meta-analizlerle doğrulanmış bulgu.' },
  { level: 'standart', text: 'Uluslararası standart, mesleki ilke veya mevzuata dayanır.' },
  { level: 'uygulayici', text: 'Saha pratiğine dayanır; kurumuna göre uyarlaman gerekir.' },
  { level: 'sinirli', text: 'Literatür sınırlı; tek bir değer doğrulanamadı.' },
];

interface TocGroup {
  h2: TocItem;
  children: TocItem[];
}

function groupToc(items: TocItem[]): TocGroup[] {
  const groups: TocGroup[] = [];
  for (const it of items) {
    if (it.level === 2) groups.push({ h2: it, children: [] });
    else if (groups.length > 0) groups[groups.length - 1].children.push(it);
  }
  return groups;
}

function focusHeading(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ block: 'start' });
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
  el.focus({ preventScroll: true });
}

interface TocListProps {
  groups: TocGroup[];
  activeId: string | null;
  activeH2: string | null;
  onSelect: (id: string) => void;
}

function TocList({ groups, activeId, activeH2, onSelect }: TocListProps) {
  const click = (id: string) => (e: MouseEvent) => {
    e.preventDefault(); // HashRouter'ı bozmasın
    onSelect(id);
  };
  return (
    <ul className="toc__list">
      {groups.map(({ h2, children }) => (
        <li key={h2.id}>
          <a
            className="toc__link"
            href={`#${h2.id}`}
            onClick={click(h2.id)}
            aria-current={activeId === h2.id ? 'location' : undefined}
          >
            {h2.text}
          </a>
          {activeH2 === h2.id && children.length > 0 && (
            <ul className="toc__sub">
              {children.map((c) => (
                <li key={c.id}>
                  <a
                    className="toc__link"
                    href={`#${c.id}`}
                    onClick={click(c.id)}
                    aria-current={activeId === c.id ? 'location' : undefined}
                  >
                    {c.text}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}

function TocSheet({
  groups,
  activeId,
  activeH2,
  pct,
  onSelect,
  onClose,
}: TocListProps & { pct: number; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useFocusTrap(ref, true, onClose);
  useEffect(() => {
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, []);
  return (
    <div className="toc-sheet">
      <div className="toc-sheet__backdrop" onClick={onClose} aria-hidden="true" />
      <div className="toc-sheet__panel" ref={ref} role="dialog" aria-modal="true" aria-label="İçindekiler" tabIndex={-1}>
        <div className="toc-sheet__head">
          <strong>
            İçindekiler <span className="toc__pct tabular-nums">%{pct}</span>
          </strong>
          <Button variant="ghost" size="sm" onClick={onClose} aria-label="İçindekiler'i kapat" icon={<X size={18} aria-hidden="true" />} />
        </div>
        <nav aria-label="İçindekiler">
          <div className="toc">
            <TocList groups={groups} activeId={activeId} activeH2={activeH2} onSelect={onSelect} />
          </div>
        </nav>
      </div>
    </div>
  );
}

export default function ArticlePage() {
  const { slug = '' } = useParams();
  const article = articles.find((a) => a.slug === slug);
  const raw = article ? getRawArticle(article.fileName) : undefined;

  if (!article || !raw) {
    return (
      <>
        <PageHeader title="Kütüphane" />
        <EmptyState
          icon={<FileQuestion size={32} />}
          title={article ? 'Bu bölümün metni yüklenemedi.' : 'Bu bölüm bulunamadı.'}
          description="Kütüphaneye dönüp başka bir bölüm seçebilirsin."
          action={
            <LinkButton variant="primary" to="/kutuphane">
              Kütüphaneye dön
            </LinkButton>
          }
        />
      </>
    );
  }
  // slug değişince tüm okuyucu durumu sıfırlansın
  return <Reader key={article.slug} slug={article.slug} raw={raw} />;
}

function Reader({ slug, raw }: { slug: string; raw: string }) {
  const article = articles.find((a) => a.slug === slug)!;
  const sorted = useMemo(() => articles.slice().sort((a, b) => a.no - b.no), []);
  const idx = sorted.findIndex((a) => a.slug === slug);
  const prev = idx > 0 ? sorted[idx - 1] : undefined;
  const next = idx < sorted.length - 1 ? sorted[idx + 1] : undefined;
  const evidenceArticle = sorted.find((a) => a.no === 8);

  // Bölümün kendi başlığı PageHeader'da; markdown'daki ilk H1 yinelenmesin.
  const source = useMemo(() => raw.replace(/^\s*#\s+[^\r\n]*\r?\n/, ''), [raw]);
  const groups = useMemo(() => groupToc(extractToc(source, 2, 3)), [source]);
  const flat = useMemo(() => groups.flatMap((g) => [g.h2, ...g.children]), [groups]);

  const { readArticles, markArticleRead, unmarkArticleRead } = useProgress();
  const initial = useMemo(() => readStorage<ReadRecord>('read:' + slug, { read: false, pct: 0 }), [slug]);
  const read = readArticles.includes(slug);
  const [pct, setPct] = useState(() => Math.round(initial.pct || 0));
  const [showResume, setShowResume] = useState(() => !initial.read && initial.pct > 5 && initial.pct < 95);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [activeId, setActiveId] = useState<string | null>(flat[0]?.id ?? null);

  const contentRef = useRef<HTMLDivElement>(null);
  const pctRef = useRef(pct);
  const readRef = useRef(read);
  readRef.current = read;
  const movedRef = useRef(false);

  const persist = useCallback(
    (nextPct: number, nextRead: boolean) => {
      writeStorage<ReadRecord>('read:' + slug, { read: nextRead, pct: nextPct, updatedAt: new Date().toISOString() });
    },
    [slug],
  );

  // Kaydırma: yüzdeyi hesapla, 1 sn throttle ile kaydet.
  useEffect(() => {
    let timer: number | undefined;
    let dirty = false;
    const flush = () => {
      timer = undefined;
      if (!dirty) return;
      dirty = false;
      persist(pctRef.current, readRef.current);
    };
    const onScroll = () => {
      const el = contentRef.current;
      if (!el) return;
      if (window.scrollY >= 4) movedRef.current = true;
      if (!movedRef.current) return; // sayfa açılışındaki scroll-to-top kayıtlı konumu ezmesin
      const rect = el.getBoundingClientRect();
      const span = rect.height - window.innerHeight;
      const p = span <= 0 ? (rect.bottom <= window.innerHeight ? 100 : 0) : Math.min(100, Math.max(0, Math.round((-rect.top / span) * 100)));
      if (p === pctRef.current) return;
      pctRef.current = p;
      setPct(p);
      dirty = true;
      if (timer === undefined) timer = window.setTimeout(flush, 1000);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (timer !== undefined) window.clearTimeout(timer);
      flush();
    };
  }, [persist]);

  // Aktif başlık: IntersectionObserver
  useEffect(() => {
    if (flat.length === 0) return;
    const els = flat.map((h) => document.getElementById(h.id)).filter((e): e is HTMLElement => !!e);
    if (els.length === 0) return;
    const inBand = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          const i = els.indexOf(e.target as HTMLElement);
          if (i < 0) continue;
          if (e.isIntersecting) {
            inBand.add(e.target);
            setActiveId(els[i].id);
          } else if (inBand.delete(e.target) && e.boundingClientRect.top > 0 && i > 0) {
            setActiveId(els[i - 1].id); // bandın altına çıktı → bir önceki başlık aktif
          }
        }
      },
      { rootMargin: '-10% 0px -75% 0px', threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [flat]);

  const activeH2 = useMemo(() => {
    if (!activeId) return null;
    let current: string | null = null;
    for (const h of flat) {
      if (h.level === 2) current = h.id;
      if (h.id === activeId) return current;
    }
    return null;
  }, [flat, activeId]);

  const selectHeading = useCallback((id: string) => {
    setSheetOpen(false);
    // Sheet kapanınca odak iadesi bittikten sonra başlığa git.
    window.setTimeout(() => focusHeading(id), 0);
  }, []);

  const resume = () => {
    const el = contentRef.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = Math.max(0, el.offsetHeight - window.innerHeight);
    window.scrollTo({ top: top + (initial.pct / 100) * span });
    movedRef.current = true;
    setShowResume(false);
  };

  const toggleRead = () => {
    if (read) {
      unmarkArticleRead(slug);
      persist(pctRef.current, false);
    } else {
      markArticleRead(slug);
      persist(Math.max(pctRef.current, 100), true);
      pctRef.current = Math.max(pctRef.current, 100);
      setPct(pctRef.current);
      setShowResume(false);
    }
  };

  const status = read ? 'read' : pct >= 1 ? 'reading' : 'unread';

  const toggleBtn = (primary: boolean) => (
    <Button
      variant={read ? 'secondary' : primary ? 'primary' : 'secondary'}
      aria-pressed={read}
      onClick={toggleRead}
      icon={<CheckCircle2 size={18} aria-hidden="true" />}
    >
      {read ? 'Okundu · Geri al' : 'Okundu işaretle'}
    </Button>
  );

  return (
    <>
      <div className="reader-bar">
        <ProgressBar value={pct} label={`Okuma ilerlemesi: %${pct}`} />
      </div>

      <Breadcrumb items={[{ label: 'Kütüphane', to: '/kutuphane' }, { label: `Bölüm ${article.no}` }]} />

      <PageHeader title={article.title} actions={toggleBtn(false)} />

      <p className="reader-meta">
        <span className="reader-meta__item tabular-nums">{article.readingMinutes} dk</span>
        <span className={`reader-meta__item reader-meta__item--${status}`}>
          {status === 'read' && <CheckCircle2 size={16} aria-hidden="true" />}
          {status === 'reading' && <BookOpen size={16} aria-hidden="true" />}
          {status === 'read' ? 'Okundu' : status === 'reading' ? `Okunuyor %${pct}` : 'Okunmadı'}
        </span>
      </p>

      {showResume && !read && (
        <p className="reader-resume">
          <button type="button" onClick={resume}>
            <ArrowRight size={16} aria-hidden="true" />
            <span>Kaldığın yerden devam et (%{initial.pct})</span>
          </button>
        </p>
      )}

      {groups.length > 0 && (
        <div className="toc-toggle-wrap">
          <Button
            variant="secondary"
            onClick={() => setSheetOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={sheetOpen}
            icon={<ListTree size={18} aria-hidden="true" />}
          >
            İçindekiler
          </Button>
        </div>
      )}
      {sheetOpen && (
        <TocSheet
          groups={groups}
          activeId={activeId}
          activeH2={activeH2}
          pct={pct}
          onSelect={selectHeading}
          onClose={() => setSheetOpen(false)}
        />
      )}

      <div className="reader-layout">
        <div className="reader-main">
          <div ref={contentRef} className="reader-body">
            <MarkdownView source={source} resolveLink={resolveArticleLink} />
          </div>

          <div className="reader-end">
            <div className="reader-end__actions">
              {toggleBtn(true)}
              {read &&
                (next ? (
                  <LinkButton variant="primary" to={`/kutuphane/${next.slug}`} icon={<ArrowRight size={18} aria-hidden="true" />}>
                    Sonraki bölüm
                  </LinkButton>
                ) : (
                  <LinkButton variant="primary" to="/kutuphane">
                    Kütüphaneye dön
                  </LinkButton>
                ))}
            </div>
            {pct >= 90 && !read && (
              <p className="reader-end__hint" role="status">
                <Lightbulb size={16} aria-hidden="true" />
                <span>Bölümü bitirdin gibi görünüyor.</span>
              </p>
            )}
          </div>

          <nav className="reader-nav" aria-label="Bölümler arası gezinme">
            {prev && (
              <Link className="reader-nav__link reader-nav__link--prev" to={`/kutuphane/${prev.slug}`}>
                <span className="reader-nav__dir">
                  <ArrowLeft size={14} aria-hidden="true" /> Önceki
                </span>
                <span className="reader-nav__title">{prev.title}</span>
              </Link>
            )}
            {next ? (
              <Link className="reader-nav__link reader-nav__link--next" to={`/kutuphane/${next.slug}`}>
                <span className="reader-nav__dir">
                  Sonraki <ArrowRight size={14} aria-hidden="true" />
                </span>
                <span className="reader-nav__title">{next.title}</span>
              </Link>
            ) : (
              <Link className="reader-nav__link reader-nav__link--next" to="/kutuphane">
                <span className="reader-nav__dir">
                  Kütüphaneye dön <ArrowRight size={14} aria-hidden="true" />
                </span>
              </Link>
            )}
          </nav>

          <section className="legend" aria-labelledby="legend-title">
            <h2 className="legend__title" id="legend-title">
              Kanıt rozetleri ne demek?
            </h2>
            <ul className="legend__list">
              {BADGES.map((b) => (
                <li key={b.level}>
                  <EvidenceBadge level={b.level} />
                  <p>{b.text}</p>
                </li>
              ))}
            </ul>
            {evidenceArticle && slug !== evidenceArticle.slug && (
              <p className="legend__more">
                <Link to={`/kutuphane/${evidenceArticle.slug}`}>Kanıt matrisi (Bölüm 8.3)</Link>
              </p>
            )}
          </section>
        </div>

        {groups.length > 0 && (
          <nav className="toc toc--desktop" aria-label="İçindekiler">
            <div className="toc__head">
              <h2 className="toc__title">İçindekiler</h2>
              <span className="toc__pct tabular-nums" aria-hidden="true">
                %{pct}
              </span>
            </div>
            <TocList groups={groups} activeId={activeId} activeH2={activeH2} onSelect={selectHeading} />
          </nav>
        )}
      </div>
    </>
  );
}
