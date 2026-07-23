import React, { type ReactNode } from 'react';
import './FormField.css';

export interface FormFieldProps {
  label?: string;
  error?: string;
  hint?: string;
  required?: boolean;
  children: ReactNode;
}

export const FormField: React.FC<FormFieldProps> = ({
  label,
  error,
  hint,
  required = false,
  children,
}) => {
  return (
    <div className="ui-form-field">
      {label && (
        <label className="ui-form-field__label">
          {label}
          {required && <span className="ui-form-field__required">*</span>}
        </label>
      )}
      {children}
      <div className="ui-form-field__feedback-slot">
        {error ? (
          <span className="ui-form-field__error">{error}</span>
        ) : (
          hint && <span className="ui-form-field__hint">{hint}</span>
        )}
      </div>
    </div>
  );
};
