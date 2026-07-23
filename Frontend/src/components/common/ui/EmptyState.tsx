import React, { type ReactNode } from 'react';
import { Link2 } from 'lucide-react';
import './EmptyState.css';

export interface EmptyStateProps {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  icon = <Link2 size={32} />,
  title,
  description,
  action,
}) => {
  return (
    <div className="ui-empty-state">
      <div className="ui-empty-state__icon-wrapper">{icon}</div>
      <h4 className="ui-empty-state__title">{title}</h4>
      {description && <p className="ui-empty-state__description">{description}</p>}
      {action && <div className="ui-empty-state__action">{action}</div>}
    </div>
  );
};
