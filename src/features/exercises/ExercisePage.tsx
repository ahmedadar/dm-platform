import { useParams } from 'react-router-dom';
import { Clock, FileQuestion, Monitor, Users } from 'lucide-react';
import { getExercise } from '../../data';
import { Callout, EmptyState, LinkButton, PageHeader, Tabs } from '../../components/ui';
import { Breadcrumb } from '../library/Breadcrumb';
import './exercises.css';

function TextList({ items }: { items: string[] }) {
  return (
    <ul className="ex-list">
      {items.map((t, i) => (
        <li key={i}>{t}</li>
      ))}
    </ul>
  );
}

export default function ExercisePage() {
  const { id = '' } = useParams();
  const e = getExercise(id);

  if (!e) {
    return (
      <>
        <PageHeader title="Egzersizler" />
        <EmptyState
          icon={<FileQuestion size={32} />}
          title="Egzersiz bulunamadı."
          description="Listeden başka bir egzersiz seçebilirsin."
          action={
            <LinkButton variant="primary" to="/egzersizler">
              Egzersizlere dön
            </LinkButton>
          }
        />
      </>
    );
  }

  return (
    <>
      <Breadcrumb
        items={[{ label: 'Kütüphane', to: '/kutuphane' }, { label: 'Egzersizler', to: '/egzersizler' }, { label: e.name }]}
      />
      <PageHeader
        title={e.name}
        lead={e.nameEn}
        actions={
          e.id === 'rol' ? (
            <LinkButton variant="primary" to="/pratik/roleplay">
              Role-Play Atölyesi'nde 6 senaryoyu incele
            </LinkButton>
          ) : e.id === 'vaka' ? (
            <LinkButton variant="primary" to="/vakalar">
              İstasyon Şefi ve İş Analisti vaka örneklerini incele
            </LinkButton>
          ) : undefined
        }
      />

      <dl className="ex-strip">
        <div>
          <dt>
            <Clock size={16} aria-hidden="true" /> Süre
          </dt>
          <dd className="tabular-nums">{e.duration}</dd>
        </div>
        <div>
          <dt>
            <Users size={16} aria-hidden="true" /> Katılımcı:değerlendirici
          </dt>
          <dd className="tabular-nums">{e.ratio}</dd>
        </div>
        <div>
          <dt>
            <Monitor size={16} aria-hidden="true" /> Sanal uygunluk
          </dt>
          <dd>{e.virtualFit}</dd>
        </div>
      </dl>

      <Tabs
        ariaLabel={`${e.name} bölümleri`}
        items={[
          {
            id: 'genel',
            label: 'Genel',
            content: (
              <div className="ex-panel">
                <section>
                  <h2 className="ex-h">Amaç</h2>
                  <p>{e.purpose}</p>
                </section>
                <section>
                  <h2 className="ex-h">Odak</h2>
                  <p>{e.focus}</p>
                </section>
              </div>
            ),
          },
          {
            id: 'adimlar',
            label: 'Adımlar',
            content: (
              <ol className="ex-steps">
                {e.steps.map((s, i) => (
                  <li key={i}>{s}</li>
                ))}
              </ol>
            ),
          },
          {
            id: 'hatalar',
            label: 'Hatalar',
            content: (
              <div className="ex-panel">
                <section>
                  <h2 className="ex-h">Sık yapılan hatalar</h2>
                  <TextList items={e.mistakes} />
                </section>
                {e.facilitatorNotes && (
                  <section>
                    <h2 className="ex-h">Kolaylaştırıcı notları</h2>
                    <p>{e.facilitatorNotes}</p>
                  </section>
                )}
              </div>
            ),
          },
          {
            id: 'uygunluk',
            label: 'Uygunluk',
            content: (
              <div className="ex-panel">
                <section>
                  <h2 className="ex-h">Ne zaman uygun</h2>
                  <p>{e.suitable}</p>
                </section>
                <section>
                  <h2 className="ex-h">Ne zaman uygun değil</h2>
                  <p>{e.unsuitable}</p>
                </section>
                {e.aviation && (
                  <Callout variant="note" title="Havacılık notu">
                    <p>{e.aviation}</p>
                  </Callout>
                )}
              </div>
            ),
          },
        ]}
      />

      <section className="ex-obs" aria-labelledby="ex-obs-h">
        <h2 id="ex-obs-h" className="ex-h">Gözlenen yetkinlikler</h2>
        <div className="ex-obs__cols">
          <div>
            <h3 className="ex-obs__sub">Birincil</h3>
            <TextList items={e.primaryCompetencies} />
          </div>
          {e.secondaryCompetencies.length > 0 && (
            <div>
              <h3 className="ex-obs__sub">İkincil</h3>
              <TextList items={e.secondaryCompetencies} />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
