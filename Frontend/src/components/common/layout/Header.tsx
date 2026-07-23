import React, { useState, useRef, useEffect } from 'react';
import {
  Zap,
  LayoutDashboard,
  Link2,
  User,
  Plus,
  Bell,
  LogOut,
  ChevronDown,
  Menu,
  X,
  ExternalLink,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../../../hooks/useAuth';
import { Button } from '../ui/Button';
import { APP_CONFIG } from '../../../constants/app.constants';
import './Header.css';

export interface HeaderProps {
  activeTab: 'dashboard' | 'urls' | 'profile';
  onSelectTab: (tab: 'dashboard' | 'urls' | 'profile') => void;
  onCreateClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  activeTab,
  onSelectTab,
  onCreateClick,
}) => {
  const { user, logout } = useAuth();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const dropdownRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);

  // Close dropdowns on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target as Node)) {
        setIsNotificationsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navItems = [
    { id: 'dashboard' as const, label: 'Dashboard', icon: <LayoutDashboard size={16} /> },
    { id: 'urls' as const, label: 'My URLs', icon: <Link2 size={16} /> },
    { id: 'profile' as const, label: 'Profile', icon: <User size={16} /> },
  ];

  const handleNavClick = (tab: 'dashboard' | 'urls' | 'profile') => {
    onSelectTab(tab);
    setIsMobileMenuOpen(false);
  };

  const getInitials = (name?: string) => {
    if (!name) return 'U';
    return name
      .split(' ')
      .map((n) => n[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  return (
    <header className="header-nav ui-glass">
      <div className="header-nav__container">
        {/* Brand Logo & Title */}
        <div className="header-nav__brand" onClick={() => handleNavClick('dashboard')}>
          <Zap size={22} className="header-nav__logo-icon" />
          <span className="header-nav__title">{APP_CONFIG.APP_NAME}</span>
          <span className="header-nav__badge">PRO</span>
        </div>

        {/* Center Desktop Navigation Tabs */}
        <nav className="header-nav__tabs">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                className={`header-nav__tab ${isActive ? 'header-nav__tab--active' : ''}`}
                onClick={() => handleNavClick(item.id)}
              >
                <span className="header-nav__tab-icon">{item.icon}</span>
                <span>{item.label}</span>
                {isActive && <div className="header-nav__active-indicator" />}
              </button>
            );
          })}
        </nav>

        {/* Right Actions Header Section */}
        <div className="header-nav__actions">
          <Button
            variant="primary"
            size="sm"
            onClick={onCreateClick}
            leftIcon={<Plus size={15} />}
            className="header-nav__create-btn"
          >
            Create URL
          </Button>

          {/* Notifications Dropdown Placeholder */}
          <div className="header-nav__notif-wrapper" ref={notifRef}>
            <button
              className="header-nav__icon-btn"
              onClick={() => {
                setIsNotificationsOpen(!isNotificationsOpen);
                setIsDropdownOpen(false);
              }}
              aria-label="Notifications"
            >
              <Bell size={18} />
              <span className="header-nav__notif-dot" />
            </button>

            {isNotificationsOpen && (
              <div className="header-dropdown header-dropdown--notif animate-slide-down">
                <div className="header-dropdown__header">
                  <span>Notifications</span>
                  <span className="header-dropdown__badge">System</span>
                </div>
                <div className="header-dropdown__body">
                  <div className="header-notif-item">
                    <div className="header-notif-item__dot" />
                    <div>
                      <p className="header-notif-item__title">System Online</p>
                      <p className="header-notif-item__desc">
                        All link redirect services are operating normally.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* User Profile Menu */}
          <div className="header-nav__user-wrapper" ref={dropdownRef}>
            <button
              className={`header-nav__user-trigger ${isDropdownOpen ? 'header-nav__user-trigger--active' : ''}`}
              onClick={() => {
                setIsDropdownOpen(!isDropdownOpen);
                setIsNotificationsOpen(false);
              }}
            >
              <div className="header-nav__avatar">{getInitials(user?.name)}</div>
              <span className="header-nav__user-name">{user?.name || 'User'}</span>
              <ChevronDown size={14} className="header-nav__chevron" />
            </button>

            {isDropdownOpen && (
              <div className="header-dropdown header-dropdown--user animate-slide-down">
                <div className="header-dropdown__user-info">
                  <div className="header-dropdown__avatar-lg">{getInitials(user?.name)}</div>
                  <div className="header-dropdown__user-details">
                    <p className="header-dropdown__name">{user?.name}</p>
                    <p className="header-dropdown__email">{user?.email}</p>
                    <div className="header-dropdown__status">
                      <ShieldCheck size={12} /> Active Account
                    </div>
                  </div>
                </div>

                <div className="header-dropdown__divider" />

                <button
                  className="header-dropdown__item"
                  onClick={() => {
                    onSelectTab('profile');
                    setIsDropdownOpen(false);
                  }}
                >
                  <User size={15} />
                  <span>Profile Settings</span>
                </button>

                <button
                  className="header-dropdown__item"
                  onClick={() => {
                    onSelectTab('urls');
                    setIsDropdownOpen(false);
                  }}
                >
                  <Link2 size={15} />
                  <span>My Short URLs</span>
                </button>

                <a
                  href={`${APP_CONFIG.REDIRECT_BASE}`}
                  target="_blank"
                  rel="noreferrer"
                  className="header-dropdown__item"
                >
                  <ExternalLink size={15} />
                  <span>Redirect Service API</span>
                </a>

                <div className="header-dropdown__divider" />

                <button
                  className="header-dropdown__item header-dropdown__item--destructive"
                  onClick={logout}
                >
                  <LogOut size={15} />
                  <span>Log out</span>
                </button>
              </div>
            )}
          </div>

          {/* Mobile Hamburger Toggle Button */}
          <button
            className="header-nav__mobile-toggle"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle Navigation"
          >
            {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Collapse Navigation Drawer */}
      {isMobileMenuOpen && (
        <div className="header-nav__mobile-drawer animate-slide-down">
          <nav className="header-nav__mobile-tabs">
            {navItems.map((item) => (
              <button
                key={item.id}
                className={`header-nav__mobile-tab ${
                  activeTab === item.id ? 'header-nav__mobile-tab--active' : ''
                }`}
                onClick={() => handleNavClick(item.id)}
              >
                <span className="header-nav__tab-icon">{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </nav>
          <div className="header-nav__mobile-footer">
            <Button
              variant="primary"
              size="md"
              onClick={() => {
                onCreateClick();
                setIsMobileMenuOpen(false);
              }}
              leftIcon={<Plus size={16} />}
              style={{ width: '100%' }}
            >
              Create URL
            </Button>
          </div>
        </div>
      )}
    </header>
  );
};
