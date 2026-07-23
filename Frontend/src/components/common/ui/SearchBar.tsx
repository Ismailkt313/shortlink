import React, { type ChangeEvent } from 'react';
import { Search, X } from 'lucide-react';
import { Input } from './Input';
import './SearchBar.css';

export interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
}

export const SearchBar: React.FC<SearchBarProps> = ({
  value,
  onChange,
  placeholder = 'Search links...',
}) => {
  return (
    <div className="ui-search-bar">
      <Input
        value={value}
        onChange={(e: ChangeEvent<HTMLInputElement>) => onChange(e.target.value)}
        placeholder={placeholder}
        leftIcon={<Search size={16} />}
        rightIcon={
          value ? (
            <button
              className="ui-search-bar__clear"
              onClick={() => onChange('')}
              aria-label="Clear search"
            >
              <X size={14} />
            </button>
          ) : undefined
        }
      />
    </div>
  );
};
