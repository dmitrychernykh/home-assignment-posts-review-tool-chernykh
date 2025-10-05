import React from 'react';
import '../../styles/components/table.css';

export interface TableRowProps {
  children: React.ReactNode;
  className?: string;
}

export const TableRow: React.FC<TableRowProps> = ({
  children,
  className = '',
}) => {
  return <tr className={`posts-table__row ${className}`}>{children}</tr>;
};
