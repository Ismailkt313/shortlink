import React from 'react';
import { User, Mail, Calendar, ShieldCheck, Key, Lock, CheckCircle2, Award } from 'lucide-react';
import { Card } from '../../common/ui/Card';
import { Badge } from '../../common/ui/Badge';
import type { UserProfile } from '../../../types/user.types';
import { formatDate } from '../../../utils/date.util';
import './UserProfileCard.css';

export interface UserProfileCardProps {
  profile: UserProfile | null;
}

export const UserProfileCard: React.FC<UserProfileCardProps> = ({ profile }) => {
  if (!profile) return null;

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
    <div className="user-profile-grid">
      {/* Account Overview Header Card */}
      <Card className="user-profile-card">
        <div className="user-profile-header">
          <div className="user-profile-avatar">{getInitials(profile.name)}</div>
          <div className="user-profile-info">
            <div className="user-profile-name-row">
              <h2 className="user-profile-name">{profile.name}</h2>
              <Badge variant="success">
                <ShieldCheck size={12} /> Account Verified
              </Badge>
            </div>
            <p className="user-profile-email">{profile.email}</p>
            <div className="user-profile-tags">
              <span className="user-profile-tag">
                <Award size={13} /> Pro Member
              </span>
              <span className="user-profile-tag">
                <Calendar size={13} /> Joined {formatDate(profile.createdAt)}
              </span>
            </div>
          </div>
        </div>

        <div className="user-profile-divider" />

        <div className="user-profile-details-grid">
          <div className="user-profile-detail-item">
            <div className="user-profile-detail-icon">
              <User size={18} />
            </div>
            <div>
              <span className="user-profile-detail-label">Full Name</span>
              <span className="user-profile-detail-value">{profile.name}</span>
            </div>
          </div>

          <div className="user-profile-detail-item">
            <div className="user-profile-detail-icon">
              <Mail size={18} />
            </div>
            <div>
              <span className="user-profile-detail-label">Email Address</span>
              <span className="user-profile-detail-value">{profile.email}</span>
            </div>
          </div>

          <div className="user-profile-detail-item">
            <div className="user-profile-detail-icon">
              <Calendar size={18} />
            </div>
            <div>
              <span className="user-profile-detail-label">Member Since</span>
              <span className="user-profile-detail-value">{formatDate(profile.createdAt)}</span>
            </div>
          </div>
        </div>
      </Card>

      {/* Security & Authentication Info */}
      <Card
        title="Security Overview"
        subtitle="Manage your authentication credentials and system access security."
        className="user-security-card"
      >
        <div className="user-security-list">
          <div className="user-security-item">
            <div className="user-security-item__left">
              <div className="user-security-icon">
                <Lock size={18} />
              </div>
              <div>
                <h4 className="user-security-title">JWT Session Authentication</h4>
                <p className="user-security-desc">
                  Your account is secured with bearer tokens & encryption.
                </p>
              </div>
            </div>
            <Badge variant="success">
              <CheckCircle2 size={12} /> Active
            </Badge>
          </div>

          <div className="user-security-item">
            <div className="user-security-item__left">
              <div className="user-security-icon">
                <Key size={18} />
              </div>
              <div>
                <h4 className="user-security-title">Password Protection</h4>
                <p className="user-security-desc">
                  Salted & hashed password storage enabled.
                </p>
              </div>
            </div>
            <Badge variant="default">Protected</Badge>
          </div>
        </div>
      </Card>
    </div>
  );
};
