import React from 'react';
import { PageHeader } from '../components/common/layout/PageHeader';
import { UserProfileCard } from '../components/features/profile/UserProfileCard';
import { useAuth } from '../hooks/useAuth';

export const ProfilePage: React.FC = () => {
  const { user } = useAuth();

  return (
    <div className="animate-fade-in">
      <PageHeader
        title="Account Profile & Settings"
        subtitle="Manage your personal profile, credentials, and security overview."
      />
      <UserProfileCard profile={user} />
    </div>
  );
};
