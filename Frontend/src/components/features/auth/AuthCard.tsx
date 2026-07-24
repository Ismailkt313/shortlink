import React, { type ReactNode } from 'react';
import './AuthComponents.css';

export interface AuthCardProps {
  children: ReactNode;
  className?: string;
}

export const AuthCard: React.FC<AuthCardProps> = ({ children, className = '' }) => {
  return <div className={`saas-auth-card ${className}`}>{children}</div>;
};
