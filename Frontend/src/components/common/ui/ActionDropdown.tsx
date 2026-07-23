import React, { useState, useRef, useEffect } from 'react';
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
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [isOpen]);

  const handleAction = (fn: () => void) => {
    setIsOpen(false);
    fn();
  };

  return (
    <div className="action-dropdown" ref={dropdownRef}>
      <button
        type="button"
        className="action-dropdown__trigger"
        onClick={(e) => {
          e.stopPropagation();
          setIsOpen(!isOpen);
        }}
        aria-label="More actions"
        title="More actions"
      >
        <MoreHorizontal size={16} />
      </button>

      {isOpen && (
        <div className="action-dropdown__menu animate-fade-in" onClick={(e) => e.stopPropagation()}>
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
            <span>Test Redirect</span>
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
        </div>
      )}
    </div>
  );
};
