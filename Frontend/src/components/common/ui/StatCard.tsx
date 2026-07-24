import React, { type ReactNode } from 'react';
import { Card } from './Card';
import './StatCard.css';

export interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: string;
  subtitle?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  trend,
  subtitle,
}) => {
  return (
    <Card className="ui-stat-card">
      <div className="ui-stat-card__content">
        <div className="ui-stat-card__info">
          <span className="ui-stat-card__title">{title}</span>
          <span className="ui-stat-card__value">{value}</span>
          {subtitle && <span className="ui-stat-card__subtitle">{subtitle}</span>}
        </div>
        <div className="ui-stat-card__icon">{icon}</div>
      </div>
      {trend && <div className="ui-stat-card__trend">{trend}</div>}
    </Card>
  );
};
