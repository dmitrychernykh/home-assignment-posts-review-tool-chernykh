import React from 'react';
import '../../styles/components/input.css';

export interface SelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export interface SelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  size?: 'small' | 'medium' | 'large';
  state?: 'default' | 'error' | 'success';
  label?: string;
  error?: string;
  helperText?: string;
  options: SelectOption[];
  placeholder?: string;
}

export const Select: React.FC<SelectProps> = ({
  size = 'medium',
  state = 'default',
  label,
  error,
  helperText,
  options,
  placeholder,
  className = '',
  id,
  ...props
}) => {
  const selectId =
    id || `select-${Math.random().toString(36).substring(2, 11)}`;

  const baseClass = 'select';
  const sizeClass = size !== 'medium' ? `select--${size}` : '';
  const stateClass = state !== 'default' ? `select--${state}` : '';

  const selectClasses = [baseClass, sizeClass, stateClass, className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className='input-group'>
      {label && (
        <label htmlFor={selectId} className='input-group__label'>
          {label}
        </label>
      )}
      <select id={selectId} className={selectClasses} {...props}>
        {placeholder && (
          <option value='' disabled>
            {placeholder}
          </option>
        )}
        {options.map(option => (
          <option
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </option>
        ))}
      </select>
      {error && <div className='input-group__error'>{error}</div>}
      {helperText && !error && (
        <div className='input-group__helper'>{helperText}</div>
      )}
    </div>
  );
};
