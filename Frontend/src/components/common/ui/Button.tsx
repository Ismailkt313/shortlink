import React, { type ButtonHTMLAttributes } from 'react';
import { Loader2 } from 'lucide-react';
import { clsx } from '../../../utils/classNames.util';
import './Button.css';

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'destructive' | 'icon';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  leftIcon,
  rightIcon,
  className,
  disabled,
  ...props
}) => {
  return (
    <button
      className={clsx(
        'ui-button',
        `ui-button--${variant}`,
        `ui-button--${size}`,
        isLoading && 'ui-button--loading',
        className,
      )}
      disabled={disabled || isLoading}
      {...props}
    >
      <span className={clsx('ui-button__content', isLoading && 'ui-button__content--hidden')}>
        {leftIcon && <span className="ui-button__icon">{leftIcon}</span>}
        {children && <span>{children}</span>}
        {rightIcon && <span className="ui-button__icon">{rightIcon}</span>}
      </span>
      {isLoading && (
        <span className="ui-button__loading-overlay">
          <Loader2 className="ui-button__spinner" size={size === 'sm' ? 14 : 18} />
        </span>
      )}
    </button>
  );
};
