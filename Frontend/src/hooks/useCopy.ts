import { useState, useCallback } from 'react';
import { copyToClipboard } from '../utils/clipboard.util';

export function useCopy(timeout: number = 1500) {
  const [isCopied, setIsCopied] = useState<boolean>(false);

  const handleCopy = useCallback(
    async (text: string) => {
      const success = await copyToClipboard(text);
      if (success) {
        setIsCopied(true);
        setTimeout(() => {
          setIsCopied(false);
        }, timeout);
      }
      return success;
    },
    [timeout],
  );

  return { isCopied, copy: handleCopy };
}
