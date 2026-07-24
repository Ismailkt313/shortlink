import React from 'react';
import { Copy, Check } from 'lucide-react';
import { useCopy } from '../../../hooks/useCopy';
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
  const { isCopied, copy } = useCopy(1500);

  return (
    <Button
      variant={isCopied ? 'primary' : variant}
      size={size}
      onClick={() => copy(textToCopy)}
      leftIcon={isCopied ? <Check size={14} /> : <Copy size={14} />}
      {...props}
    >
      {children || (isCopied ? 'Copied' : 'Copy')}
    </Button>
  );
};
