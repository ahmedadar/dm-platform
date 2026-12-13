import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Info,
} from 'lucide-react';
import { Badge, Callout, Card, LinkButton, PageHeader, Tabs, type TabItem } from '../../components/ui';
import {
  aviationCompetencies,
  corpCompetencies,
  corpDimensions,
  corpModelTerms,
  corporateValues,
  crossThemeMappings,
  dmApplicationGuides,
  getCompetency,
  jobPostingConcepts,
  leadershipApproaches,
  MODEL_SOURCE_NOTES,
} from '../../data';
import { Breadcrumb } from '../library/Breadcrumb';
import './candidate.css';

function CompetencyLinkChips({ ids }: { ids: string[] }) {
  if (ids.length === 0) return null;
  return (
    <div className="cand-comp-links" aria-label="İlgili genel yetkinlikler">
      {ids.map((id) => {
        const comp = getCompetency(id);
        return (
          <Link key={id} to={`/yetkinlikler/${id}`} className="cand-comp-link">
            <span>{comp?.name ?? id}</span>
            <ExternalLink size={12} aria-hidden="true" />
          </Link>
        );
      })}
    </div>
  );
}

export default function CandidateModelPage() {
  const tabs: TabItem[] = useMemo(
    () => [
      {
        id: 'boyutlar',
        label: '4 Boyut ve Yetkinlikler',
        content: (
          <div className="cand-panel">
            <section className="cand-section" aria-labelledby="cand-terms-title">
              <div className="cand-section__head">
                <h2 id="cand-terms-title" className="cand-section__title">
                  Model Temel Kavramları
                </h2>
              </div>
              <dl className="cand-terms-grid">
                {corpModelTerms.map((item) => (
                  <div key={item.term} className="cand-terms-grid__item">
                    <dt>{item.term}</dt>
                    <dd>{item.definition}</dd>
                  </div>
                ))}
              </dl>
            </section>

            <section className="cand-section" aria-labelledby="cand-dims-title">
              <div className="cand-section__head">
                <h2 id="cand-dims-title" className="cand-section__title">
                  Liderlik Boyutları (6 Temel · 9 Odak Yetkinlik)
                </h2>
                <p className="cand-section__lead">
                  Her yetkinliğin altında anahtar kavramlar ve platformdaki genel yetkinlik rehberlerine doğrudan bağlantılar yer alır.
                </p>
              </div>

              <div className="cand-dimensions">
                {corpDimensions.map((dim) => {
                  const comps = corpCompetencies.filter((c) => c.dimensionId === dim.id);
                  const temelCount = comps.filter((c) => c.kind === 'temel').length;
                  const odakCount = comps.filter((c) => c.kind === 'odak').length;
                  return (
                    <Card key={dim.id} as="article" className="cand-dimension">
                      <div className="cand-dimension__head">
                        <div className="cand-dimension__title-row">
                          <h3 className="cand-dimension__title">{dim.name}</h3>
                          <div className="cand-badges tabular-nums">
                            <Badge tone="accent">{`${temelCount} Temel`}</Badge>
                            <Badge tone={odakCount > 0 ? 'neutral' : 'warning'}>
                              {odakCount > 0 ? `${odakCount} Odak` : 'Odak aktarılmadı'}
                            </Badge>
                          </div>
                        </div>
                        <p className="cand-dimension__summary">{dim.summary}</p>
                      </div>

                      <ul className="cand-comp-list" aria-label={`${dim.name} yetkinlikleri`}>
                        {comps.map((comp) => (
                          <li key={comp.id} className="cand-comp-item">
                            <div className="cand-comp-item__head">
                              <span className="cand-comp-item__name">{comp.name}</span>
                              <Badge tone={comp.kind === 'temel' ? 'accent' : 'neutral'}>
                                {comp.kind === 'temel' ? 'Temel Yetkinlik' : 'Odak Yetkinlik'}
                              </Badge>
                            </div>

                            <ul className="cand-chip-list" aria-label={`${comp.name} anahtar kavramları`}>
                              {comp.keyConcepts.map((kc) => (
                                <li key={kc} className="cand-chip">
                                  {kc}
                                </li>
                              ))}
                            </ul>

                            {comp.sourceNote && <p className="cand-note-line">{comp.sourceNote}</p>}

                            <CompetencyLinkChips ids={comp.linkedGeneralCompetencyIds} />
                          </li>
                        ))}
                      </ul>

                      {dim.focusNote && (
                        <div className="cand-focus-notice" role="note">
                          <Info className="cand-focus-notice__icon" size={16} aria-hidden="true" />
                          <span>{dim.focusNote}</span>
                        </div>
                      )}
                    </Card>
                  );
                })}
              </div>
            </section>
          </div>
        ),
      },
      {
        id: 'havacilik',
        label: 'Havacılık (10) ve Değerler (6)',
        content: (
          <div className="cand-panel">
            <section className="cand-section" aria-labelledby="cand-aviation-title">
              <div className="cand-section__head">
                <h2 id="cand-aviation-title" className="cand-section__title">
                  Havacılık Yetkinlikleri (10 Yetkinlik)
                </h2>
                <p className="cand-section__lead">
                  Havacılığa özgü 10 yetkinlik ve platformdaki ilgili genel yetkinlik kılavuzlarına bağlantılar.
                </p>
              </div>
              <ol className="cand-numbered-list" aria-label="10 havacılık yetkinliği">
                {aviationCompetencies.map((item) => (
                  <li key={item.id} className="cand-numbered-item">
                    <span className="cand-numbered-item__no tabular-nums">
                      {String(item.no).padStart(2, '0')}
                    </span>
                    <div className="cand-numbered-item__body">
                      <span className="cand-numbered-item__title">{item.name}</span>
                      <CompetencyLinkChips ids={item.linkedGeneralCompetencyIds} />
                    </div>
                  </li>
                ))}
              </ol>
            </section>

            <section className="cand-section" aria-labelledby="cand-values-title">
              <div className="cand-section__head">
                <h2 id="cand-values-title" className="cand-section__title">
                  Kurumsal Değerler (6 Değer)
                </h2>
              </div>
              <ol className="cand-values-grid" aria-label="6 kurumsal değer">
                {corporateValues.map((val) => (
                  <li key={val.no} className="cand-value-item">
                    <span className="cand-value-item__no tabular-nums">
                      {String(val.no).padStart(2, '0')}
                    </span>
                    <span className="cand-value-item__name">{val.name}</span>
                  </li>
                ))}
              </ol>
            </section>

            <section className="cand-section" aria-labelledby="cand-approaches-title">
              <div className="cand-section__head">
                <h2 id="cand-approaches-title" className="cand-section__title">
                  İlan Liderlik Yaklaşımları
                </h2>
                <p className="cand-section__lead">
                  İş ilanında özellikle öne çıkan iki liderlik yaklaşımı (genel tanımlar; şirket tanımı teyit edilmelidir).
                </p>
              </div>
              <div className="cand-two-col">
                {leadershipApproaches.map((app) => (
                  <div key={app.name} className="cand-approach-box">
                    <h3 className="cand-approach-box__title">{app.name}</h3>
                    <p className="cand-approach-box__desc">{app.description}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="cand-section" aria-labelledby="cand-concepts-title">
              <div className="cand-section__head">
                <h2 id="cand-concepts-title" className="cand-section__title">
                  İş İlanı ve Bilgilendirme Kavramları ({jobPostingConcepts.length})
                </h2>
                <p className="cand-section__lead">
                  İlan ve bilgilendirme toplantılarında öne çıkan kavramların hazırlık amaçlı genel tanımları.
                </p>
              </div>
              <ul className="cand-concepts-list" aria-label="İlan kavramları">
                {jobPostingConcepts.map((concept) => (
                  <li key={concept.name} className="cand-concepts-item">
                    <div className="cand-concepts-item__head">
                      <span className="cand-concepts-item__name">{concept.name}</span>
                      {concept.needsConfirmation && <Badge tone="warning">Teyit edilmeli</Badge>}
                    </div>
                    <p className="cand-concepts-item__desc">{concept.description}</p>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        ),
      },
      {
        id: 'eslestirme',
        label: 'Tema Eşleştirmesi ve Uygulamalar',
        content: (
          <div className="cand-panel">
            <section className="cand-section" aria-labelledby="cand-cross-title">
              <div className="cand-section__head">
                <h2 id="cand-cross-title" className="cand-section__title">
                  7 Ortak Tema — 3&apos;lü Eşleştirme Tablosu
                </h2>
                <Badge tone="warning">Tahmini Eşleştirme</Badge>
              </div>
              <p className="cand-section__lead">
                Resmî puanlama matrisi bilinmediği için iş ilanı odağı, şirket yetkinlik modeli ve DM uygulamaları arasındaki aşağıdaki eşleştirmeler hazırlık amaçlı tahmini öneridir.
              </p>

              <div className="cand-table-wrap" role="region" aria-label="7 ortak tema eşleştirme tablosu" tabIndex={0}>
                <table className="cand-table">
                  <thead>
                    <tr>
                      <th scope="col">Ortak Tema</th>
                      <th scope="col">İş İlanı Odağı</th>
                      <th scope="col">Yetkinlik Modeli</th>
                      <th scope="col">DM Uygulaması</th>
                      <th scope="col">İlgili Yetkinlikler ve Pratik</th>
                    </tr>
                  </thead>
                  <tbody>
                    {crossThemeMappings.map((row) => (
                      <tr key={row.id}>
                        <td>
                          <div className="cand-table__theme">
                            <span>{row.theme}</span>
                            {row.isEstimated && <Badge tone="warning">Tahmini</Badge>}
                          </div>
                        </td>
                        <td>{row.jobPostingFocus}</td>
                        <td>{row.modelMapping}</td>
                        <td>{row.dmMapping}</td>
                        <td>
                          <div className="cand-table__cell-stack">
                            <CompetencyLinkChips ids={row.linkedGeneralCompetencyIds} />
                            <Link to={row.practiceRoute} className="cand-strip__link">
                              <span>İlgili pratiğe git</span>
                              <ArrowRight size={13} aria-hidden="true" />
                            </Link>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <section className="cand-section" aria-labelledby="cand-guides-title">
              <div className="cand-section__head">
                <h2 id="cand-guides-title" className="cand-section__title">
                  3 DM Uygulamasında Gözlenen Davranışlar ve Tuzaklar
                </h2>
                <p className="cand-section__lead">
                  Her uygulamada değerlendiricilerin odaklandığı gözlenebilir davranışlar, sık düşülen tuzaklar ve ilgili prova rotası.
                </p>
              </div>

              <div className="cand-app-guides">
                {dmApplicationGuides.map((guide) => (
                  <Card key={guide.id} as="article" className="cand-app-guide">
                    <div className="cand-app-guide__head">
                      <div>
                        <h3 className="cand-app-guide__title">{guide.name}</h3>
                        <p className="cand-app-guide__sub">{guide.commonName}</p>
                      </div>
                      <div className="cand-badges tabular-nums">
                        <Badge tone="neutral">
                          <Clock size={12} aria-hidden="true" />
                          <span>{`Hazırlık: ${guide.prepLabel}`}</span>
                        </Badge>
                        <Badge tone="accent">{`Uygulama: ${guide.runLabel}`}</Badge>
                        <LinkButton to={guide.practiceRoute} variant="secondary" size="sm">
                          Pratiği Aç
                        </LinkButton>
                      </div>
                    </div>

                    <div className="cand-app-guide__cols">
                      <div>
                        <h4 className="cand-app-guide__col-title">
                          <CheckCircle2 size={15} aria-hidden="true" />
                          <span>Gözlenen Davranışlar</span>
                        </h4>
                        <ul className="cand-plain-list">
                          {guide.observedBehaviors.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </div>

                      <div>
                        <h4 className="cand-app-guide__col-title cand-app-guide__col-title--trap">
                          <AlertTriangle size={15} aria-hidden="true" />
                          <span>Kaçınılması Gereken Tuzaklar</span>
                        </h4>
                        <ul className="cand-plain-list">
                          {guide.commonTraps.map((trap) => (
                            <li key={trap}>{trap}</li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div className="cand-app-guide__est">
                      {guide.isEstimated && <Badge tone="warning">Tahmini</Badge>}
                      <span>
                        <strong>İlişkili yetkinlikler:</strong> {guide.estimatedCompetencies}
                      </span>
                    </div>
                  </Card>
                ))}
              </div>
            </section>
          </div>
        ),
      },
    ],
    [],
  );

  return (
    <div className="cand-page">
      <div className="cand-top">
        <Breadcrumb
          items={[
            { label: 'Aday Hazırlık', to: '/aday' },
            { label: 'Kurum Yetkinlik Modeli' },
          ]}
        />
        <PageHeader
          title="Kurum Yetkinlik Modeli"
          lead="4 liderlik boyutu, 15 şirket yetkinliği, 10 havacılık yetkinliği, 6 kurumsal değer ve değerlendirme merkezi uygulamaları için ortak tema eşleştirmeleri."
        />
      </div>

      <Callout variant="note" title="Kaynak Şeffaflığı ve Teyit Notları">
        <ul className="cand-plain-list">
          {MODEL_SOURCE_NOTES.map((note) => (
            <li key={note}>{note}</li>
          ))}
        </ul>
      </Callout>

      <Tabs ariaLabel="Kurum yetkinlik modeli bölümleri" items={tabs} />
    </div>
  );
}
