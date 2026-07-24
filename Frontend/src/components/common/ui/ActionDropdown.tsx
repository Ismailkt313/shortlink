import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { MoreHorizontal, Copy, ExternalLink, BarChart2, Trash2 } from 'lucide-react';
import './ActionDropdown.css';

export interface ActionDropdownProps {
  onCopy: () => void;
  onOpen: () => void;
  onViewDetails: () => void;
  onDelete: () => void;
}

export const ActionDropdown: React.FC<ActionDropdownProps> = ({
  onCopy,
  onOpen,
  onViewDetails,
  onDelete,
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState<{ top: number; right: number }>({ top: 0, right: 0 });

  const updatePosition = () => {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect();
      setCoords({
        top: rect.bottom + 4,
        right: window.innerWidth - rect.right,
      });
    }
  };

  useEffect(() => {
    if (isOpen) {
      updatePosition();
      const handleScroll = () => updatePosition();
      const handleResize = () => updatePosition();
      const handleClickOutside = (event: MouseEvent) => {
        if (
          menuRef.current &&
          !menuRef.current.contains(event.target as Node) &&
          triggerRef.current &&
          !triggerRef.current.contains(event.target as Node)
        ) {
          setIsOpen(false);
        }
      };

      window.addEventListener('scroll', handleScroll, true);
      window.addEventListener('resize', handleResize);
      document.addEventListener('mousedown', handleClickOutside);

      return () => {
        window.removeEventListener('scroll', handleScroll, true);
        window.removeEventListener('resize', handleResize);
        document.removeEventListener('mousedown', handleClickOutside);
      };
    }
  }, [isOpen]);

  const handleAction = (fn: () => void) => {
    setIsOpen(false);
    fn();
  };

  return (
    <div className="action-dropdown">
      <button
        ref={triggerRef}
        type="button"
        className={`action-dropdown__trigger ${isOpen ? 'action-dropdown__trigger--active' : ''}`}
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
        aria-label="More actions"
        title="More actions"
      >
        <MoreHorizontal size={16} />
      </button>

      {isOpen &&
        createPortal(
          <div
            ref={menuRef}
            className="action-dropdown__menu action-dropdown__menu--portal animate-fade-in"
            style={{
              position: 'fixed',
              top: `${coords.top}px`,
              right: `${coords.right}px`,
              zIndex: 99999,
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              className="action-dropdown__item"
              onClick={() => handleAction(onCopy)}
            >
              <Copy size={14} />
              <span>Copy Short Link</span>
            </button>

            <button
              type="button"
              className="action-dropdown__item"
              onClick={() => handleAction(onOpen)}
            >
              <ExternalLink size={14} />
              <span>Open Link</span>
            </button>

            <button
              type="button"
              className="action-dropdown__item"
              onClick={() => handleAction(onViewDetails)}
            >
              <BarChart2 size={14} />
              <span>View Analytics</span>
            </button>

            <div className="action-dropdown__divider" />

            <button
              type="button"
              className="action-dropdown__item action-dropdown__item--destructive"
              onClick={() => handleAction(onDelete)}
            >
              <Trash2 size={14} />
              <span>Delete Link</span>
            </button>
          </div>,
          document.body
        )}
    </div>
  );
};
