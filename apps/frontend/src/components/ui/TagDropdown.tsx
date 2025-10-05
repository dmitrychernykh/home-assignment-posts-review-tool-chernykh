import React, { useState, useEffect } from 'react';

import { Tag } from './Tag';
import '../../styles/components/filters.css';

export interface TagDropdownProps {
  label: string;
  availableTags: string[];
  selectedTags: string[];
  onTagToggle: (tag: string) => void;
  onTagClear: () => void;
  placeholder?: string;
  className?: string;
}

export const TagDropdown: React.FC<TagDropdownProps> = ({
  label,
  availableTags,
  selectedTags,
  onTagToggle,
  onTagClear,
  placeholder = 'Select tags...',
  className = '',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownId = `tag-dropdown-${Math.random().toString(36).substring(2, 11)}`;

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element;
      if (!target.closest('.filters__tag-dropdown')) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      return () =>
        document.removeEventListener('mousedown', handleClickOutside);
    }
  }, [isOpen]);

  const handleTagToggle = (tag: string) => {
    onTagToggle(tag);
  };

  const handleTagClear = (e: React.MouseEvent) => {
    e.stopPropagation();
    onTagClear();
  };

  const handleOptionClick = (e: React.MouseEvent, tag: string) => {
    e.stopPropagation();
    handleTagToggle(tag);
  };

  return (
    <div className={`filters__tag-dropdown ${className}`}>
      <label htmlFor={dropdownId} className='filters__label'>
        {label}
      </label>
      <div className='filters__tag-dropdown-wrapper'>
        <div
          id={dropdownId}
          className='filters__tag-input'
          onClick={() => setIsOpen(!isOpen)}
          role='combobox'
          aria-controls={dropdownId}
          tabIndex={0}
          aria-expanded={isOpen}
          onKeyDown={e => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setIsOpen(!isOpen);
            }
          }}
        >
          <div className='filters__tag-content'>
            {selectedTags.length > 0 ? (
              selectedTags.map(tag => (
                <Tag
                  key={tag}
                  variant='primary'
                  onRemove={() => handleTagToggle(tag)}
                >
                  {tag}
                </Tag>
              ))
            ) : (
              <span className='filters__tag-placeholder'>{placeholder}</span>
            )}
          </div>
          <span className='filters__tag-arrow'>{isOpen ? '▲' : '▼'}</span>
        </div>

        {isOpen && (
          <div className='filters__tag-dropdown-menu'>
            <div className='filters__tag-dropdown-header'>
              <span className='filters__tag-dropdown-title'>
                Available Tags
              </span>
              {selectedTags.length > 0 && (
                <button
                  className='filters__tag-clear-button'
                  onClick={handleTagClear}
                >
                  Clear All
                </button>
              )}
            </div>
            {availableTags.map(tag => (
              <div
                key={tag}
                className={`filters__tag-option ${
                  selectedTags.includes(tag)
                    ? 'filters__tag-option--selected'
                    : ''
                }`}
                onClick={e => handleOptionClick(e, tag)}
                role='option'
                tabIndex={0}
                aria-selected={selectedTags.includes(tag)}
                onKeyDown={e => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    handleTagToggle(tag);
                  }
                }}
              >
                <input
                  type='checkbox'
                  className='filters__tag-checkbox'
                  checked={selectedTags.includes(tag)}
                  onChange={() => {}} // Handled by parent onClick
                />
                <span className='filters__tag-option-text'>{tag}</span>
              </div>
            ))}
            {availableTags.length === 0 && (
              <div className='filters__tag-empty'>No tags available</div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
