import React from 'react';
import '../../styles/components/input.css';

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'> {
  size?: 'small' | 'medium' | 'large';
  state?: 'default' | 'error' | 'success';
  label?: string;
  error?: string;
  helperText?: string;
}

export const Input: React.FC<InputProps> = ({
  size = 'medium',
  state = 'default',
  label,
  error,
  helperText,
  className = '',
  id,
  ...props
}) => {
  const inputId = id || `input-${Math.random().toString(36).substring(2, 11)}`;

  const baseClass = 'input';
  const sizeClass = size !== 'medium' ? `input--${size}` : '';
  const stateClass = state !== 'default' ? `input--${state}` : '';

  const inputClasses = [baseClass, sizeClass, stateClass, className]
    .filter(Boolean)
    .join(' ');

  return (
    <div className='input-group'>
      {label && (
        <label htmlFor={inputId} className='input-group__label'>
          {label}
        </label>
      )}
      <input id={inputId} className={inputClasses} {...props} />
      {error && <div className='input-group__error'>{error}</div>}
      {helperText && !error && (
        <div className='input-group__helper'>{helperText}</div>
      )}
    </div>
  );
};
