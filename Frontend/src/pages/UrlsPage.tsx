import React, { useState, useMemo, Suspense, lazy } from 'react';
import { WorkspaceHeader } from '../components/features/urls/WorkspaceHeader';
import { UrlToolbar, type FilterChip, type SortOption, type ViewMode } from '../components/features/urls/UrlToolbar';
import { UrlTable } from '../components/features/urls/UrlTable';
import { Card } from '../components/common/ui/Card';
import { useUrls, useDeleteUrlMutation } from '../hooks/useUrlQueries';
import { useToast } from '../hooks/useToast';
import { useDebounce } from '../hooks/useDebounce';
import type { UrlItem } from '../types/url.types';

const CreateUrlModal = lazy(() =>
  import('../components/features/urls/CreateUrlModal').then((m) => ({
    default: m.CreateUrlModal,
  }))
);

export const UrlsPage: React.FC = () => {
  const { data: urls = [], isLoading } = useUrls();
  const deleteMutation = useDeleteUrlMutation();
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeFilter, setActiveFilter] = useState<FilterChip>('all');
  const [sortBy, setSortBy] = useState<SortOption>('newest');
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const { addToast } = useToast();

  const debouncedSearch = useDebounce(searchQuery, 200);

  const filteredAndSortedUrls = useMemo(() => {
    let result = urls.filter((url) => {
      const q = debouncedSearch.toLowerCase().trim();
      if (!q) return true;
      return (
        url.originalUrl.toLowerCase().includes(q) ||
        url.shortCode.toLowerCase().includes(q)
      );
    });

    // Apply Filter Chips
    if (activeFilter === 'clicks') {
      result = result.filter((url) => (url.clicks || 0) > 0);
    } else if (activeFilter === 'recent') {
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
      result = result.filter((url) => new Date(url.createdAt) >= sevenDaysAgo);
    }

    const items = [...result];

    // Apply Sorting
    if (sortBy === 'newest') {
      items.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else if (sortBy === 'oldest') {
      items.sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    } else if (sortBy === 'clicks') {
      items.sort((a, b) => (b.clicks || 0) - (a.clicks || 0));
    }

    return items;
  }, [urls, debouncedSearch, activeFilter, sortBy]);

  const handleUrlCreated = (_newUrl: UrlItem) => {
    // React Query cache automatically handles optimistic & fresh data updates
  };

  const handleDeleteUrl = async (id: string) => {
    try {
      await deleteMutation.mutateAsync(id);
      addToast('success', 'Link Deleted', 'The short link has been permanently removed');
    } catch (err: any) {
      addToast('error', 'Deletion Failed', err.message);
    }
  };

  const totalClicks = urls.reduce((acc, curr) => acc + (curr.clicks || 0), 0);
  const avgClicks = urls.length > 0 ? (totalClicks / urls.length).toFixed(1) : '0.0';

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column' }}>
      {/* 1. SaaS Workspace Metrics Header */}
      <WorkspaceHeader
        totalUrls={urls.length}
        totalClicks={totalClicks}
        avgClicks={avgClicks}
        onCreateClick={() => setIsModalOpen(true)}
      />

      {/* 2. Responsive Sticky Action Toolbar */}
      <UrlToolbar
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        activeFilter={activeFilter}
        onFilterChange={setActiveFilter}
        sortBy={sortBy}
        onSortChange={setSortBy}
        viewMode={viewMode}
        onViewModeChange={setViewMode}
        onCreateClick={() => setIsModalOpen(true)}
        totalCount={filteredAndSortedUrls.length}
      />

      {/* 3. Link Workspace Table / Cards View */}
      <Card>
        <UrlTable
          urls={filteredAndSortedUrls}
          isLoading={isLoading}
          onDeleteUrl={handleDeleteUrl}
          pageSize={10}
        />
      </Card>

      {/* 4. Lazy Modal */}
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
