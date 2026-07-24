import React from 'react';
import { LayoutDashboard, Link2, User, Zap, X } from 'lucide-react';
import { APP_CONFIG } from '../../../constants/app.constants';
import './Sidebar.css';

export interface SidebarProps {
  activeTab: 'dashboard' | 'urls' | 'profile';
  onSelectTab: (tab: 'dashboard' | 'urls' | 'profile') => void;
  isOpen?: boolean;
  onClose?: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  isOpen = false,
  onClose,
}) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} /> },
    { id: 'urls', label: 'My URLs', icon: <Link2 size={18} /> },
    { id: 'profile', label: 'Profile & Settings', icon: <User size={18} /> },
  ] as const;

  const handleSelect = (tab: 'dashboard' | 'urls' | 'profile') => {
    onSelectTab(tab);
    if (onClose) onClose();
  };

  return (
    <>
      {/* Mobile Backdrop */}
      {isOpen && <div className="layout-sidebar-backdrop" onClick={onClose} />}

      <aside className={`layout-sidebar ${isOpen ? 'layout-sidebar--open' : ''}`}>
        <div className="layout-sidebar__brand">
          <Zap size={20} className="layout-sidebar__logo-icon" />
          <span className="layout-sidebar__title">{APP_CONFIG.APP_NAME}</span>
          {onClose && (
            <button className="layout-sidebar__close-mobile" onClick={onClose} aria-label="Close menu">
              <X size={18} />
            </button>
          )}
        </div>

        <nav className="layout-sidebar__nav">
          {navItems.map((item) => (
            <button
              key={item.id}
              className={`layout-sidebar__link ${
                activeTab === item.id ? 'layout-sidebar__link--active' : ''
              }`}
              onClick={() => handleSelect(item.id)}
            >
              <span className="layout-sidebar__icon">{item.icon}</span>
              <span>{item.label}</span>
            </button>
          ))}
        </nav>
      </aside>
    </>
  );
};
