import React from 'react';
import { PageHeader } from '../components/common/layout/PageHeader';
import { UserProfileCard } from '../components/features/profile/UserProfileCard';
import { useAuth } from '../hooks/useAuth';

export const ProfilePage: React.FC = () => {
  const { user } = useAuth();

  return (
    <div>
      <PageHeader
        title="User Profile"
        subtitle="View and manage your account details and authentication information."
      />
      <UserProfileCard profile={user} />
    </div>
  );
};
