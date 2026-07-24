import React, { useState, type FormEvent } from 'react';
import { Link2, ArrowRight } from 'lucide-react';
import { Card } from '../../common/ui/Card';
import { Input } from '../../common/ui/Input';
import { Button } from '../../common/ui/Button';
import { CopyButton } from '../../common/ui/CopyButton';
import { isValidUrl } from '../../../utils/format.util';
import { useToast } from '../../../hooks/useToast';
import { urlsApi } from '../../../api/urls.api';
import type { UrlItem } from '../../../types/url.types';
import { APP_CONFIG } from '../../../constants/app.constants';

export interface QuickShortenCardProps {
  onUrlCreated: (url: UrlItem) => void;
}

export const QuickShortenCard: React.FC<QuickShortenCardProps> = ({ onUrlCreated }) => {
  const [originalUrl, setOriginalUrl] = useState('');
  const [loading, setLoading] = useState(false);
  const [lastCreated, setLastCreated] = useState<UrlItem | null>(null);
  const { addToast } = useToast();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!originalUrl) {
      addToast('error', 'Validation Error', 'Please enter a URL');
      return;
    }

    let urlToSubmit = originalUrl.trim();
    if (!/^https?:\/\//i.test(urlToSubmit)) {
      urlToSubmit = `https://${urlToSubmit}`;
    }

    if (!isValidUrl(urlToSubmit)) {
      addToast('error', 'Validation Error', 'Please enter a valid URL starting with http:// or https://');
      return;
    }

    setLoading(true);
    try {
      const created = await urlsApi.createShortUrl({ originalUrl: urlToSubmit });
      setLastCreated(created);
      setOriginalUrl('');
      onUrlCreated(created);
      addToast('success', 'URL Shortened!', 'Your short link is ready to share');
    } catch (err: any) {
      addToast('error', 'Creation Failed', err.message);
    } finally {
      setLoading(false);
    }
  };

  const shortUrlString = lastCreated
    ? `${APP_CONFIG.REDIRECT_BASE}/${lastCreated.shortCode}`
    : '';

  return (
    <Card
      title="Create Short Link"
      subtitle="Transform long URLs into clean, trackable short links instantly."
      className="quick-shorten-card"
    >
      <form onSubmit={handleSubmit} style={{ display: 'flex', gap: '12px' }}>
        <Input
          type="text"
          value={originalUrl}
          onChange={(e) => setOriginalUrl(e.target.value)}
          placeholder="Paste your long link here (e.g. https://github.com/...)"
          leftIcon={<Link2 size={16} />}
        />
        <Button type="submit" isLoading={loading} rightIcon={<ArrowRight size={16} />}>
          Shorten
        </Button>
      </form>

      {lastCreated && (
        <div style={{ marginTop: '16px', padding: '14px 18px', background: 'var(--bg-tertiary)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'block' }}>Short Link Ready:</span>
            <a
              href={shortUrlString}
              target="_blank"
              rel="noreferrer"
              style={{ fontWeight: 600, fontSize: '15px', color: 'var(--accent-secondary)' }}
            >
              {shortUrlString}
            </a>
          </div>
          <CopyButton textToCopy={shortUrlString} />
        </div>
      )}
    </Card>
  );
};
