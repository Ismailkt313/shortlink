import React from 'react';
import { MousePointerClick, Calendar, ExternalLink } from 'lucide-react';
import { Drawer } from '../../common/ui/Drawer';
import { Button } from '../../common/ui/Button';
import { CopyButton } from '../../common/ui/CopyButton';
import type { UrlItem } from '../../../types/url.types';
import { formatDate } from '../../../utils/date.util';
import { extractDomain, getFaviconUrl } from '../../../utils/format.util';
import { APP_CONFIG } from '../../../constants/app.constants';

export interface UrlDetailDrawerProps {
  urlItem: UrlItem | null;
  isOpen: boolean;
  onClose: () => void;
}

export const UrlDetailDrawer: React.FC<UrlDetailDrawerProps> = ({
  urlItem,
  isOpen,
  onClose,
}) => {
  if (!urlItem) return null;

  const shortUrl = `${APP_CONFIG.REDIRECT_BASE}/${urlItem.shortCode}`;
  const domain = extractDomain(urlItem.originalUrl);
  const favicon = getFaviconUrl(urlItem.originalUrl);

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title="Link Details & Analytics"
      subtitle={`/${urlItem.shortCode}`}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Close
          </Button>
          <CopyButton textToCopy={shortUrl} variant="primary" size="md" />
        </>
      }
    >
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* Short Link Highlight Card */}
        <div
          style={{
            padding: '16px',
            background: 'var(--primary-light)',
            border: '1px solid rgba(16, 185, 129, 0.25)',
            borderRadius: 'var(--radius-lg)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <div>
            <span style={{ fontSize: '11px', fontWeight: 600, color: 'var(--foreground-subtle)', textTransform: 'uppercase' }}>
              Shortened URL
            </span>
            <div style={{ fontSize: '16px', fontWeight: 700, color: 'var(--primary-hover)', marginTop: '2px' }}>
              /{urlItem.shortCode}
            </div>
          </div>

          <a
            href={shortUrl}
            target="_blank"
            rel="noreferrer"
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '4px',
              fontSize: '13px',
              fontWeight: 600,
              color: 'var(--primary-hover)',
            }}
          >
            Open Link <ExternalLink size={14} />
          </a>
        </div>

        {/* Destination Details */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <span style={{ fontSize: '12px', fontWeight: 600, color: 'var(--foreground-subtle)', textTransform: 'uppercase' }}>
            Destination Target
          </span>
          <div
            style={{
              padding: '14px',
              background: 'var(--surface-raised)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-md)',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
            }}
          >
            <img
              src={favicon}
              alt={domain}
              style={{ width: 18, height: 18, borderRadius: 2 }}
              onError={(e) => {
                (e.target as HTMLElement).style.display = 'none';
              }}
            />
            <div style={{ overflow: 'hidden' }}>
              <div style={{ fontSize: '13px', fontWeight: 600, color: 'var(--foreground)' }}>
                {domain}
              </div>
              <div
                style={{
                  fontSize: '12px',
                  color: 'var(--foreground-muted)',
                  wordBreak: 'break-all',
                  marginTop: '2px',
                }}
              >
                {urlItem.originalUrl}
              </div>
            </div>
          </div>
        </div>

        {/* Analytics Breakdown Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
          <div
            style={{
              padding: '14px',
              background: 'var(--surface-raised)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-md)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--foreground-subtle)', fontSize: '12px', marginBottom: '6px' }}>
              <MousePointerClick size={14} />
              <span>Total Engagement</span>
            </div>
            <div style={{ fontSize: '20px', fontWeight: 700, color: 'var(--foreground)' }} className="tabular-nums">
              {urlItem.clicks || 0} Clicks
            </div>
          </div>

          <div
            style={{
              padding: '14px',
              background: 'var(--surface-raised)',
              border: '1px solid var(--border)',
              borderRadius: 'var(--radius-md)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--foreground-subtle)', fontSize: '12px', marginBottom: '6px' }}>
              <Calendar size={14} />
              <span>Created On</span>
            </div>
            <div style={{ fontSize: '14px', fontWeight: 600, color: 'var(--foreground)' }}>
              {formatDate(urlItem.createdAt)}
            </div>
          </div>
        </div>
      </div>
    </Drawer>
  );
};
