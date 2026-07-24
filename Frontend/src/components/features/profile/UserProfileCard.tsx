import React from 'react';
import { User, Mail, Calendar, ShieldCheck } from 'lucide-react';
import { Card } from '../../common/ui/Card';
import { Badge } from '../../common/ui/Badge';
import type { UserProfile } from '../../../types/user.types';
import { formatDate } from '../../../utils/date.util';

export interface UserProfileCardProps {
  profile: UserProfile | null;
}

export const UserProfileCard: React.FC<UserProfileCardProps> = ({ profile }) => {
  if (!profile) return null;

  return (
    <Card title="Account Overview" subtitle="Manage your personal profile and account credentials.">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '64px',
              height: '64px',
              borderRadius: 'var(--radius-full)',
              background: 'var(--accent-gradient)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: '#ffffff',
              boxShadow: 'var(--shadow-glow)',
            }}
          >
            <User size={32} />
          </div>
          <div>
            <h3 style={{ fontSize: '18px', fontWeight: '700', color: 'var(--text-primary)' }}>
              {profile.name}
            </h3>
            <span style={{ fontSize: '13px', color: 'var(--text-muted)' }}>{profile.email}</span>
            <div style={{ marginTop: '6px' }}>
              <Badge variant="success">
                <ShieldCheck size={12} /> Account Active
              </Badge>
            </div>
          </div>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: '16px',
            paddingTop: '16px',
            borderTop: '1px solid var(--border-color)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
            <Mail size={20} style={{ color: 'var(--accent-primary)' }} />
            <div>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block' }}>Email Address</span>
              <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>{profile.email}</span>
            </div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', padding: '12px 16px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)' }}>
            <Calendar size={20} style={{ color: 'var(--accent-secondary)' }} />
            <div>
              <span style={{ fontSize: '11px', color: 'var(--text-muted)', display: 'block' }}>Member Since</span>
              <span style={{ fontSize: '14px', fontWeight: 600, color: 'var(--text-primary)' }}>{formatDate(profile.createdAt)}</span>
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
};
