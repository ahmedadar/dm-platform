import type { ReactNode } from 'react';
import './EmptyState.css';

interface EmptyStateProps {
  title: string;
  description?: ReactNode;
  icon?: ReactNode;
  action?: ReactNode;
}

export function EmptyState({ title, description, icon, action }: EmptyStateProps) {
  return (
    <div className="ui-empty" role="status">
      {icon && <div className="ui-empty__icon" aria-hidden="true">{icon}</div>}
      <h2 className="ui-empty__title">{title}</h2>
      {description && <p className="ui-empty__text">{description}</p>}
      {action && <div className="ui-empty__action">{action}</div>}
    </div>
  );
}
