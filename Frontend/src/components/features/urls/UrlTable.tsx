import React, { useState } from 'react';
import { ExternalLink, MousePointerClick, CheckCircle2 } from 'lucide-react';
import { DataTable, type Column } from '../../common/ui/DataTable';
import { CopyButton } from '../../common/ui/CopyButton';
import { Badge } from '../../common/ui/Badge';
import { ConfirmModal } from '../../common/ui/ConfirmModal';
import { Pagination } from '../../common/ui/Pagination';
import { ActionDropdown } from '../../common/ui/ActionDropdown';
import { UrlDetailDrawer } from './UrlDetailDrawer';
import type { UrlItem } from '../../../types/url.types';
import { usePagination } from '../../../hooks/usePagination';
import { formatDate, formatRelativeTime } from '../../../utils/date.util';
import { truncateString, extractDomain, getFaviconUrl } from '../../../utils/format.util';
import { APP_CONFIG } from '../../../constants/app.constants';
import { copyToClipboard } from '../../../utils/clipboard.util';
import { useToast } from '../../../hooks/useToast';

export interface UrlTableProps {
  urls: UrlItem[];
  isLoading?: boolean;
  onDeleteUrl: (id: string) => Promise<void>;
  pageSize?: number;
}

export const UrlTable: React.FC<UrlTableProps> = ({
  urls,
  isLoading = false,
  onDeleteUrl,
  pageSize = 10,
}) => {
  const [deleteTarget, setDeleteTarget] = useState<UrlItem | null>(null);
  const [detailTarget, setDetailTarget] = useState<UrlItem | null>(null);
  const [deleting, setDeleting] = useState(false);
  const { addToast } = useToast();

  const { currentPage, totalPages, currentItems, goToPage } = usePagination(urls, pageSize);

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
          <div style={{ display: 'flex', flexDirection: 'column', gap: '3px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <a
                href={fullShortUrl}
                target="_blank"
                rel="noreferrer"
                style={{ fontWeight: 700, fontSize: '14px', color: 'var(--primary-hover)' }}
                onClick={(e) => e.stopPropagation()}
              >
                /{item.shortCode}
              </a>
              <a
                href={fullShortUrl}
                target="_blank"
                rel="noreferrer"
                style={{ color: 'var(--foreground-subtle)', display: 'inline-flex' }}
                title="Open link in new tab"
              >
                <ExternalLink size={13} />
              </a>
            </div>
            <span style={{ fontSize: '11px', color: 'var(--foreground-subtle)' }}>
              Created {formatRelativeTime(item.createdAt)}
            </span>
          </div>
        );
      },
    },
    {
      key: 'originalUrl',
      header: 'Destination Target',
      render: (item) => {
        const domain = extractDomain(item.originalUrl);
        const favicon = getFaviconUrl(item.originalUrl);
        return (
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <img
              src={favicon}
              alt={domain}
              style={{ width: 16, height: 16, borderRadius: 3, flexShrink: 0 }}
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            <div style={{ display: 'flex', flexDirection: 'column', gap: '2px', overflow: 'hidden' }}>
              <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--foreground)' }}>
                {domain}
              </span>
              <span
                title={item.originalUrl}
                style={{
                  color: 'var(--foreground-muted)',
                  fontSize: '12px',
                  maxWidth: '320px',
                  whiteSpace: 'nowrap',
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                }}
              >
                {truncateString(item.originalUrl, 48)}
              </span>
            </div>
          </div>
        );
      },
    },
    {
      key: 'status',
      header: 'Status',
      render: () => (
        <Badge variant="success">
          <CheckCircle2 size={11} /> Active
        </Badge>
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
        <span className="tabular-nums" style={{ fontSize: '12px', color: 'var(--foreground-subtle)' }}>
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
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <CopyButton textToCopy={fullShortUrl} size="sm" />
            <ActionDropdown
              onCopy={async () => {
                const success = await copyToClipboard(fullShortUrl);
                if (success) addToast('success', 'Copied!', 'Short URL copied to clipboard');
              }}
              onOpen={() => window.open(fullShortUrl, '_blank')}
              onViewDetails={() => setDetailTarget(item)}
              onDelete={() => setDeleteTarget(item)}
            />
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
        emptyTitle="No short links found"
        emptyDescription="Create your first short link to start tracking click analytics and shareable URLs."
        keyExtractor={(item) => item._id}
      />

      {urls.length > 0 && (
        <div style={{ marginTop: '20px' }}>
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={goToPage}
            totalItems={urls.length}
          />
        </div>
      )}

      {/* Analytics Detail Drawer */}
      <UrlDetailDrawer
        urlItem={detailTarget}
        isOpen={!!detailTarget}
        onClose={() => setDetailTarget(null)}
      />

      {/* Confirmation Modal */}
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
