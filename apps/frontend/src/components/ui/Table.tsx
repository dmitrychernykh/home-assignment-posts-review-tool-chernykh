import React from 'react';
import '../../styles/components/table.css';

export interface TableProps {
  children: React.ReactNode;
  className?: string;
}

export const Table: React.FC<TableProps> = ({ children, className = '' }) => {
  return <table className={`posts-table ${className}`}>{children}</table>;
};
