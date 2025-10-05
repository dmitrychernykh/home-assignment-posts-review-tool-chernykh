import React from 'react';
import '../../styles/components/table.css';

export interface TableCellProps {
  children: React.ReactNode;
  className?: string;
}

export const TableCell: React.FC<TableCellProps> = ({
  children,
  className = '',
}) => {
  return <td className={`posts-table__cell ${className}`}>{children}</td>;
};
