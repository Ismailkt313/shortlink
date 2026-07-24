import React, { useState, type FormEvent } from 'react';
import { Link2 } from 'lucide-react';
import { Modal } from '../../common/ui/Modal';
import { FormField } from '../../common/ui/FormField';
import { Input } from '../../common/ui/Input';
import { Button } from '../../common/ui/Button';
import { isValidUrl } from '../../../utils/format.util';
import { useToast } from '../../../hooks/useToast';
import { urlsApi } from '../../../api/urls.api';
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
  const [loading, setLoading] = useState(false);
  const { addToast } = useToast();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!originalUrl) {
      addToast('error', 'Validation Error', 'Please enter a target URL');
      return;
    }

    let urlToSubmit = originalUrl.trim();
    if (!/^https?:\/\//i.test(urlToSubmit)) {
      urlToSubmit = `https://${urlToSubmit}`;
    }

    if (!isValidUrl(urlToSubmit)) {
      addToast('error', 'Validation Error', 'Please enter a valid URL (e.g. https://example.com)');
      return;
    }

    setLoading(true);
    try {
      const created = await urlsApi.createShortUrl({ originalUrl: urlToSubmit });
      addToast('success', 'Short Link Created!', 'Your link is live and ready');
      setOriginalUrl('');
      onSuccess(created);
      onClose();
    } catch (err: any) {
      addToast('error', 'Creation Failed', err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Create New Short Link"
      footer={
        <>
          <Button variant="ghost" onClick={onClose} disabled={loading}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} isLoading={loading}>
            Create Link
          </Button>
        </>
      }
    >
      <form onSubmit={handleSubmit}>
        <FormField label="Destination URL" required hint="Enter the long URL you want to shorten">
          <Input
            type="text"
            value={originalUrl}
            onChange={(e) => setOriginalUrl(e.target.value)}
            placeholder="https://example.com/very/long/url/path"
            leftIcon={<Link2 size={16} />}
          />
        </FormField>
      </form>
    </Modal>
  );
};
