import React from 'react';
import '../../styles/components/filters.css';

export interface FilterRowProps {
  children: React.ReactNode;
  className?: string;
}

export const FilterRow: React.FC<FilterRowProps> = ({
  children,
  className = '',
}) => {
  return <div className={`filters__row ${className}`}>{children}</div>;
};
