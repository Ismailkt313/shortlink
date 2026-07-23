import React, { useState, Suspense, lazy } from 'react';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from './lib/queryClient';
import { AuthProvider } from './context/AuthContext';
import { ToastProvider } from './context/ToastContext';
import { useAuth } from './hooks/useAuth';
import { AppLayout } from './components/common/layout/AppLayout';
import { PageSkeleton } from './components/common/ui/PageSkeleton';
import './styles/global.css';

// Route-based code-splitting with React.lazy()
const DashboardPage = lazy(() =>
  import('./pages/DashboardPage').then((m) => ({ default: m.DashboardPage }))
);
const UrlsPage = lazy(() =>
  import('./pages/UrlsPage').then((m) => ({ default: m.UrlsPage }))
);
const ProfilePage = lazy(() =>
  import('./pages/ProfilePage').then((m) => ({ default: m.ProfilePage }))
);
const AuthPage = lazy(() =>
  import('./pages/AuthPage').then((m) => ({ default: m.AuthPage }))
);

const MainAppContent: React.FC = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const [activeTab, setActiveTab] = useState<'dashboard' | 'urls' | 'profile'>('dashboard');

  if (isLoading) {
    return (
      <div style={{ minHeight: '100vh', padding: '40px', background: 'var(--background)' }}>
        <PageSkeleton />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Suspense fallback={<PageSkeleton />}>
        <AuthPage initialMode="login" />
      </Suspense>
    );
  }

  return (
    <AppLayout activeTab={activeTab} onSelectTab={setActiveTab}>
      <Suspense fallback={<PageSkeleton />}>
        {activeTab === 'dashboard' && <DashboardPage />}
        {activeTab === 'urls' && <UrlsPage />}
        {activeTab === 'profile' && <ProfilePage />}
      </Suspense>
    </AppLayout>
  );
};

export const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ToastProvider>
        <AuthProvider>
          <MainAppContent />
        </AuthProvider>
      </ToastProvider>
    </QueryClientProvider>
  );
};

export default App;
