import React from 'react';
import './AuthComponents.css';

export interface AuthIllustrationProps {
  src: string;
  alt: string;
}

export const AuthIllustration: React.FC<AuthIllustrationProps> = ({ src, alt }) => {
  return (
    <div className="saas-auth-illustration">
      <img src={src} alt={alt} className="saas-auth-illustration-img" />
    </div>
  );
};
