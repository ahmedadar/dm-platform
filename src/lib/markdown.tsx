import { Children, cloneElement, isValidElement, useMemo, type ComponentPropsWithoutRef, type ReactElement, type ReactNode } from 'react';
import ReactMarkdown, { type Components, type ExtraProps } from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Link } from 'react-router-dom';
import type { EvidenceLevel } from '../data/types';
import { EvidenceBadge } from '../components/ui/Badge';
import { Callout, type CalloutVariant } from '../components/ui/Callout';
import '../components/ui/Markdown.css';

/* ---------- Slug & içindekiler ---------- */

const TR_MAP: Record<string, string> = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' };

/** Türkçe karakterleri ASCII'ye indirger; boşluk/noktalamayı tire yapar. */
export function slugify(text: string): string {
  const slug = text
    .toLocaleLowerCase('tr')
    .replace(/[çğıöşüâîû]/g, (c) => TR_MAP[c] ?? c)
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
  return slug || 'bolum';
}

export interface TocItem {
  id: string;
  text: string;
  level: number;
  /** Kaynak metindeki 1 tabanlı satır numarası */
  line: number;
}

/** Başlık satırındaki satır içi biçimlendirmeyi temizler. */
function plainHeading(raw: string): string {
  return raw
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/[`*]|~~/g, '')
    .replace(/(^|\s)_([^_]+)_(?=\s|$)/g, '$1$2')
    .trim();
}

function allHeadings(md: string): TocItem[] {
  const out: TocItem[] = [];
  const seen = new Map<string, number>();
  let fence: string | null = null;
  md.split(/\r?\n/).forEach((line, i) => {
    const fenceMatch = /^\s*(```+|~~~+)/.exec(line);
    if (fenceMatch) {
      const marker = fenceMatch[1][0];
      if (fence === null) fence = marker;
      else if (fence === marker) fence = null;
      return;
    }
    if (fence !== null) return;
    const m = /^ {0,3}(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!m) return;
    const text = plainHeading(m[2]);
    const base = slugify(text);
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    out.push({ id: n === 0 ? base : `${base}-${n + 1}`, text, level: m[1].length, line: i + 1 });
  });
  return out;
}

/** Markdown'daki başlıklardan içindekiler çıkarır (varsayılan: H2–H3). id'ler MarkdownView ile aynıdır. */
export function extractToc(md: string, minLevel = 2, maxLevel = 3): TocItem[] {
  return allHeadings(md).filter((h) => h.level >= minLevel && h.level <= maxLevel);
}

/* ---------- Kanıt etiketi & Callout çevirileri ---------- */

function evidenceLevelOf(inner: string): EvidenceLevel | null {
  const t = inner.trim();
  if (t.startsWith('Güçlü Kanıt')) return 'guclu';
  if (t.startsWith('Standart')) return 'standart';
  if (t.startsWith('Uygulayıcı')) return 'uygulayici';
  if (t.startsWith('Sınırlı') || t.startsWith('Gelişen Alan') || t.includes('Doğrulanamadı')) return 'sinirli';
  return null;
}

const STANDARD_LABELS = new Set(['Güçlü Kanıt', 'Standart', 'Uygulayıcı Deneyimi', 'Sınırlı / Doğrulanamadı']);

const ALERT_VARIANTS: Record<string, CalloutVariant> = {
  NOTE: 'note',
  TIP: 'tip',
  IMPORTANT: 'note',
  WARNING: 'warning',
  CAUTION: 'warning',
  LEGAL: 'legal',
};
const ALERT_RE = /^\s*\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION|LEGAL)\]\s*/i;

function toCallout(children: ReactNode): ReactNode | null {
  const items = Children.toArray(children);
  const idx = items.findIndex((c) => isValidElement(c));
  if (idx < 0) return null;
  const para = items[idx] as ReactElement<{ children?: ReactNode }>;
  const inner = Children.toArray(para.props.children);
  const first = inner[0];
  if (typeof first !== 'string') return null;
  const m = ALERT_RE.exec(first);
  if (!m) return null;
  const rest = first.slice(m[0].length);
  const newInner = [rest, ...inner.slice(1)].filter((c) => c !== '');
  const body = items.filter((_, i) => i !== idx);
  if (newInner.length > 0) body.splice(idx, 0, cloneElement(para, { key: 'alert-p' }, ...newInner));
  return <Callout variant={ALERT_VARIANTS[m[1].toUpperCase()]}>{body}</Callout>;
}

