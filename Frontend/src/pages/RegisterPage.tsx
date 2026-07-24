import React from 'react';
import { AuthLayout } from '../components/features/auth/AuthLayout';
import { AuthCard } from '../components/features/auth/AuthCard';
import { RegisterForm } from '../components/features/auth/RegisterForm';
import { FeatureList } from '../components/features/auth/FeatureList';
import { AuthStats } from '../components/features/auth/AuthStats';
import { AuthIllustration } from '../components/features/auth/AuthIllustration';
import registerMockupImg from '../assets/register_mockup.png';

export interface RegisterPageProps {
  onSwitchToLogin: () => void;
}

export const RegisterPage: React.FC<RegisterPageProps> = ({ onSwitchToLogin }) => {
  const registerFeatures = [
    'Shorten URLs instantly with custom slugs',
    'Track real-time click analytics & performance',
    'Organize all links in one central dashboard',
  ];

  const registerStats = [
    { value: '24K+', label: 'Links Created' },
    { value: '120+', label: 'Active Users' },
    { value: '98%', label: 'Redirect Success' },
  ];

  const welcomeContent = (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
      <div>
        <h2 style={{ fontSize: '32px', fontWeight: 700, color: '#0f172a', lineHeight: 1.2, letterSpacing: '-0.5px' }}>
          Create links that are easier to share.
        </h2>
        <p style={{ fontSize: '15px', color: '#475569', marginTop: '8px', lineHeight: 1.5 }}>
          Create branded short links, manage them from one dashboard, and monitor engagement with built-in analytics.
        </p>
      </div>

      <FeatureList features={registerFeatures} />

      <AuthStats stats={registerStats} />

      <AuthIllustration
        src={registerMockupImg}
        alt="SaaS link management analytics dashboard preview"
      />
    </div>
  );

  const formContent = (
    <AuthCard>
      <RegisterForm onSwitchToLogin={onSwitchToLogin} />
    </AuthCard>
  );

  return (
    <AuthLayout
      welcomeContent={welcomeContent}
      formContent={formContent}
      reverse={false}
    />
  );
};
