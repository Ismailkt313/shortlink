import React from 'react';
import './AuthComponents.css';

export interface StatItem {
  value: string;
  label: string;
}

export interface AuthStatsProps {
  stats: StatItem[];
}

export const AuthStats: React.FC<AuthStatsProps> = ({ stats }) => {
  return (
    <div className="saas-auth-stats">
      {stats.map((stat, idx) => (
        <div key={idx} className="saas-stat-box">
          <span className="saas-stat-value">{stat.value}</span>
          <span className="saas-stat-label">{stat.label}</span>
        </div>
      ))}
    </div>
  );
};
