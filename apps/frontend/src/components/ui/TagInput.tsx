import React, { useState } from 'react';
import '../../styles/components/tag.css';

export interface TagInputProps {
  onAdd: (tag: string) => void;
  onCancel: () => void;
  placeholder?: string;
  className?: string;
}

export const TagInput: React.FC<TagInputProps> = ({
  onAdd,
  onCancel,
  placeholder = 'New tag',
  className = '',
}) => {
  const [value, setValue] = useState('');

  const handleAdd = () => {
    if (value.trim()) {
      onAdd(value.trim());
      setValue('');
    }
  };

  const handleCancel = () => {
    setValue('');
    onCancel();
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleAdd();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  return (
    <div className={`tag-input ${className}`}>
      <input
        type='text'
        value={value}
        onChange={e => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        className='tag-input__field'
      />
      <button
        type='button'
        className='tag-input__button tag-input__button--add'
        onClick={handleAdd}
      >
        +
      </button>
      <button
        type='button'
        className='tag-input__button tag-input__button--cancel'
        onClick={handleCancel}
      >
        ×
      </button>
    </div>
  );
};
