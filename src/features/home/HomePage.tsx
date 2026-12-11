import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ChevronRight, Info } from 'lucide-react';
import { Button, Callout, Card, LinkButton, PageHeader } from '../../components/ui';
import { resetProgress, useProgress } from '../../lib/progress';
import { removeStorage } from '../../lib/useLocalStorage';
import { isStorageWritable, useStorageTick } from '../learn/records';
import {
  getEntrySummaries,
  getNextStep,
  getResumeCandidate,
  hasAnyProgress,
  leftOffText,
  listDmKeys,
  readProgressInput,
} from './resumeLogic';
import './home.css';

export default function HomePage() {
  const tick = useStorageTick();
  const progress = useProgress();
  const { readArticles, quizScores, simScores } = progress;

  const state = useMemo(() => {
    const now = Date.now();
    const input = readProgressInput(now, { readArticles, quizScores, simScores });
    const first = !hasAnyProgress();
    return {
      now,
      first,
      input,
      resume: first ? null : getResumeCandidate(input),
      next: getNextStep(input),
      entries: getEntrySummaries(input, first),
    };
    // tick: ham dm: kayıtlarının (quiz, read, case...) değişimini yakalar
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tick, readArticles, quizScores, simScores]);

  const storageOk = useMemo(() => isStorageWritable(), [tick]);
  const { first, resume, next, entries, now } = state;

  return (
    <div className="home">
      {!storageOk && (
        <Callout variant="warning" title="">
          Tarayıcı ilerlemeyi kaydedemiyor. Bu oturumda devam edebilirsin; sayfayı kapatınca kayıt silinir.
        </Callout>
      )}

      <PageHeader
        title="DM Atölye"
        lead={first ? 'Değerlendirme ve Gelişim Merkezi (DM) uygulamasını yaparak öğren.' : undefined}
      />

      {first ? (
        <section className="home-start" aria-label="Başlangıç">
          <LinkButton to="/ogren/baslangic" variant="primary" icon={<ArrowRight size={18} aria-hidden="true" />}>
            Seviye 1&apos;e başla
          </LinkButton>
          <p className="home-start__alt">
            <Link to="/kutuphane" className="home-textlink">
              Bu alanda deneyimli misin? Kütüphaneye göz at <ArrowRight size={16} aria-hidden="true" />
            </Link>
          </p>
        </section>
      ) : resume ? (
        <Card as="section" aria-labelledby="home-resume-title" className="home-block">
          <h2 id="home-resume-title" className="home-block__heading">
            Kaldığın yerden devam et
          </h2>
          <p className="home-block__title">{resume.title}</p>
          {leftOffText(resume.updatedAt, now) && <p className="home-block__meta">{leftOffText(resume.updatedAt, now)}</p>}
          <div className="home-block__actions">
            <LinkButton to={resume.to} variant="primary">
              Devam et
            </LinkButton>
            {next.to !== resume.to && (
              <Link to={next.to} className="home-textlink home-block__suggest">
                Sıradaki öneri: {next.label}
              </Link>
            )}
          </div>
        </Card>
      ) : (
        <Card as="section" aria-labelledby="home-next-title" className="home-block">
          <h2 id="home-next-title" className="home-block__heading">
            Sıradaki adın
          </h2>
          {next.kind === 'done' && <p className="home-block__meta">Her şeyi tamamladın. Pratiği tazele:</p>}
          <p className="home-block__title">{next.label}</p>
          <div className="home-block__actions">
            <LinkButton to={next.to} variant="primary">
              {next.cta}
            </LinkButton>
          </div>
        </Card>
      )}

      <section className="home-entries" aria-labelledby="home-entries-title">
        <h2 id="home-entries-title" className="home-entries__heading">
          Başka bir yerden başla
        </h2>
        <ul className="home-entries__list">
          {entries.map((e) => (
            <li key={e.key} className="home-entry">
              <Link to={e.to} className="home-entry__link">
                <span className="home-entry__name">{e.name}</span>
                <span className="home-entry__text">
                  {e.about}
                  {e.progress && <span className="home-entry__progress"> · {e.progress}</span>}
                </span>
                <ChevronRight className="home-entry__chevron" size={18} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <PrivacyNote />
    </div>
  );
}

function PrivacyNote() {
  const [confirming, setConfirming] = useState(false);
  const confirmRef = useRef<HTMLDivElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (confirming) confirmRef.current?.querySelector<HTMLElement>('[data-autofocus]')?.focus();
  }, [confirming]);

  const doReset = () => {
    listDmKeys().forEach((k) => removeStorage(k));
    resetProgress();
    setConfirming(false);
    // Onay kutusu kalktı: odağı sayfa başlığına taşı (odak kaybolmasın)
    document.querySelector<HTMLElement>('main h1')?.focus();
  };

  const cancel = () => {
    setConfirming(false);
    window.setTimeout(() => openerRef.current?.focus(), 0);
  };

  return (
    <div className="home-note">
      <p className="home-note__line">
        <Info size={16} aria-hidden="true" />
        <span>İlerlemen yalnızca bu tarayıcıda saklanır.</span>
        {!confirming && (
          <button ref={openerRef} type="button" className="home-note__reset" onClick={() => setConfirming(true)}>
            İlerlememi sıfırla
          </button>
        )}
      </p>
      {confirming && (
        <div
          ref={confirmRef}
          className="home-note__confirm"
          role="alertdialog"
          aria-labelledby="home-reset-title"
          aria-describedby="home-reset-body"
          onKeyDown={(e) => {
            if (e.key === 'Escape') cancel();
          }}
        >
          <p id="home-reset-title" className="home-note__confirm-title">
            İlerlemeyi sıfırla
          </p>
          <p id="home-reset-body">Tüm ilerlemen silinecek. Bu işlem geri alınamaz.</p>
          <div className="home-note__confirm-actions">
            <Button onClick={cancel} variant="secondary" size="sm" data-autofocus="true">
              Vazgeç
            </Button>
            <Button onClick={doReset} variant="ghost" size="sm" className="home-note__danger">
              Her şeyi sil
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
