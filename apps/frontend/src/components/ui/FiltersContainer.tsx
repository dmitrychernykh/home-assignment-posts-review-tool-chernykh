import React from 'react';
import '../../styles/components/filters.css';

export interface FiltersContainerProps {
  children: React.ReactNode;
  className?: string;
}

export const FiltersContainer: React.FC<FiltersContainerProps> = ({
  children,
  className = '',
}) => {
  return <div className={`filters ${className}`}>{children}</div>;
};
