import React, { useEffect, useState, useCallback } from 'react';
import { Plus } from 'lucide-react';
import { PageHeader } from '../components/common/layout/PageHeader';
import { UrlTable } from '../components/features/urls/UrlTable';
import { CreateUrlModal } from '../components/features/urls/CreateUrlModal';
import { SearchBar } from '../components/common/ui/SearchBar';
import { Button } from '../components/common/ui/Button';
import { Card } from '../components/common/ui/Card';
import { urlsApi } from '../api/urls.api';
import type { UrlItem } from '../types/url.types';
import { useToast } from '../hooks/useToast';
import { useDebounce } from '../hooks/useDebounce';

export const UrlsPage: React.FC = () => {
  const [urls, setUrls] = useState<UrlItem[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const { addToast } = useToast();

  const debouncedSearch = useDebounce(searchQuery, 300);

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

  const filteredUrls = urls.filter((url) => {
    const q = debouncedSearch.toLowerCase();
    return (
      url.originalUrl.toLowerCase().includes(q) ||
      url.shortCode.toLowerCase().includes(q)
    );
  });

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
        title="My Links"
        subtitle="Manage, search, and monitor all your created short URLs."
        action={
          <Button onClick={() => setIsModalOpen(true)} leftIcon={<Plus size={16} />}>
            Create Link
          </Button>
        }
      />

      <Card
        headerAction={<SearchBar value={searchQuery} onChange={setSearchQuery} />}
      >
        <UrlTable
          urls={filteredUrls}
          isLoading={loading}
          onDeleteUrl={handleDeleteUrl}
        />
      </Card>

      <CreateUrlModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSuccess={handleUrlCreated}
      />
    </div>
  );
};
