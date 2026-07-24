import React from 'react';
import { Calendar, Plus, Link2, MousePointerClick, TrendingUp, Sparkles } from 'lucide-react';
import { useAuth } from '../../../hooks/useAuth';
import { Button } from '../../common/ui/Button';
import './WelcomeHero.css';

export interface WelcomeHeroProps {
  onCreateClick: () => void;
  totalLinksCount?: number;
  totalClicksCount?: number;
  avgClicksCount?: string;
}

export const WelcomeHero: React.FC<WelcomeHeroProps> = ({
  onCreateClick,
  totalLinksCount = 0,
  totalClicksCount = 0,
  avgClicksCount = '0.0',
}) => {
  const { user } = useAuth();

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 18) return 'Good afternoon';
    return 'Good evening';
  };

  const getFormattedDate = () => {
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    };
    return new Date().toLocaleDateString('en-US', options);
  };

  return (
    <div className="welcome-hero ui-surface">
      <div className="welcome-hero__container">
        {/* Left Column: Vertically Centered Content */}
        <div className="welcome-hero__left">
          <div className="welcome-hero__badges">
            <div className="welcome-hero__date-badge">
              <Calendar size={13} />
              <span>{getFormattedDate()}</span>
            </div>
            <div className="welcome-hero__status-badge">
              <span className="welcome-hero__status-pulse" />
              <span>System Online</span>
            </div>
          </div>

          <h1 className="welcome-hero__title">
            {getGreeting()},{' '}
            <span className="welcome-hero__name">{user?.name || 'Ismail'}</span> 👋
          </h1>

          <p className="welcome-hero__description">
            Manage, shorten, and monitor every link from one centralized workspace.
          </p>

          {/* Today's Activity Metrics */}
          <div className="welcome-hero__activity">
            <span className="welcome-hero__activity-label">Today's Workspace:</span>
            <div className="welcome-hero__activity-pills">
              <div className="welcome-hero__pill">
                <Link2 size={13} className="welcome-hero__pill-icon" />
                <span>
                  <strong>{totalLinksCount}</strong> Active Link{totalLinksCount === 1 ? '' : 's'}
                </span>
              </div>
              <div className="welcome-hero__pill">
                <MousePointerClick size={13} className="welcome-hero__pill-icon" />
                <span>
                  <strong>{totalClicksCount}</strong> Total Clicks
                </span>
              </div>
              <div className="welcome-hero__pill">
                <TrendingUp size={13} className="welcome-hero__pill-icon" />
                <span>
                  <strong>{avgClicksCount}</strong> Avg CTR
                </span>
              </div>
            </div>
          </div>

          <div className="welcome-hero__cta">
            <Button
              variant="primary"
              size="lg"
              onClick={onCreateClick}
              leftIcon={<Plus size={16} />}
              className="welcome-hero__cta-btn"
            >
              Create Short Link
            </Button>
          </div>
        </div>

        {/* Right Column: Elegant SaaS Dashboard SVG Illustration */}
        <div className="welcome-hero__right">
          <div className="welcome-hero__illustration">
            <div className="hero-graphic">
              {/* Header Bar */}
              <div className="hero-graphic__header">
                <div className="hero-graphic__dots">
                  <span className="dot dot--red" />
                  <span className="dot dot--yellow" />
                  <span className="dot dot--green" />
                </div>
                <span className="hero-graphic__url">short.link/analytics</span>
              </div>

              {/* Chart Body */}
              <div className="hero-graphic__body">
                <div className="hero-graphic__title">
                  <Sparkles size={14} color="#10b981" />
                  <span>Real-time Link Analytics</span>
                </div>

                <div className="hero-graphic__bars">
                  <div className="hero-bar" style={{ height: '40%' }} />
                  <div className="hero-bar" style={{ height: '65%' }} />
                  <div className="hero-bar hero-bar--active" style={{ height: '90%' }} />
                  <div className="hero-bar" style={{ height: '55%' }} />
                  <div className="hero-bar" style={{ height: '75%' }} />
                  <div className="hero-bar hero-bar--active" style={{ height: '100%' }} />
                </div>
              </div>

              {/* Floating Overlay Badge */}
              <div className="hero-graphic__floating-card animate-fade-in">
                <div className="hero-floating__icon">
                  <TrendingUp size={16} />
                </div>
                <div>
                  <div className="hero-floating__val">+24.5% CTR</div>
                  <div className="hero-floating__lbl">Growth this week</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
