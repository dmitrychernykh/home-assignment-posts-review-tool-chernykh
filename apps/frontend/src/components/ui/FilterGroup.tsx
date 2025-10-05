import React from 'react';
import '../../styles/components/filters.css';

export interface FilterGroupProps {
  children: React.ReactNode;
  className?: string;
}

export const FilterGroup: React.FC<FilterGroupProps> = ({
  children,
  className = '',
}) => {
  return <div className={`filters__group ${className}`}>{children}</div>;
};
