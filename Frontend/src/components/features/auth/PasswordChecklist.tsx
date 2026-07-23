import React from 'react';
import { Check, X } from 'lucide-react';
import './PasswordChecklist.css';

export interface PasswordChecklistProps {
  password: string;
}

export const PasswordChecklist: React.FC<PasswordChecklistProps> = ({ password }) => {
  const requirements = [
    { label: 'Min 8 characters', met: password.length >= 8 },
    { label: 'Uppercase letter', met: /[A-Z]/.test(password) },
    { label: 'Lowercase letter', met: /[a-z]/.test(password) },
    { label: 'Number', met: /[0-9]/.test(password) },
    { label: 'Special character (@$!%*?&)', met: /[^A-Za-z0-9]/.test(password) },
  ];

  if (!password) return null;

  return (
    <div className="saas-password-checklist">
      <span className="saas-password-checklist__title">Password must contain:</span>
      <div className="saas-password-checklist__grid">
        {requirements.map((req, idx) => (
          <div
            key={idx}
            className={`saas-password-req ${
              req.met ? 'saas-password-req--met' : 'saas-password-req--unmet'
            }`}
          >
            <span className="saas-password-req__icon">
              {req.met ? <Check size={12} /> : <X size={12} />}
            </span>
            <span>{req.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
