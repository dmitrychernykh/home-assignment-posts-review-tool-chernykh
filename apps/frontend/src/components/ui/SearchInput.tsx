import React, { useEffect, useRef } from 'react';

import { useDeferredState } from '../../hooks/useDeferredState';

import { Input } from './Input';
import '../../styles/components/filters.css';

export interface SearchInputProps {
  label: string;
  value?: string;
  defaultValue?: string | null;
  onChange?: (value: string) => void;
  onSearch: (value: string) => void;
  placeholder?: string;
  loadingText?: string;
  className?: string;
}

export const SearchInput: React.FC<SearchInputProps> = ({
  label,
  defaultValue,
  onChange,
  onSearch,
  placeholder = 'Search...',
  loadingText = 'Searching...',
  className = '',
}) => {
  const onSearchRef = useRef(onSearch);

  const [searchInput, deferredSearchValue, setSearchInput, isSearching] =
    useDeferredState(defaultValue ?? '');

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setSearchInput(value);
    onChange?.(value);
  };

  const handleClear = () => {
    setSearchInput('', true);
    onChange?.('');
  };

  useEffect(() => {
    onSearchRef.current(deferredSearchValue);
  }, [deferredSearchValue]);

  return (
    <div className={`filters__search-container ${className}`}>
      <Input
        label={label}
        type='text'
        placeholder={placeholder}
        value={searchInput}
        onChange={handleSearchChange}
      />
      {searchInput && (
        <button
          type='button'
          className='filters__search-clear'
          onClick={handleClear}
          aria-label='Clear search'
        >
          ×
        </button>
      )}
      {isSearching && (
        <div className='filters__search-loading'>{loadingText}</div>
      )}
    </div>
  );
};
