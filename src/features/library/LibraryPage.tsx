import { Link } from 'react-router-dom';
import { BookOpen, CheckCircle2, Circle } from 'lucide-react';
import { articles } from '../../data';
import { LinkButton, PageHeader } from '../../components/ui';
import { useProgress } from '../../lib/progress';
import { readStorage } from '../../lib/useLocalStorage';
import { getRawArticle } from '../../lib/rawArticles';
import './refList.css';
import './library.css';

export interface ReadRecord {
  read: boolean;
  pct: number;
  updatedAt?: string;
}

type Status = 'unread' | 'reading' | 'read';

function statusOf(read: boolean, pct: number): Status {
  if (read) return 'read';
  return pct >= 1 ? 'reading' : 'unread';
}

export default function LibraryPage() {
  const { readArticles } = useProgress();

  const rows = articles
    .slice()
    .sort((a, b) => a.no - b.no)
    .map((a) => {
      const rec = readStorage<ReadRecord>('read:' + a.slug, { read: false, pct: 0 });
      const read = rec.read || readArticles.includes(a.slug);
      const pct = Math.min(100, Math.max(0, Math.round(rec.pct || 0)));
      return { article: a, read, pct, status: statusOf(read, pct), missing: !getRawArticle(a.fileName) };
    });

  const next = rows.find((r) => !r.read);
  const allRead = rows.length > 0 && !next;
  const resuming = next ? next.status === 'reading' && next.pct > 5 : false;

  return (
    <>
      <PageHeader
        title="Kütüphane"
        lead="Sekiz bölüm, tek yerde. Sırayla ya da ihtiyacın olan bölümden başla."
        actions={
          next ? (
            <LinkButton
              variant="primary"
              className="lib-cta"
              to={`/kutuphane/${next.article.slug}`}
              icon={<BookOpen size={18} aria-hidden="true" />}
            >
              {resuming ? `Devam et · %${next.pct}` : `Sıradaki bölümü oku: ${next.article.title}`}
            </LinkButton>
          ) : undefined
        }
      />

      {allRead && (
        <p className="lib-done" role="status">
          <CheckCircle2 size={20} aria-hidden="true" />
          <span>Tüm bölümleri okudun.</span>
        </p>
      )}

      <ol className="ref-list" aria-label="Kütüphane bölümleri">
        {rows.map(({ article: a, status, pct, missing }) => (
          <li key={a.slug}>
            <Link className="ref-row" to={`/kutuphane/${a.slug}`}>
              <span className="ref-row__no">{String(a.no).padStart(2, '0')}</span>
              <span className="ref-row__main">
                <span className="ref-row__title">{a.title}</span>
                <span className="ref-row__text ref-row__text--clamp2">{a.summary}</span>
              </span>
              <span className="ref-row__meta">
                <span className="ref-row__meta-line tabular-nums">{a.readingMinutes} dk</span>
                <span className={`lib-status lib-status--${status}`}>
                  {status === 'read' && <CheckCircle2 size={16} aria-hidden="true" />}
                  {status === 'reading' && <BookOpen size={16} aria-hidden="true" />}
                  {status === 'unread' && <Circle size={16} aria-hidden="true" />}
                  <span>
                    {status === 'read' && 'Okundu'}
                    {status === 'reading' && `Okunuyor %${pct}`}
                    {status === 'unread' && 'Okunmadı'}
                  </span>
                </span>
                {missing && <span className="lib-missing">Bu bölümün metni yüklenemedi.</span>}
              </span>
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
