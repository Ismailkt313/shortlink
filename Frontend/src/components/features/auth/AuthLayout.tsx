import React, { useState, type ReactNode } from 'react';
import { Info, ArrowLeft } from 'lucide-react';
import './AuthComponents.css';

export interface AuthLayoutProps {
  formContent: ReactNode;
  welcomeContent: ReactNode;
  reverse?: boolean;
}

export const AuthLayout: React.FC<AuthLayoutProps> = ({
  formContent,
  welcomeContent,
  reverse = false,
}) => {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <div className="saas-auth-page-wrapper">
      {/* Desktop 2-Column Split Layout (≥1024px) */}
      <div className={`saas-auth-split-grid ${reverse ? 'saas-auth-split-grid--reverse' : ''}`}>
        <div className="saas-auth-welcome-column">{welcomeContent}</div>
        <div className="saas-auth-form-column">{formContent}</div>
      </div>

      {/* Mobile 3D Flip Card View (<1024px) */}
      <div className="saas-auth-mobile-wrapper">
        <div className={`saas-auth-flip-card ${isFlipped ? 'saas-auth-flip-card--flipped' : ''}`}>
          {/* Front Side: Form */}
          <div className="saas-auth-flip-face saas-auth-flip-front">
            <div className="saas-auth-mobile-header-toggle">
              <button
                type="button"
                className="saas-auth-info-btn"
                onClick={() => setIsFlipped(true)}
              >
                <Info size={14} />
                <span>Learn more about ShortLink</span>
              </button>
            </div>
            {formContent}
          </div>

          {/* Back Side: Welcome / Info */}
          <div className="saas-auth-flip-face saas-auth-flip-back">
            <div className="saas-auth-mobile-back-header">
              <button
                type="button"
                className="saas-auth-back-btn"
                onClick={() => setIsFlipped(false)}
              >
                <ArrowLeft size={16} />
                <span>Back to Form</span>
              </button>
            </div>
            <div className="saas-auth-mobile-info-card">
              {welcomeContent}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
