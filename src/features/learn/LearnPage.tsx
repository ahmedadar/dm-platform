import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, CheckCircle2, Circle, Info, RotateCcw, BookOpen } from 'lucide-react';
import { Badge, EmptyState, LinkButton, PageHeader } from '../../components/ui';
import { levels } from '../../data';
import type { Level } from '../../data/types';
import { useProgress } from '../../lib/progress';
import { getRecommendedLevel, isRead, levelAttempted, levelBest, readProgressInput, type ProgressInput } from '../home/resumeLogic';
import { useStorageTick } from './records';
import './learn.css';

interface Status {
  icon: 'none' | 'read' | 'test' | 'review';
  text: string;
}

function statusOf(level: Level, input: ProgressInput): Status[] {
  const out: Status[] = [];
  const total = level.articleSlugs.length;
  const read = level.articleSlugs.filter((s) => isRead(input, s)).length;
  if (read > 0) out.push({ icon: 'read', text: `Okuma: ${read}/${total} modül` });
  if (levelAttempted(input, level.id)) {
    out.push({ icon: 'test', text: `Test: en iyi ${levelBest(input, level.id)}/5` });
    if ((input.quiz[level.id]?.lastWrongIds?.length ?? 0) > 0) {
      out.push({ icon: 'review', text: 'Yanlışlarını tekrar edebilirsin' });
    }
  }
  return out.length ? out : [{ icon: 'none', text: 'Başlanmadı' }];
}

const STATUS_ICON = { none: Circle, read: BookOpen, test: CheckCircle2, review: RotateCcw } as const;

export default function LearnPage() {
  const tick = useStorageTick();
  const { readArticles, quizScores, simScores } = useProgress();
  const input = useMemo(
    () => readProgressInput(Date.now(), { readArticles, quizScores, simScores }),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [tick, readArticles, quizScores, simScores],
  );

  if (levels.length === 0) {
    return (
      <>
        <PageHeader title="Öğrenme yolu" />
        <EmptyState
          title="Öğrenme yolu yüklenemedi"
          description="Sayfayı yenile; sürerse Ana sayfaya dön."
          action={<LinkButton to="/">Ana sayfaya dön</LinkButton>}
        />
      </>
    );
  }

  const recommended = getRecommendedLevel(input)?.id;

  return (
    <div className="learn">
      <PageHeader
        title="Öğrenme yolu"
        lead="Üç seviye, her biri okuma modülleri ve 5 soruluk testten oluşur. Hepsi açık; sıra yalnızca öneridir."
      />
      <ol className="learn-list">
        {levels.map((level, i) => {
          const n = i + 1;
          const statuses = statusOf(level, input);
          const isRec = level.id === recommended;
          const earlierOpen = levels.slice(0, i).find((l) => !levelAttempted(input, l.id));
          const started = levelAttempted(input, level.id) || level.articleSlugs.some((s) => isRead(input, s)) || !!input.quiz[level.id]?.session;
          const body = (
            <>
              <span className="learn-row__no" aria-hidden="true">
                {n}
              </span>
              <div className="learn-row__main">
                <h2 className="learn-row__title">
                  <span className="sr-only">Seviye {n}: </span>
                  {level.title}
                  {isRec && <Badge tone="accent">Önerilen</Badge>}
                </h2>
                <p className="learn-row__subtitle">{level.subtitle}</p>
                <p className="learn-row__meta">
                  {level.duration} · {level.audience}
                </p>
                <ul className="learn-row__status">
                  {statuses.map((s) => {
                    const Icon = STATUS_ICON[s.icon];
                    return (
                      <li key={s.text}>
                        <Icon size={16} aria-hidden="true" />
                        <span>{s.text}</span>
                      </li>
                    );
                  })}
                </ul>
                {earlierOpen && (
                  <p className="learn-row__order">
                    <Info size={16} aria-hidden="true" />
                    <span>Önce Seviye {levels.indexOf(earlierOpen) + 1} önerilir. Yine de devam edebilirsin.</span>
                  </p>
                )}
              </div>
            </>
          );
          return isRec ? (
            <li key={level.id} className="learn-row learn-row--rec">
              {body}
              <div className="learn-row__action">
                <LinkButton to={`/ogren/${level.id}`} variant="primary">
                  {started ? `Seviye ${n}'e devam et` : 'Başla'}
                </LinkButton>
              </div>
            </li>
          ) : (
            <li key={level.id} className="learn-row">
              <Link to={`/ogren/${level.id}`} className="learn-row__link">
                {body}
                <ChevronRight className="learn-row__chevron" size={20} aria-hidden="true" />
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
