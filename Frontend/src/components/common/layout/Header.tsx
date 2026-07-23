import React from 'react';
import { User, LogOut, Plus, Menu } from 'lucide-react';
import { useAuth } from '../../../hooks/useAuth';
import { Button } from '../ui/Button';
import './Header.css';

export interface HeaderProps {
  activeTab: string;
  onCreateClick: () => void;
  onToggleMobileMenu?: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onCreateClick,
  onToggleMobileMenu,
}) => {
  const { user, logout } = useAuth();

  const tabLabels: Record<string, string> = {
    dashboard: 'Dashboard Overview',
    urls: 'URL Management',
    profile: 'Profile & Account Settings',
  };

  return (
    <header className="layout-header">
      <div className="layout-header__left">
        {onToggleMobileMenu && (
          <button
            className="layout-header__menu-btn"
            onClick={onToggleMobileMenu}
            aria-label="Toggle mobile menu"
          >
            <Menu size={20} />
          </button>
        )}
        <div className="layout-header__breadcrumb">
          <span className="layout-header__app">App</span>
          <span className="layout-header__divider">/</span>
          <span className="layout-header__current">
            {tabLabels[activeTab] || activeTab}
          </span>
        </div>
      </div>

      <div className="layout-header__right">
        <Button
          variant="primary"
          size="sm"
          onClick={onCreateClick}
          leftIcon={<Plus size={14} />}
        >
          Create URL
        </Button>

        <div className="layout-header__user-menu">
          <div className="layout-header__avatar" title={user?.name || 'User'}>
            <User size={14} />
          </div>
          <Button
            variant="ghost"
            size="sm"
            onClick={logout}
            aria-label="Logout"
            leftIcon={<LogOut size={14} />}
          >
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
};
