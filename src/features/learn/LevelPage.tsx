import { useMemo, type ReactNode } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, CheckCircle2, ChevronRight, Circle, Clock, Users } from 'lucide-react';
import { Button, EmptyState, LinkButton, PageHeader } from '../../components/ui';
import { articles, getLevel, levels } from '../../data';
import type { Level } from '../../data/types';
import { useProgress } from '../../lib/progress';
import { readStorage, useLocalStorage } from '../../lib/useLocalStorage';
import { QuizView } from './QuizView';
import { QUIZ_SIZE, currentIndex, isInProgress, withFreshSession, type UrlMode } from './quizStore';
import { useIsNarrow, useStorageTick, type QuizRecord, type ReadRecord } from './records';
import './learn.css';

export default function LevelPage() {
  const { levelId = '' } = useParams();
  const level = getLevel(levelId);
  if (!level) {
    return (
      <>
        <PageHeader title="Öğrenme yolu" />
        <EmptyState
          title="Bu seviye bulunamadı."
          description="Adres değişmiş olabilir. Öğrenme yolundan bir seviye seç."
          action={<LinkButton to="/ogren">Öğrenme yoluna dön</LinkButton>}
        />
      </>
    );
  }
  // Seviye değişince (Sıradaki seviye) durum sıfırlansın
  return <LevelView key={level.id} level={level} />;
}

function parseMode(v: string | null): UrlMode | null {
  return v === '1' || v === 'wrong' ? v : null;
}

function LevelView({ level }: { level: Level }) {
  const [params, setParams] = useSearchParams();
  const [record, setRecord] = useLocalStorage<QuizRecord | null>('quiz:' + level.id, null);
  const mode = parseMode(params.get('test'));
  const quizOk = level.quiz.length === QUIZ_SIZE;

  if (mode && !quizOk) return <DataError />;
  if (mode) return <QuizView level={level} record={record} setRecord={setRecord} urlMode={mode} />;

  return <Overview level={level} record={record} setRecord={setRecord} openTest={(m) => setParams({ test: m })} quizOk={quizOk} />;
}

function DataError() {
  return (
    <>
      <PageHeader title="Öğrenme yolu" />
      <EmptyState
        title="Bu seviyenin testi eksik yüklendi."
        description="Sayfayı yenile; sürerse Öğrenme yoluna dön."
        action={<LinkButton to="/ogren">Öğrenme yoluna dön</LinkButton>}
      />
    </>
  );
}

type ModState = 'read' | 'reading' | 'unread';

interface OverviewProps {
  level: Level;
  record: QuizRecord | null;
  setRecord: (next: QuizRecord | null) => void;
  openTest: (m: UrlMode) => void;
  quizOk: boolean;
}

