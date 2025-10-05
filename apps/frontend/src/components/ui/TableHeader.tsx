import React from 'react';

import { SortableHeader } from './SortableHeader';
import '../../styles/components/table.css';

export interface TableHeaderProps {
  currentSort?: string | null;
  onSort: (field: string) => void;
  className?: string;
}

export const TableHeader: React.FC<TableHeaderProps> = ({
  currentSort,
  onSort,
  className = '',
}) => {
  return (
    <thead className={`posts-table__header ${className}`}>
      <tr>
        <SortableHeader
          field='text'
          currentSort={currentSort}
          onSort={onSort}
          title='Click to sort by text'
        >
          Text
        </SortableHeader>
        <SortableHeader
          field='platform'
          currentSort={currentSort}
          onSort={onSort}
          title='Click to sort by platform'
        >
          Platform
        </SortableHeader>
        <SortableHeader
          field='status'
          currentSort={currentSort}
          onSort={onSort}
          title='Click to sort by status'
        >
          Status
        </SortableHeader>
        <th className='posts-table__header-cell'>Tags</th>
        <SortableHeader
          field='createdAt'
          currentSort={currentSort}
          onSort={onSort}
          title='Click to sort by created date'
        >
          Created
        </SortableHeader>
      </tr>
    </thead>
  );
};
