import { useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, SearchX, X } from 'lucide-react';
import { glossary } from '../../data';
import { Button, EmptyState, PageHeader } from '../../components/ui';
import { normalize } from '../../lib/searchIndex';
import '../library/refList.css';
import './glossary.css';

const INDEX = glossary.map((g) => ({ g, hay: normalize(`${g.tr} ${g.en} ${g.definition}`) }));

export default function GlossaryPage() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';

  const setQ = (value: string) => {
    const next = new URLSearchParams(params);
    if (value) next.set('q', value);
    else next.delete('q');
    setParams(next, { replace: true });
  };

  // Açılışta aramaya odaklan (rota odağı h1'e taşındıktan sonra).
  useEffect(() => {
    const t = window.setTimeout(() => document.getElementById('gloss-q')?.focus(), 60);
    return () => window.clearTimeout(t);
  }, []);

  const tokens = normalize(q).split(' ').filter(Boolean);
  const results = tokens.length ? INDEX.filter((x) => tokens.every((t) => x.hay.includes(t))).map((x) => x.g) : glossary;

  return (
    <>
      <PageHeader title="Sözlük" lead="Platformda geçen terimlerin Türkçe ve İngilizce karşılıkları." />

      <div className="gloss-search">
        <label className="gloss-search__label" htmlFor="gloss-q">
          Terim ara (Türkçe ya da İngilizce)
        </label>
        <div className="gloss-search__box">
          <Search size={18} aria-hidden="true" className="gloss-search__icon" />
          <input
            id="gloss-q"
            type="search"
            className="ui-control gloss-search__input"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            autoComplete="off"
            spellCheck={false}
            aria-describedby="gloss-count"
          />
        </div>
        <p id="gloss-count" className="gloss-count tabular-nums" aria-live="polite">
          {results.length} terim
        </p>
      </div>

      {results.length === 0 ? (
        <EmptyState
          icon={<SearchX size={28} />}
          title={`“${q}” bulunamadı.`}
          description="Daha kısa bir sözcük dene ya da aramayı temizle."
          action={
            <Button
              variant="secondary"
              onClick={() => {
                setQ('');
                document.getElementById('gloss-q')?.focus();
              }}
              icon={<X size={18} aria-hidden="true" />}
            >
              Aramayı temizle
            </Button>
          }
        />
      ) : (
        <dl className="gloss-list">
          {results.map((g) => (
            <div key={g.tr} className="gloss-item">
              <dt>
                <span className="gloss-item__tr">{g.tr}</span> <span className="gloss-item__en">({g.en})</span>
              </dt>
              <dd>{g.definition}</dd>
            </div>
          ))}
        </dl>
      )}
    </>
  );
}