function Overview({ level, record, setRecord, openTest, quizOk }: OverviewProps) {
  const narrow = useIsNarrow();
  const tick = useStorageTick();
  const { readArticles, quizScores } = useProgress();
  const levelNo = levels.findIndex((l) => l.id === level.id) + 1;
  const nextLevel = levels[levelNo] as Level | undefined;

  const modules = useMemo(
    () =>
      level.articleSlugs.flatMap((slug) => {
        const article = articles.find((a) => a.slug === slug);
        if (!article) return [];
        const rec = readStorage<ReadRecord | null>('read:' + slug, null);
        const done = readArticles.includes(slug) || !!rec?.read;
        const pct = Math.round(Number(rec?.pct) || 0);
        const state: ModState = done ? 'read' : pct > 0 ? 'reading' : 'unread';
        return [{ article, state, pct }];
      }),
    // tick: ham read:* kayıtlarının değişimi
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [level, readArticles, tick],
  );
  const readCount = modules.filter((m) => m.state === 'read').length;
  const noneStarted = modules.every((m) => m.state === 'unread');

  const session = record?.session;
  const inProgress = isInProgress(session);
  const best = Math.max(quizScores[level.id]?.best ?? 0, record?.best ?? 0);
  const attempted = (record?.attempts ?? 0) > 0 || quizScores[level.id] !== undefined;
  const wrongN = record?.lastWrongIds.length ?? 0;
  const firstModule = modules[0]?.article;

  const startFull = () => {
    const fresh = withFreshSession(record, level, 'full');
    if (fresh) setRecord(fresh);
    openTest('1');
  };
  const startWrong = () => {
    const fresh = withFreshSession(record, level, 'wrong');
    if (fresh) setRecord(fresh);
    openTest('wrong');
  };

  let primary: ReactNode = null;
  let secondary: ReactNode = null;
  if (quizOk) {
    if (inProgress && session) {
      primary = <Button variant="primary" onClick={() => openTest(session.mode === 'full' ? '1' : 'wrong')}>{`Teste devam et (${currentIndex(session) + 1}. soru)`}</Button>;
      secondary = <Button variant="secondary" onClick={startFull}>Baştan başla</Button>;
    } else if (attempted) {
      if (wrongN > 0) {
        primary = <Button variant="primary" onClick={startWrong}>{`Yanlışları tekrar et (${wrongN})`}</Button>;
      } else if (nextLevel) {
        primary = (
          <LinkButton to={`/ogren/${nextLevel.id}`} variant="primary">
            {`Sıradaki seviye: ${nextLevel.title}`}
          </LinkButton>
        );
      } else {
        primary = <LinkButton to="/ogren" variant="primary">Öğrenme yoluna dön</LinkButton>;
      }
      secondary = <Button variant="secondary" onClick={startFull}>Testi yeniden çöz</Button>;
    } else if (noneStarted && firstModule) {
      primary = (
        <LinkButton to={`/kutuphane/${firstModule.slug}`} variant="primary" icon={<ArrowRight size={18} aria-hidden="true" />}>
          {`İlk modülü oku: ${firstModule.title}`}
        </LinkButton>
      );
      secondary = <Button variant="secondary" onClick={startFull}>Testi şimdi çöz</Button>;
    } else {
      primary = <Button variant="primary" onClick={startFull}>Testi başlat</Button>;
    }
  }

  const goals = level.objectives;

  return (
    <div className="lvl">
      <nav aria-label="Bulunduğun yer" className="lvl-crumbs">
        <ol>
          <li>
            <Link to="/ogren">Öğrenme yolu</Link>
          </li>
          <li aria-hidden="true" className="lvl-crumbs__sep">
            <ChevronRight size={16} />
          </li>
          <li aria-current="page">Seviye {levelNo}</li>
        </ol>
      </nav>

      <PageHeader title={level.title} lead={level.subtitle} />
      <p className="lvl-meta">
        <span>
          <Clock size={16} aria-hidden="true" /> {level.duration}
        </span>
        <span>
          <Users size={16} aria-hidden="true" /> {level.audience}
        </span>
      </p>

      <section className="lvl-section" aria-labelledby="lvl-goals">
        {narrow ? (
          <details className="lvl-goals" open={levelNo === 1}>
            <summary id="lvl-goals">Öğrenme hedefleri</summary>
            <ul>
              {goals.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </details>
        ) : (
          <>
            <h2 id="lvl-goals">Öğrenme hedefleri</h2>
            <ul className="lvl-goals__list">
              {goals.map((g) => (
                <li key={g}>{g}</li>
              ))}
            </ul>
          </>
        )}
      </section>

      <section className="lvl-section" aria-labelledby="lvl-modules">
        <h2 id="lvl-modules">Okuyacağın bölümler</h2>
        <ul className="lvl-rows">
          {modules.map(({ article, state, pct }) => (
            <li key={article.slug}>
              <Link to={`/kutuphane/${article.slug}`} className="lvl-row">
                <span className="lvl-row__title">{article.title}</span>
                <span className="lvl-row__meta">{article.readingMinutes} dk</span>
                <span className={`lvl-row__state lvl-row__state--${state}`}>
                  {state === 'read' ? <CheckCircle2 size={16} aria-hidden="true" /> : state === 'reading' ? <BookOpen size={16} aria-hidden="true" /> : <Circle size={16} aria-hidden="true" />}
                  {state === 'read' ? 'Okundu' : state === 'reading' ? `Okunuyor %${pct}` : 'Okunmadı'}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {level.extraLinks.length > 0 && (
        <section className="lvl-section" aria-labelledby="lvl-practice">
          <h2 id="lvl-practice">İlgili pratik</h2>
          <ul className="lvl-rows">
            {level.extraLinks.slice(0, 4).map((l) => (
              <li key={l.to}>
                <Link to={l.to} className="lvl-row lvl-row--simple">
                  <span className="lvl-row__title">{l.label}</span>
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section className="lvl-section lvl-test" aria-labelledby="lvl-test">
        <h2 id="lvl-test">Test</h2>
        {quizOk ? (
          <>
            <p className="lvl-test__status">
              {attempted ? `Test: en iyi ${best}/5` : '5 soru. Her sorudan sonra açıklamayı görürsün.'}
              {readCount > 0 && ` · Okuma: ${readCount}/${modules.length} modül`}
              {attempted && wrongN > 0 && ' · Yanlışlarını tekrar edebilirsin'}
            </p>
            <div className="lvl-cta">
              {primary}
              {secondary}
            </div>
          </>
        ) : (
          <EmptyState
            title="Bu seviyenin testi eksik yüklendi."
            description="Sayfayı yenile; sürerse Öğrenme yoluna dön."
            action={<LinkButton to="/ogren">Öğrenme yoluna dön</LinkButton>}
          />
        )}
      </section>
    </div>
  );
}
