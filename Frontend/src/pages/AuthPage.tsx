import React, { useState } from 'react';
import { AuthLayout } from '../components/features/auth/AuthLayout';
import { AuthCard } from '../components/features/auth/AuthCard';
import { LoginForm } from '../components/features/auth/LoginForm';
import { RegisterForm } from '../components/features/auth/RegisterForm';
import { FeatureList } from '../components/features/auth/FeatureList';
import { AuthStats } from '../components/features/auth/AuthStats';

export interface AuthPageProps {
  initialMode?: 'login' | 'register';
}

export const AuthPage: React.FC<AuthPageProps> = ({ initialMode = 'login' }) => {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  const switchMode = (newMode: 'login' | 'register') => {
    if (mode === newMode || isAnimating) return;
    setIsAnimating(true);
    setTimeout(() => {
      setMode(newMode);
      setIsAnimating(false);
    }, 180);
  };

  const registerFeatures = [
    'Shorten URLs instantly with custom slugs',
    'Track real-time click analytics & performance',
    'Organize all links in one central dashboard',
  ];

  const loginFeatures = [
    'Monitor live click metrics and traffic sources',
    'Manage your short URL portfolio seamlessly',
    'Enterprise-grade security & reliable redirects',
  ];

  const authStats = [
    { value: '24K+', label: 'Links Created' },
    { value: '120+', label: 'Active Users' },
    { value: '98%', label: 'Redirect Success' },
  ];

  const isLogin = mode === 'login';

  const welcomeContent = (
    <div className={`saas-auth-welcome-container ${isAnimating ? 'saas-auth-fade-exit' : 'saas-auth-fade-enter'}`}>
      <div>
        <h2 className="saas-auth-welcome-headline">
          {isLogin ? 'Welcome Back to ShortLink' : 'Create links that are easier to share.'}
        </h2>
        <p className="saas-auth-welcome-desc">
          {isLogin
            ? 'Continue managing your short links, analyzing performance metrics, and optimizing engagement from one dashboard.'
            : 'Create branded short links, manage them from one central dashboard, and monitor engagement with built-in analytics.'}
        </p>
      </div>

      <FeatureList features={isLogin ? loginFeatures : registerFeatures} />

      <AuthStats stats={authStats} />
    </div>
  );

  const formContent = (
    <AuthCard className={isAnimating ? 'saas-auth-fade-exit' : 'saas-auth-fade-enter'}>
      {isLogin ? (
        <LoginForm onSwitchToRegister={() => switchMode('register')} />
      ) : (
        <RegisterForm onSwitchToLogin={() => switchMode('login')} />
      )}
    </AuthCard>
  );

  return (
    <AuthLayout
      welcomeContent={welcomeContent}
      formContent={formContent}
      reverse={isLogin}
    />
  );
};
