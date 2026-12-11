import type { ReactNode } from 'react';
import './PageHeader.css';

interface PageHeaderProps {
  title: string;
  lead?: ReactNode;
  actions?: ReactNode;
}

/** Sayfa başlığı. h1, sayfa geçişlerinde odak hedefidir (tabIndex=-1). */
export function PageHeader({ title, lead, actions }: PageHeaderProps) {
  return (
    <header className="ui-page-header">
      <div className="ui-page-header__main">
        <h1 className="ui-page-header__title" tabIndex={-1}>
          {title}
        </h1>
        {lead && <p className="ui-page-header__lead">{lead}</p>}
      </div>
      {actions && <div className="ui-page-header__actions">{actions}</div>}
    </header>
  );
}
