import React, { type InputHTMLAttributes, forwardRef, useState } from 'react';
import { Eye, EyeOff, Check } from 'lucide-react';
import { clsx } from '../../../utils/classNames.util';
import './Input.css';

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean;
  isValid?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    { className, error, isValid, leftIcon, rightIcon, disabled, type = 'text', ...props },
    ref,
  ) => {
    const [showPassword, setShowPassword] = useState(false);
    const isPasswordType = type === 'password';
    const currentType = isPasswordType ? (showPassword ? 'text' : 'password') : type;

    return (
      <div
        className={clsx(
          'ui-input-wrapper',
          error && 'ui-input-wrapper--error',
          isValid && !error && 'ui-input-wrapper--valid',
          disabled && 'ui-input-wrapper--disabled',
        )}
      >
        {leftIcon && <span className="ui-input__icon ui-input__icon--left">{leftIcon}</span>}
        <input
          ref={ref}
          type={currentType}
          className={clsx(
            'ui-input',
            Boolean(leftIcon) && 'ui-input--has-left',
            (Boolean(rightIcon) || isPasswordType || isValid) && 'ui-input--has-right',
            className,
          )}
          disabled={disabled}
          {...props}
        />

        {isPasswordType ? (
          <button
            type="button"
            className="ui-input__toggle-password"
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Hide password' : 'Show password'}
          >
            {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
          </button>
        ) : isValid && !error && !rightIcon ? (
          <span className="ui-input__icon ui-input__icon--right ui-input__icon--valid">
            <Check size={16} />
          </span>
        ) : (
          rightIcon && <span className="ui-input__icon ui-input__icon--right">{rightIcon}</span>
        )}
      </div>
    );
  },
);

Input.displayName = 'Input';
