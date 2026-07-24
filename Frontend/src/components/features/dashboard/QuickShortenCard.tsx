import React, { useState, type FormEvent } from 'react';
import { Link2, ArrowRight, Clipboard, X, CheckCircle2, ExternalLink } from 'lucide-react';
import { Card } from '../../common/ui/Card';
import { Button } from '../../common/ui/Button';
import { CopyButton } from '../../common/ui/CopyButton';
import { isValidUrl } from '../../../utils/format.util';
import { useToast } from '../../../hooks/useToast';
import { useCreateUrlMutation } from '../../../hooks/useUrlQueries';
import type { UrlItem } from '../../../types/url.types';
import { APP_CONFIG } from '../../../constants/app.constants';
import './QuickShortenCard.css';

export interface QuickShortenCardProps {
  onUrlCreated?: (url: UrlItem) => void;
}

export const QuickShortenCard: React.FC<QuickShortenCardProps> = ({ onUrlCreated }) => {
  const [originalUrl, setOriginalUrl] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [lastCreated, setLastCreated] = useState<UrlItem | null>(null);
  const { addToast } = useToast();
  const createMutation = useCreateUrlMutation();

  const handlePaste = async () => {
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setOriginalUrl(text);
        setErrorMsg(null);
      }
    } catch {
      addToast('info', 'Clipboard Access', 'Please paste the URL using Ctrl+V or Cmd+V');
    }
  };

  const handleClear = () => {
    setOriginalUrl('');
    setErrorMsg(null);
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!originalUrl.trim()) {
      setErrorMsg('Please enter a valid destination URL');
      addToast('error', 'Validation Error', 'Please enter a URL');
      return;
    }

    let urlToSubmit = originalUrl.trim();
    if (!/^https?:\/\//i.test(urlToSubmit)) {
      urlToSubmit = `https://${urlToSubmit}`;
    }

    if (!isValidUrl(urlToSubmit)) {
      setErrorMsg('Invalid URL format. Example: https://example.com');
      addToast('error', 'Validation Error', 'Please enter a valid URL starting with http:// or https://');
      return;
    }

    try {
      const created = await createMutation.mutateAsync({ originalUrl: urlToSubmit });
      setLastCreated(created);
      setOriginalUrl('');
      if (onUrlCreated) onUrlCreated(created);
      addToast('success', 'URL Shortened!', 'Your short link is ready to share');
    } catch (err: any) {
      setErrorMsg(err.message || 'Failed to shorten URL');
      addToast('error', 'Creation Failed', err.message);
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
      <form onSubmit={handleSubmit} className="quick-shorten-form">
        <div className="quick-shorten-input-wrapper">
          <div className="quick-shorten-left-icon">
            <Link2 size={18} />
          </div>

          <input
            type="text"
            className={`quick-shorten-input ${errorMsg ? 'quick-shorten-input--error' : ''}`}
            value={originalUrl}
            onChange={(e) => {
              setOriginalUrl(e.target.value);
              if (errorMsg) setErrorMsg(null);
            }}
            placeholder="Paste long link here (e.g. https://github.com/facebook/react)..."
          />

          <div className="quick-shorten-right-actions">
            {originalUrl ? (
              <button
                type="button"
                className="quick-shorten-icon-btn"
                onClick={handleClear}
                title="Clear input"
              >
                <X size={15} />
              </button>
            ) : (
              <button
                type="button"
                className="quick-shorten-icon-btn"
                onClick={handlePaste}
                title="Paste from clipboard"
              >
                <Clipboard size={15} />
              </button>
            )}
          </div>
        </div>

        <Button
          type="submit"
          variant="primary"
          size="lg"
          isLoading={createMutation.isPending}
          rightIcon={<ArrowRight size={18} />}
          className="quick-shorten-submit-btn"
        >
          Shorten Link
        </Button>
      </form>

      {errorMsg && <p className="quick-shorten-error-text">{errorMsg}</p>}

      {lastCreated && (
        <div className="quick-shorten-success animate-fade-in">
          <div className="quick-shorten-success__left">
            <div className="quick-shorten-success__badge">
              <CheckCircle2 size={16} />
              <span>Link Ready</span>
            </div>
            <div className="quick-shorten-success__details">
              <span className="quick-shorten-success__label">Short Link:</span>
              <a
                href={shortUrlString}
                target="_blank"
                rel="noreferrer"
                className="quick-shorten-success__link"
              >
                {shortUrlString}
                <ExternalLink size={13} />
              </a>
            </div>
          </div>
          <div className="quick-shorten-success__right">
            <CopyButton textToCopy={shortUrlString} size="md" />
          </div>
        </div>
      )}
    </Card>
  );
};
