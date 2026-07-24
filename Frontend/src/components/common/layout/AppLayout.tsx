import React, { useState, Suspense, lazy, type ReactNode } from 'react';
import { Header } from './Header';
import { ToastContainer } from '../ui/Toast';
import './AppLayout.css';

const CreateUrlModal = lazy(() =>
  import('../../features/urls/CreateUrlModal').then((m) => ({
    default: m.CreateUrlModal,
  }))
);

export interface AppLayoutProps {
  activeTab: 'dashboard' | 'urls' | 'profile';
  onSelectTab: (tab: 'dashboard' | 'urls' | 'profile') => void;
  onUrlCreated?: () => void;
  children: ReactNode;
}

export const AppLayout: React.FC<AppLayoutProps> = ({
  activeTab,
  onSelectTab,
  onUrlCreated,
  children,
}) => {
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  return (
    <div className="layout-app">
      <Header
        activeTab={activeTab}
        onSelectTab={onSelectTab}
        onCreateClick={() => setIsCreateModalOpen(true)}
      />
      <main className="layout-app__main">
        <div className="layout-app__container">
          <div key={activeTab} className="page-transition">
            {children}
          </div>
        </div>
      </main>

      {isCreateModalOpen && (
        <Suspense fallback={null}>
          <CreateUrlModal
            isOpen={isCreateModalOpen}
            onClose={() => setIsCreateModalOpen(false)}
            onSuccess={() => {
              if (onUrlCreated) onUrlCreated();
            }}
          />
        </Suspense>
      )}

      <ToastContainer />
    </div>
  );
};
