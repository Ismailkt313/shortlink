import React, { useState, type ReactNode } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { ToastContainer } from '../ui/Toast';
import { CreateUrlModal } from '../../features/urls/CreateUrlModal';
import './AppLayout.css';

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
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  return (
    <div className="layout-app">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={onSelectTab}
        isOpen={isMobileOpen}
        onClose={() => setIsMobileOpen(false)}
      />
      <div className="layout-app__main">
        <Header
          activeTab={activeTab}
          onCreateClick={() => setIsCreateModalOpen(true)}
          onToggleMobileMenu={() => setIsMobileOpen(true)}
        />
        <main className="layout-app__content">{children}</main>
      </div>

      <CreateUrlModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSuccess={() => {
          if (onUrlCreated) onUrlCreated();
        }}
      />

      <ToastContainer />
    </div>
  );
};
