import React from 'react';
import '../../styles/components/layout.css';

export interface EmptyStateProps {
  title: string;
  message?: string;
  action?: React.ReactNode;
  className?: string;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  message,
  action,
  className = '',
}) => {
  return (
    <div className={`empty ${className}`}>
      <div className='empty__title'>{title}</div>
      {message && <div className='empty__text'>{message}</div>}
      {action && <div style={{ marginTop: '1rem' }}>{action}</div>}
    </div>
  );
};
