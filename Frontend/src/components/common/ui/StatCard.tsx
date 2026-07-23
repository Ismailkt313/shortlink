import React, { type ReactNode } from 'react';
import { Card } from './Card';
import './StatCard.css';

export interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: string;
  trendIsPositive?: boolean;
  subtitle?: string;
  badgeText?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  trend,
  trendIsPositive = true,
  subtitle,
  badgeText,
}) => {
  return (
    <Card className="ui-stat-card ui-surface-interactive">
      <div className="ui-stat-card__top">
        <span className="ui-stat-card__title">{title}</span>
        <div className="ui-stat-card__icon">{icon}</div>
      </div>

      <div className="ui-stat-card__bottom">
        <div className="ui-stat-card__value tabular-nums">{value}</div>
        <div className="ui-stat-card__footer">
          {trend && (
            <span
              className={`ui-stat-card__trend ${
                trendIsPositive ? 'ui-stat-card__trend--up' : 'ui-stat-card__trend--down'
              }`}
            >
              {trend}
            </span>
          )}
          {subtitle && <span className="ui-stat-card__subtitle">{subtitle}</span>}
          {badgeText && <span className="ui-stat-card__badge">{badgeText}</span>}
        </div>
      </div>
    </Card>
  );
};
