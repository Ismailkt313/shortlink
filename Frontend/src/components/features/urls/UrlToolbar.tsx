import React, { useEffect, useRef } from 'react';
import { Search, X, ArrowUpDown, Plus, LayoutGrid, List } from 'lucide-react';
import { Button } from '../../common/ui/Button';
import './UrlToolbar.css';

export type FilterChip = 'all' | 'clicks' | 'recent';
export type SortOption = 'newest' | 'clicks' | 'oldest';
export type ViewMode = 'table' | 'cards';

export interface UrlToolbarProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  activeFilter: FilterChip;
  onFilterChange: (filter: FilterChip) => void;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  onCreateClick: () => void;
  totalCount: number;
}

export const UrlToolbar: React.FC<UrlToolbarProps> = ({
  searchQuery,
  onSearchChange,
  activeFilter,
  onFilterChange,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
  onCreateClick,
  totalCount,
}) => {
  const searchInputRef = useRef<HTMLInputElement>(null);

  // "/" keyboard shortcut to focus search input
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="url-toolbar ui-glass">
      <div className="url-toolbar__container">
        {/* Search Input with Icon & Keyboard Hint */}
        <div className="url-toolbar__search-wrapper">
          <Search size={15} className="url-toolbar__search-icon" />
          <input
            ref={searchInputRef}
            type="text"
            className="url-toolbar__search-input"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search links or destination URLs..."
          />
          {searchQuery ? (
            <button
              className="url-toolbar__search-clear"
              onClick={() => onSearchChange('')}
              title="Clear search"
            >
              <X size={14} />
            </button>
          ) : (
            <kbd className="url-toolbar__kbd">/</kbd>
          )}
        </div>

        {/* Filter Chips */}
        <div className="url-toolbar__filter-chips">
          <button
            className={`url-toolbar__chip ${activeFilter === 'all' ? 'url-toolbar__chip--active' : ''}`}
            onClick={() => onFilterChange('all')}
          >
            All Links ({totalCount})
          </button>
          <button
            className={`url-toolbar__chip ${activeFilter === 'clicks' ? 'url-toolbar__chip--active' : ''}`}
            onClick={() => onFilterChange('clicks')}
          >
            Top Performing
          </button>
          <button
            className={`url-toolbar__chip ${activeFilter === 'recent' ? 'url-toolbar__chip--active' : ''}`}
            onClick={() => onFilterChange('recent')}
          >
            Recently Added
          </button>
        </div>

        {/* Right Section: Sort & View Toggle & Primary Action */}
        <div className="url-toolbar__right-actions">
          <div className="url-toolbar__sort">
            <ArrowUpDown size={14} className="url-toolbar__sort-icon" />
            <select
              value={sortBy}
              onChange={(e) => onSortChange(e.target.value as SortOption)}
              className="url-toolbar__sort-select"
            >
              <option value="newest">Newest First</option>
              <option value="clicks">Most Clicks</option>
              <option value="oldest">Oldest First</option>
            </select>
          </div>

          <div className="url-toolbar__view-toggle">
            <button
              className={`url-toolbar__view-btn ${viewMode === 'table' ? 'url-toolbar__view-btn--active' : ''}`}
              onClick={() => onViewModeChange('table')}
              title="Table view"
            >
              <List size={16} />
            </button>
            <button
              className={`url-toolbar__view-btn ${viewMode === 'cards' ? 'url-toolbar__view-btn--active' : ''}`}
              onClick={() => onViewModeChange('cards')}
              title="Card view"
            >
              <LayoutGrid size={16} />
            </button>
          </div>

          <Button
            variant="primary"
            size="sm"
            onClick={onCreateClick}
            leftIcon={<Plus size={15} />}
            className="url-toolbar__create-btn"
          >
            Create Link
          </Button>
        </div>
      </div>
    </div>
  );
};
