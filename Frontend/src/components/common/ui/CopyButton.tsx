import React from 'react';
import { Copy, Check } from 'lucide-react';
import { useCopy } from '../../../hooks/useCopy';
import { useToast } from '../../../hooks/useToast';
import { Button, type ButtonProps } from './Button';

export interface CopyButtonProps extends Omit<ButtonProps, 'onClick'> {
  textToCopy: string;
}

export const CopyButton: React.FC<CopyButtonProps> = ({
  textToCopy,
  variant = 'secondary',
  size = 'sm',
  children,
  ...props
}) => {
  const { isCopied, copy } = useCopy(1800);
  const { addToast } = useToast();

  const handleCopyClick = async (e: React.MouseEvent) => {
    e.stopPropagation();
    const success = await copy(textToCopy);
    if (success) {
      addToast('success', 'Copied to Clipboard!', 'Link copied to clipboard');
    }
  };

  return (
    <Button
      variant={isCopied ? 'primary' : variant}
      size={size}
      onClick={handleCopyClick}
      leftIcon={
        <span
          style={{
            display: 'inline-flex',
            transform: isCopied ? 'scale(1.15)' : 'scale(1)',
            transition: 'transform 180ms cubic-bezier(0.34, 1.56, 0.64, 1)',
          }}
        >
          {isCopied ? <Check size={14} /> : <Copy size={14} />}
        </span>
      }
      {...props}
    >
      {children || (isCopied ? 'Copied!' : 'Copy')}
    </Button>
  );
};
