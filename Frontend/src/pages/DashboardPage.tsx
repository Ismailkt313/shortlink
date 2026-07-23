import React, { useEffect, useState, useCallback } from 'react';
import { Plus } from 'lucide-react';
import { PageHeader } from '../components/common/layout/PageHeader';
import { OverviewStats } from '../components/features/dashboard/OverviewStats';
import { QuickShortenCard } from '../components/features/dashboard/QuickShortenCard';
import { UrlTable } from '../components/features/urls/UrlTable';
import { CreateUrlModal } from '../components/features/urls/CreateUrlModal';
import { Button } from '../components/common/ui/Button';
import { Card } from '../components/common/ui/Card';
import { urlsApi } from '../api/urls.api';
import type { UrlItem } from '../types/url.types';
import { useToast } from '../hooks/useToast';

export const DashboardPage: React.FC = () => {
  const [urls, setUrls] = useState<UrlItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const { addToast } = useToast();

  const fetchUrls = useCallback(async () => {
    setLoading(true);
    try {
      const data = await urlsApi.getUserUrls();
      setUrls(data);
    } catch (err: any) {
      addToast('error', 'Failed to fetch URLs', err.message);
    } finally {
      setLoading(false);
    }
  }, [addToast]);

  useEffect(() => {
    fetchUrls();
  }, [fetchUrls]);

  const handleUrlCreated = (newUrl: UrlItem) => {
    setUrls((prev) => [newUrl, ...prev]);
  };

  const handleDeleteUrl = async (id: string) => {
    try {
      await urlsApi.deleteUrl(id);
      setUrls((prev) => prev.filter((item) => item._id !== id));
      addToast('success', 'Link Deleted', 'The short link has been permanently removed');
    } catch (err: any) {
      addToast('error', 'Deletion Failed', err.message);
    }
  };

  return (
    <div>
      <PageHeader
        title="Dashboard"
        subtitle="Overview of your link performance, engagement metrics, and active short links."
        action={
          <Button onClick={() => setIsModalOpen(true)} leftIcon={<Plus size={16} />}>
            New Short Link
          </Button>
        }
      />

      <OverviewStats urls={urls} />

      <div style={{ marginBottom: '28px' }}>
        <QuickShortenCard onUrlCreated={handleUrlCreated} />
      </div>

      <Card title="Recent Short Links" subtitle="Manage your created URLs and copy shareable links.">
        <UrlTable urls={urls} isLoading={loading} onDeleteUrl={handleDeleteUrl} />
      </Card>

      <CreateUrlModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleUrlCreated}
      />
    </div>
  );
};
