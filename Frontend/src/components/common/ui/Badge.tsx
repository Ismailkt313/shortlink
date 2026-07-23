import React, { type ReactNode } from 'react';
import { clsx } from '../../../utils/classNames.util';
import './Badge.css';

export interface BadgeProps {
  variant?: 'success' | 'warning' | 'error' | 'info' | 'default';
  children: ReactNode;
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  variant = 'default',
  children,
  className,
}) => {
  return (
    <span className={clsx('ui-badge', `ui-badge--${variant}`, className)}>
      {children}
    </span>
  );
};
