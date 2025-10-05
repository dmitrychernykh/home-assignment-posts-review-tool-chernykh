import React from 'react';
import '../../styles/components/layout.css';

export interface ErrorStateProps {
  message: string;
  onRetry?: () => void;
  className?: string;
}

export const ErrorState: React.FC<ErrorStateProps> = ({
  message,
  onRetry,
  className = '',
}) => {
  return (
    <div className={`error ${className}`}>
      <div>{message}</div>
      {onRetry && (
        <button
          onClick={onRetry}
          className='button button--primary'
          style={{ marginTop: '1rem' }}
        >
          Try Again
        </button>
      )}
    </div>
  );
};
