import type { ElementType, HTMLAttributes, ReactNode } from 'react';
import './Card.css';

interface CardProps extends HTMLAttributes<HTMLElement> {
  /** Render edilecek etiket: 'div' (varsayılan), 'article', 'li', 'section'... */
  as?: ElementType;
  /** Hover/odak vurgusu verir; tıklanabilir içerik için (ör. içinde tek bir bağlantı olan kart). */
  interactive?: boolean;
  children?: ReactNode;
}

/**
 * Yüzey kartı. UYARI: Kartı başka bir kartın içine KOYMAYIN (iç içe kart yok);
 * gruplamak için başlık, ayırıcı çizgi veya boşluk kullanın.
 */
export function Card({ as: Tag = 'div', interactive = false, className, children, ...rest }: CardProps) {
  const classes = ['ui-card', interactive && 'ui-card--interactive', className].filter(Boolean).join(' ');
  return (
    <Tag className={classes} {...rest}>
      {children}
    </Tag>
  );
}
