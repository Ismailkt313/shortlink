import React from 'react';
import { AuthLayout } from '../components/features/auth/AuthLayout';
import { AuthCard } from '../components/features/auth/AuthCard';
import { LoginForm } from '../components/features/auth/LoginForm';
import { FeatureList } from '../components/features/auth/FeatureList';
import { AuthStats } from '../components/features/auth/AuthStats';
import { AuthIllustration } from '../components/features/auth/AuthIllustration';
import loginMockupImg from '../assets/login_mockup.png';

export interface LoginPageProps {
  onSwitchToRegister: () => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ onSwitchToRegister }) => {
  const loginFeatures = [
    'Monitor live click metrics and traffic sources',
    'Manage your short URL portfolio seamlessly',
    'Enterprise-grade security & reliable redirects',
  ];

  const loginStats = [
    { value: '24K+', label: 'Links Created' },
    { value: '120+', label: 'Active Users' },
    { value: '98%', label: 'Redirect Success' },
  ];

  const welcomeContent = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h2 style={{ fontSize: '32px', fontWeight: 700, color: '#0f172a', lineHeight: 1.2, letterSpacing: '-0.5px' }}>
          Welcome Back
        </h2>
        <p style={{ fontSize: '15px', color: '#475569', marginTop: '8px', lineHeight: 1.5 }}>
          Continue managing your links and tracking their performance from one place.
        </p>
      </div>

      <FeatureList features={loginFeatures} />

      <AuthStats stats={loginStats} />

      <AuthIllustration
        src={loginMockupImg}
        alt="SaaS link click analytics overview preview"
      />
    </div>
  );

  const formContent = (
    <AuthCard>
      <LoginForm onSwitchToRegister={onSwitchToRegister} />
    </AuthCard>
  );

  return (
    <AuthLayout
      welcomeContent={welcomeContent}
      formContent={formContent}
      reverse={true}
    />
  );
};
