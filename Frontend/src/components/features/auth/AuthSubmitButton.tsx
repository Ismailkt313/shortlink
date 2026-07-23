import React from 'react';
import { Check, AlertCircle } from 'lucide-react';
import './AuthSubmitButton.css';

export interface AuthSubmitButtonProps {
  label: string;
  loadingLabel?: string;
  successLabel?: string;
  isLoading?: boolean;
  isSuccess?: boolean;
  isError?: boolean;
  disabled?: boolean;
}

export const AuthSubmitButton: React.FC<AuthSubmitButtonProps> = ({
  label,
  loadingLabel = 'Processing...',
  successLabel = 'Success!',
  isLoading = false,
  isSuccess = false,
  isError = false,
  disabled = false,
}) => {
  return (
    <button
      type="submit"
      disabled={disabled || isLoading || isSuccess}
      className={`saas-submit-btn ${isLoading ? 'saas-submit-btn--loading' : ''} ${
        isSuccess ? 'saas-submit-btn--success' : ''
      } ${isError ? 'saas-submit-btn--error' : ''}`}
    >
      {isLoading ? (
        <div className="saas-submit-btn__loader-content">
          <div className="saas-submit-btn__progress-line" />
          <span>{loadingLabel}</span>
        </div>
      ) : isSuccess ? (
        <div className="saas-submit-btn__success-content">
          <Check size={16} />
          <span>{successLabel}</span>
        </div>
      ) : isError ? (
        <div className="saas-submit-btn__error-content">
          <AlertCircle size={16} />
          <span>Failed - Try Again</span>
        </div>
      ) : (
        <span>{label}</span>
      )}
    </button>
  );
};
