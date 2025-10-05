import React from 'react';
import '../../styles/components/tag.css';

export interface TagProps {
  children: React.ReactNode;
  variant?: 'primary' | 'removable' | 'add' | 'cancel';
  onClick?: () => void;
  onRemove?: () => void;
  className?: string;
}

export const Tag: React.FC<TagProps> = ({
  children,
  variant = 'primary',
  onClick,
  onRemove,
  className = '',
}) => {
  const baseClass = 'tag';
  const variantClass = `tag--${variant}`;

  const tagClasses = [baseClass, variantClass, className]
    .filter(Boolean)
    .join(' ');

  const handleClick = () => {
    if (onClick) {
      onClick();
    }
  };

  const handleRemove = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (onRemove) {
      onRemove();
    }
  };

  return (
    <span
      className={tagClasses}
      onClick={handleClick}
      role='button'
      tabIndex={0}
      onKeyDown={e => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleClick();
        }
      }}
    >
      <span className='tag__text'>{children}</span>
      {variant === 'removable' && onRemove && (
        <button
          className='tag__remove-button'
          onClick={handleRemove}
          type='button'
        >
          ×
        </button>
      )}
    </span>
  );
};
