import React from 'react';
import { Zap } from 'lucide-react';
import { APP_CONFIG } from '../../../constants/app.constants';
import './AuthComponents.css';

export interface AuthHeaderProps {
  title: string;
  subtitle: string;
}

export const AuthHeader: React.FC<AuthHeaderProps> = ({ title, subtitle }) => {
  return (
    <div className="saas-auth-header">
      <div className="saas-auth-brand">
        <Zap size={22} className="saas-auth-logo-icon" />
        <span className="saas-auth-brand-name">{APP_CONFIG.APP_NAME}</span>
      </div>
      <h1 className="saas-auth-title">{title}</h1>
      <p className="saas-auth-subtitle">{subtitle}</p>
    </div>
  );
};
