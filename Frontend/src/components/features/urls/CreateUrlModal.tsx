import React, { useState, type FormEvent } from 'react';
import { Link2, Plus, Clipboard, X, ArrowRight, Sparkles } from 'lucide-react';
import { Modal } from '../../common/ui/Modal';
import { Button } from '../../common/ui/Button';
import { isValidUrl } from '../../../utils/format.util';
import { useToast } from '../../../hooks/useToast';
import { useCreateUrlMutation } from '../../../hooks/useUrlQueries';
import type { UrlItem } from '../../../types/url.types';

export interface CreateUrlModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (newUrl: UrlItem) => void;
}

export const CreateUrlModal: React.FC<CreateUrlModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [originalUrl, setOriginalUrl] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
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
      setErrorMsg('Please enter a destination URL');
      addToast('error', 'Validation Error', 'Please enter a target URL');
      return;
    }

    let urlToSubmit = originalUrl.trim();
    if (!/^https?:\/\//i.test(urlToSubmit)) {
      urlToSubmit = `https://${urlToSubmit}`;
    }

    if (!isValidUrl(urlToSubmit)) {
      setErrorMsg('Invalid URL format. Example: https://example.com');
      addToast('error', 'Validation Error', 'Please enter a valid URL (e.g. https://example.com)');
      return;
    }

    try {
      const created = await createMutation.mutateAsync({ originalUrl: urlToSubmit });
      addToast('success', 'Short Link Created!', 'Your link is live and ready to share');
      setOriginalUrl('');
      onSuccess(created);
      onClose();
    } catch (err: any) {
      setErrorMsg(err.message || 'Creation failed');
      addToast('error', 'Creation Failed', err.message);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create New Short Link"
      subtitle="Transform long URLs into clean, trackable short links instantly."
      icon={<Plus size={18} />}
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={createMutation.isPending}>
            Cancel
          </Button>
          <Button
            variant="primary"
            onClick={handleSubmit}
            isLoading={createMutation.isPending}
            rightIcon={<ArrowRight size={16} />}
          >
            Create Link
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <div>
          <label
            style={{
              display: 'block',
              fontSize: '13px',
              fontWeight: 600,
              color: 'var(--foreground)',
              marginBottom: '6px',
            }}
          >
            Destination URL <span style={{ color: 'var(--destructive)' }}>*</span>
          </label>

          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <div
              style={{
                position: 'absolute',
                left: '12px',
                color: 'var(--foreground-subtle)',
                display: 'flex',
                alignItems: 'center',
                pointerEvents: 'none',
              }}
            >
              <Link2 size={16} />
            </div>

            <input
              type="text"
              value={originalUrl}
              onChange={(e) => {
                setOriginalUrl(e.target.value);
                if (errorMsg) setErrorMsg(null);
              }}
              placeholder="https://github.com/repository/project"
              style={{
                width: '100%',
                height: '44px',
                padding: '0 40px',
                fontSize: '14px',
                background: 'var(--surface)',
                border: `1px solid ${errorMsg ? 'var(--destructive)' : 'var(--border)'}`,
                borderRadius: 'var(--radius-md)',
                color: 'var(--foreground)',
                outline: 'none',
                boxShadow: 'var(--shadow-sm)',
              }}
            />

            <div
              style={{
                position: 'absolute',
                right: '8px',
                display: 'flex',
                alignItems: 'center',
              }}
            >
              {originalUrl ? (
                <button
                  type="button"
                  onClick={handleClear}
                  style={{
                    padding: '4px',
                    color: 'var(--foreground-subtle)',
                    borderRadius: 'var(--radius-sm)',
                  }}
                  title="Clear input"
                >
                  <X size={14} />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handlePaste}
                  style={{
                    padding: '4px 8px',
                    fontSize: '12px',
                    fontWeight: 500,
                    color: 'var(--primary-hover)',
                    background: 'var(--primary-light)',
                    borderRadius: 'var(--radius-sm)',
                    border: '1px solid rgba(16, 185, 129, 0.2)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '4px',
                  }}
                  title="Paste from clipboard"
                >
                  <Clipboard size={12} /> Paste
                </button>
              )}
            </div>
          </div>

          {errorMsg && (
            <p style={{ fontSize: '12px', color: 'var(--destructive)', marginTop: '6px', fontWeight: 500 }}>
              {errorMsg}
            </p>
          )}
        </div>

        {originalUrl.trim() && (
          <div
            className="animate-fade-in"
            style={{
              padding: '12px 14px',
              background: 'var(--primary-light)',
              borderRadius: 'var(--radius-md)',
              border: '1px solid rgba(16, 185, 129, 0.2)',
              display: 'flex',
              alignItems: 'center',
              gap: '8px',
              fontSize: '12px',
              color: 'var(--primary-hover)',
              fontWeight: 500,
            }}
          >
            <Sparkles size={14} />
            <span>
              Target link: <strong>{originalUrl.trim()}</strong> will be assigned a unique short code.
            </span>
          </div>
        )}
      </form>
    </Modal>
  );
};
