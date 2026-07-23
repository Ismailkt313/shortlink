import React, { useState } from 'react';
import { ExternalLink, Trash2, MousePointerClick } from 'lucide-react';
import { DataTable, type Column } from '../../common/ui/DataTable';
import { CopyButton } from '../../common/ui/CopyButton';
import { Button } from '../../common/ui/Button';
import { Badge } from '../../common/ui/Badge';
import { ConfirmModal } from '../../common/ui/ConfirmModal';
import { Pagination } from '../../common/ui/Pagination';
import type { UrlItem } from '../../../types/url.types';
import { usePagination } from '../../../hooks/usePagination';
import { formatDate, formatRelativeTime } from '../../../utils/date.util';
import { truncateString } from '../../../utils/format.util';
import { APP_CONFIG } from '../../../constants/app.constants';

export interface UrlTableProps {
  urls: UrlItem[];
  isLoading?: boolean;
  onDeleteUrl: (id: string) => Promise<void>;
}

export const UrlTable: React.FC<UrlTableProps> = ({
  urls,
  isLoading = false,
  onDeleteUrl,
}) => {
  const [deleteTarget, setDeleteTarget] = useState<UrlItem | null>(null);
  const [deleting, setDeleting] = useState(false);

  const { currentPage, totalPages, currentItems, goToPage } = usePagination(urls, 5);

  const handleDeleteConfirm = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await onDeleteUrl(deleteTarget._id);
      setDeleteTarget(null);
    } finally {
      setDeleting(false);
    }
  };

  const columns: Column<UrlItem>[] = [
    {
      key: 'shortCode',
      header: 'Short Link',
      render: (item) => {
        const fullShortUrl = `${APP_CONFIG.REDIRECT_BASE}/${item.shortCode}`;
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <a
                href={fullShortUrl}
                target="_blank"
                rel="noreferrer"
                style={{ fontWeight: 600, color: 'var(--primary-accent)' }}
              >
                /{item.shortCode}
              </a>
              <a
                href={fullShortUrl}
                target="_blank"
                rel="noreferrer"
                style={{ color: 'var(--foreground-muted)' }}
              >
                <ExternalLink size={12} />
              </a>
            </div>
            <span style={{ fontSize: '11px', color: 'var(--foreground-muted)' }}>
              Created {formatRelativeTime(item.createdAt)}
            </span>
          </div>
        );
      },
    },
    {
      key: 'originalUrl',
      header: 'Destination URL',
      render: (item) => (
        <span
          title={item.originalUrl}
          style={{ color: 'var(--foreground-muted)', fontSize: '13px', wordBreak: 'break-all' }}
        >
          {truncateString(item.originalUrl, 50)}
        </span>
      ),
    },
    {
      key: 'clicks',
      header: 'Clicks',
      render: (item) => (
        <Badge variant="info">
          <MousePointerClick size={12} />
          <span className="tabular-nums">{item.clicks || 0}</span>
        </Badge>
      ),
    },
    {
      key: 'createdAt',
      header: 'Created Date',
      render: (item) => (
        <span className="tabular-nums" style={{ fontSize: '12px', color: 'var(--foreground-muted)' }}>
          {formatDate(item.createdAt)}
        </span>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      render: (item) => {
        const fullShortUrl = `${APP_CONFIG.REDIRECT_BASE}/${item.shortCode}`;
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <CopyButton textToCopy={fullShortUrl} size="sm" />
            <Button
              variant="destructive"
              size="sm"
              onClick={() => setDeleteTarget(item)}
              aria-label="Delete link"
            >
              <Trash2 size={14} />
            </Button>
          </div>
        );
      },
    },
  ];

  return (
    <div>
      <DataTable
        columns={columns}
        data={currentItems}
        isLoading={isLoading}
        emptyTitle="No short links yet"
        emptyDescription="Create your first short link above to track views and performance."
        keyExtractor={(item) => item._id}
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={goToPage}
        totalItems={urls.length}
      />

      {deleteTarget && (
        <ConfirmModal
          isOpen={!!deleteTarget}
          onClose={() => setDeleteTarget(null)}
          onConfirm={handleDeleteConfirm}
          title="Delete Short Link"
          message={`Are you sure you want to delete /${deleteTarget.shortCode}? This action cannot be undone.`}
          confirmText="Delete Link"
          isLoading={deleting}
        />
      )}
    </div>
  );
};
