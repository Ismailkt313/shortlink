import React, { type ReactNode } from 'react';
import './PageHeader.css';

export interface PageHeaderProps {
  title: string;
  subtitle?: string;
  action?: ReactNode;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  title,
  subtitle,
  action,
}) => {
  return (
    <div className="layout-page-header">
      <div>
        <h1 className="layout-page-header__title">{title}</h1>
        {subtitle && <p className="layout-page-header__subtitle">{subtitle}</p>}
      </div>
      {action && <div className="layout-page-header__action">{action}</div>}
    </div>
  );
};
