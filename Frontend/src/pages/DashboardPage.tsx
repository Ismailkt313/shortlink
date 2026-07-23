import React, { useState, Suspense, lazy } from 'react';
import { WelcomeHero } from '../components/features/dashboard/WelcomeHero';
import { OverviewStats } from '../components/features/dashboard/OverviewStats';
import { QuickShortenCard } from '../components/features/dashboard/QuickShortenCard';
import { UrlTable } from '../components/features/urls/UrlTable';
import { Card } from '../components/common/ui/Card';
import { useUrls, useDeleteUrlMutation } from '../hooks/useUrlQueries';
import { useToast } from '../hooks/useToast';
import type { UrlItem } from '../types/url.types';

// Component lazy-loading for expensive UI modals
const CreateUrlModal = lazy(() =>
  import('../components/features/urls/CreateUrlModal').then((m) => ({
    default: m.CreateUrlModal,
  }))
);

export const DashboardPage: React.FC = () => {
  const { data: urls = [], isLoading } = useUrls();
  const deleteMutation = useDeleteUrlMutation();
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const { addToast } = useToast();

  const handleUrlCreated = (_newUrl: UrlItem) => {
    // React Query cache automatically handles optimistic & fresh data updates
  };

  const handleDeleteUrl = async (id: string) => {
    try {
      await deleteMutation.mutateAsync(id);
      addToast('success', 'Link Deleted', 'The short link has been removed');
    } catch (err: any) {
      addToast('error', 'Deletion Failed', err.message);
    }
  };

  const totalClicks = urls.reduce((acc, curr) => acc + (curr.clicks || 0), 0);
  const avgClicks = urls.length > 0 ? (totalClicks / urls.length).toFixed(1) : '0.0';

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
      {/* 1. Welcome Hero Section */}
      <WelcomeHero
        onCreateClick={() => setIsModalOpen(true)}
        totalLinksCount={urls.length}
        totalClicksCount={totalClicks}
        avgClicksCount={avgClicks}
      />

      {/* 2. Primary Page Action: Quick Create URL */}
      <QuickShortenCard onUrlCreated={handleUrlCreated} />

      {/* 3. Overview Statistics Grid */}
      <OverviewStats urls={urls} />

      {/* 4. Recent URLs Table Card */}
      <Card
        title="Recent Short Links"
        subtitle="Manage your active URLs, track click analytics, and copy shareable links."
      >
        <UrlTable
          urls={urls}
          isLoading={isLoading}
          onDeleteUrl={handleDeleteUrl}
          pageSize={5}
        />
      </Card>

      {/* Lazy-loaded Modal */}
      {isModalOpen && (
        <Suspense fallback={null}>
          <CreateUrlModal
            isOpen={isModalOpen}
            onClose={() => setIsModalOpen(false)}
            onSuccess={handleUrlCreated}
          />
        </Suspense>
      )}
    </div>
  );
};
