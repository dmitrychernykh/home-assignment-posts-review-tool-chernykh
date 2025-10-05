import React from 'react';
import '../../styles/components/layout.css';

export interface LoadingStateProps {
  message?: string;
  className?: string;
}

export const LoadingState: React.FC<LoadingStateProps> = ({
  message = 'Loading...',
  className = '',
}) => {
  return <div className={`loading ${className}`}>{message}</div>;
};
