import React from 'react';
import '../../styles/components/table.css';

export interface SortableHeaderProps {
  children: React.ReactNode;
  field: string;
  currentSort?: string | null;
  onSort: (field: string) => void;
  title?: string;
  className?: string;
}

export const SortableHeader: React.FC<SortableHeaderProps> = ({
  children,
  field,
  currentSort = '',
  onSort,
  title,
  className = '',
}) => {
  const getSortIcon = (field: string) => {
    if (currentSort === field) {
      return ' ↑';
    } else if (currentSort === `-${field}`) {
      return ' ↓';
    }
    return '';
  };

  const handleClick = () => {
    onSort(field);
  };

  return (
    <th
      className={`posts-table__header-cell posts-table__header-cell--sortable ${className}`}
      onClick={handleClick}
      title={title || `Click to sort by ${field}`}
    >
      {children}
      {getSortIcon(field)}
    </th>
  );
};