/* ---------- Bileşen ---------- */

interface HastLike {
  type?: string;
  value?: string;
  children?: HastLike[];
  position?: { start?: { line?: number } };
}

function hastText(node: HastLike | undefined): string {
  if (!node) return '';
  if (node.type === 'text') return node.value ?? '';
  return (node.children ?? []).map(hastText).join('');
}

type HeadingProps = ComponentPropsWithoutRef<'h2'> & ExtraProps;

export interface MarkdownViewProps {
  source: string;
  className?: string;
  /** `.md` göreli bağlantılarını uygulama rotasına çevirir; undefined dönerse bağlantı düz metin olur. */
  resolveLink?: (href: string) => string | undefined;
  /** Okuma genişliği sınırını kaldırır */
  wide?: boolean;
}

export function MarkdownView({ source, className, resolveLink, wide }: MarkdownViewProps) {
  const components = useMemo<Components>(() => {
    const idByLine = new Map(allHeadings(source).map((h) => [h.line, h.id]));

    const heading =
      (Tag: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6') =>
      ({ node, children, ...rest }: HeadingProps) => {
        void rest;
        const hast = node as HastLike | undefined;
        const line = hast?.position?.start?.line;
        const id = (line !== undefined && idByLine.get(line)) || slugify(hastText(hast));
        return <Tag id={id}>{children}</Tag>;
      };

    return {
      h1: heading('h1'),
      h2: heading('h2'),
      h3: heading('h3'),
      h4: heading('h4'),
      h5: heading('h5'),
      h6: heading('h6'),
      table: ({ children }) => (
        <div className="md-table-wrap" role="region" aria-label="Kaydırılabilir tablo" tabIndex={0}>
          <table>{children}</table>
        </div>
      ),
      code: ({ node, className: cn, children, ...rest }) => {
        void node;
        const text = String(children ?? '');
        const isBlock = /language-/.test(cn ?? '') || text.includes('\n');
        if (!isBlock) {
          const m = /^\[(.+)\]$/.exec(text.trim());
          const level = m ? evidenceLevelOf(m[1]) : null;
          if (m && level) {
            const label = m[1].trim();
            return <EvidenceBadge level={level} interactive>{STANDARD_LABELS.has(label) ? undefined : label}</EvidenceBadge>;
          }
        }
        return (
          <code className={cn} {...rest}>
            {children}
          </code>
        );
      },
      blockquote: ({ node, children }) => {
        void node;
        return toCallout(children) ?? <blockquote>{children}</blockquote>;
      },
      a: ({ node, href, children, ...rest }) => {
        void node;
        if (!href) return <span>{children}</span>;
        if (href.startsWith('#')) {
          const target = decodeURIComponent(href.slice(1));
          return (
            <a
              href={href}
              {...rest}
              onClick={(e) => {
                e.preventDefault(); // HashRouter'ı bozmasın
                const el = document.getElementById(target) ?? document.getElementById(slugify(target));
                if (el) {
                  el.scrollIntoView({ block: 'start' });
                  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1');
                  el.focus({ preventScroll: true });
                }
              }}
            >
              {children}
            </a>
          );
        }
        if (/^https?:\/\//i.test(href)) {
          return (
            <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
              {children}
            </a>
          );
        }
        const to = resolveLink?.(href);
        return to ? <Link to={to}>{children}</Link> : <span>{children}</span>;
      },
    };
  }, [source, resolveLink]);

  return (
    <div className={['md', wide && 'md--wide', className].filter(Boolean).join(' ')}>
      <ReactMarkdown remarkPlugins={[remarkGfm]} components={components}>
        {source}
      </ReactMarkdown>
    </div>
  );
}
