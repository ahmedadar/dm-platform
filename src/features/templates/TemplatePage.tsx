import { useEffect, useRef, useState } from 'react';
import { useParams } from 'react-router-dom';
import { Check, Copy, Download, FileQuestion } from 'lucide-react';
import { getTemplate } from '../../data';
import { Button, Callout, EmptyState, LinkButton, PageHeader } from '../../components/ui';
import { copyToClipboard, downloadText } from '../../lib/download';
import { Breadcrumb } from '../library/Breadcrumb';
import './templates.css';

export default function TemplatePage() {
  const { id = '' } = useParams();
  const t = getTemplate(id);
  const [copied, setCopied] = useState(false);
  const [failed, setFailed] = useState(false);
  const [announce, setAnnounce] = useState('');
  const preRef = useRef<HTMLPreElement>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  if (!t) {
    return (
      <>
        <PageHeader title="Şablonlar" />
        <EmptyState
          icon={<FileQuestion size={32} />}
          title="Şablon bulunamadı."
          description="Listeden başka bir şablon seçebilirsin."
          action={
            <LinkButton variant="primary" to="/sablonlar">
              Şablonlara dön
            </LinkButton>
          }
        />
      </>
    );
  }

  const selectBody = () => {
    const pre = preRef.current;
    const sel = window.getSelection();
    if (!pre || !sel) return;
    const range = document.createRange();
    range.selectNodeContents(pre);
    sel.removeAllRanges();
    sel.addRange(range);
    pre.focus({ preventScroll: false });
  };

  const onCopy = async () => {
    const ok = await copyToClipboard(t.body);
    window.clearTimeout(timer.current);
    if (ok) {
      setFailed(false);
      setCopied(true);
      setAnnounce('Kopyalandı');
      timer.current = window.setTimeout(() => {
        setCopied(false);
        setAnnounce('');
      }, 2000);
    } else {
      setCopied(false);
      setFailed(true);
      setAnnounce('Panoya erişilemedi. Metni elle seçip kopyala.');
      selectBody();
    }
  };

  return (
    <>
      <Breadcrumb items={[{ label: 'Kütüphane', to: '/kutuphane' }, { label: 'Şablonlar', to: '/sablonlar' }, { label: t.title }]} />
      <PageHeader
        title={t.title}
        actions={
          <>
            <Button
              variant="primary"
              onClick={onCopy}
              icon={copied ? <Check size={18} aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
            >
              {copied ? 'Kopyalandı' : 'Metni kopyala'}
            </Button>
            <Button
              variant="secondary"
              onClick={() => downloadText('sablon-' + t.id + '.md', t.body)}
              icon={<Download size={18} aria-hidden="true" />}
            >
              İndir (.md)
            </Button>
          </>
        }
      />
      <p className="sr-only" role="status" aria-live="polite">
        {announce}
      </p>

      <div className="tpl-flow">
        <section aria-labelledby="tpl-purpose">
          <h2 id="tpl-purpose" className="tpl-h">Amaç</h2>
          <p className="tpl-text">{t.purpose}</p>
        </section>

        {t.howTo.length > 0 && (
          <section aria-labelledby="tpl-howto">
            <h2 id="tpl-howto" className="tpl-h">Nasıl kullanılır</h2>
            <ol className="tpl-steps">
              {t.howTo.map((s, i) => (
                <li key={i}>{s}</li>
              ))}
            </ol>
          </section>
        )}

        {t.legalNote && (
          <Callout variant="legal" title="Hukuki not">
            <p>{t.legalNote}</p>
          </Callout>
        )}

        <section aria-labelledby="tpl-body">
          <h2 id="tpl-body" className="tpl-h">Şablon metni</h2>
          {failed && (
            <Callout variant="warning" title="">
              <p>Panoya erişilemedi. Metni elle seçip kopyala.</p>
            </Callout>
          )}
          <pre className="tpl-pre" ref={preRef} tabIndex={0} aria-label="Şablon metni">
            {t.body}
          </pre>
        </section>
      </div>
    </>
  );
}
