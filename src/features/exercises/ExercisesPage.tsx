import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';
import { exercises } from '../../data';
import { PageHeader } from '../../components/ui';
import '../library/refList.css';
import './exercises.css';

export default function ExercisesPage() {
  return (
    <>
      <PageHeader title="Egzersizler" lead="7 temel simülasyon egzersizi: ne zaman uygun, nasıl yürütülür, nelerde hata yapılır." />
      <ol className="ref-list" aria-label="Egzersiz listesi">
        {exercises.map((e, i) => (
          <li key={e.id}>
            <Link className="ref-row ex-row" to={`/egzersizler/${e.id}`}>
              <span className="ref-row__no">{String(i + 1).padStart(2, '0')}</span>
              <span className="ref-row__main">
                <span className="ref-row__title">{e.name}</span>
                <span className="ref-row__sub">{e.nameEn}</span>
                <dl className="ex-meta">
                  <div>
                    <dt>Süre</dt>
                    <dd className="tabular-nums">{e.duration}</dd>
                  </div>
                  <div>
                    <dt>Katılımcı:değerlendirici</dt>
                    <dd className="tabular-nums">{e.ratio}</dd>
                  </div>
                  <div>
                    <dt>Sanal uygunluk</dt>
                    <dd>{e.virtualFit}</dd>
                  </div>
                </dl>
              </span>
              <ChevronRight className="ex-row__chev" size={18} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
