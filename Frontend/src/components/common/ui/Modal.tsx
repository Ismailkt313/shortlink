import React, { type ReactNode, useEffect, useState, useRef, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import './Modal.css';

export interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  subtitle?: string;
  icon?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
  isDestructive?: boolean;
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  title,
  subtitle,
  icon,
  children,
  footer,
  isDestructive = false,
}) => {
  const [isRendered, setIsRendered] = useState(isOpen);
  const [isClosing, setIsClosing] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const startCloseSequence = useCallback(() => {
    if (isClosing) return;
    setIsClosing(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => {
      setIsRendered(false);
      setIsClosing(false);
      onClose();
      if (previousFocusRef.current) {
        previousFocusRef.current.focus();
      }
    }, 200);
  }, [isClosing, onClose]);

  useEffect(() => {
    if (isOpen) {
      if (timerRef.current) clearTimeout(timerRef.current);
      setIsRendered(true);
      setIsClosing(false);
      previousFocusRef.current = document.activeElement as HTMLElement;
    } else if (isRendered && !isClosing) {
      setIsClosing(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => {
        setIsRendered(false);
        setIsClosing(false);
      }, 200);
    }
  }, [isOpen]);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  // Keyboard navigation & Focus trap
  useEffect(() => {
    if (!isRendered) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        startCloseSequence();
      }

      if (e.key === 'Tab' && containerRef.current) {
        const focusables = containerRef.current.querySelectorAll<HTMLElement>(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        if (focusables.length === 0) return;

        const firstElement = focusables[0];
        const lastElement = focusables[focusables.length - 1];

        if (e.shiftKey) {
          if (document.activeElement === firstElement) {
            lastElement.focus();
            e.preventDefault();
          }
        } else {
          if (document.activeElement === lastElement) {
            firstElement.focus();
            e.preventDefault();
          }
        }
      }
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    // Auto-focus first input or button inside modal
    setTimeout(() => {
      if (containerRef.current) {
        const firstInput = containerRef.current.querySelector<HTMLElement>('input, button:not(.ui-modal__close)');
        if (firstInput) {
          firstInput.focus();
        }
      }
    }, 50);

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isRendered, startCloseSequence]);

  if (!isRendered) return null;

  const handleBackdropClick = () => {
    if (!isDestructive) {
      startCloseSequence();
    }
  };

  return createPortal(
    <div
      className={`ui-modal-backdrop ${isClosing ? 'ui-modal-backdrop--exiting' : ''}`}
      onClick={handleBackdropClick}
    >
      <div
        ref={containerRef}
        className={`ui-modal-container ${isClosing ? 'ui-modal-container--exiting' : ''}`}
        onClick={(e) => e.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby={title ? 'modal-title' : undefined}
      >
        <div className="ui-modal__header">
          <div className="ui-modal__header-left">
            {icon && (
              <div
                className={`ui-modal__icon-wrapper ${
                  isDestructive ? 'ui-modal__icon-wrapper--destructive' : ''
                }`}
              >
                {icon}
              </div>
            )}
            <div>
              {title && <h3 id="modal-title" className="ui-modal__title">{title}</h3>}
              {subtitle && <p className="ui-modal__subtitle">{subtitle}</p>}
            </div>
          </div>
          <button className="ui-modal__close" onClick={startCloseSequence} aria-label="Close modal">
            <X size={18} />
          </button>
        </div>
        <div className="ui-modal__content">{children}</div>
        {footer && <div className="ui-modal__footer">{footer}</div>}
      </div>
    </div>,
    document.body
  );
};
