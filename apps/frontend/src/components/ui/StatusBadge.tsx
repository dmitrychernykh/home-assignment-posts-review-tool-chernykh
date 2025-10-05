import { PostStatus } from '@posts-review/shared';
import React from 'react';

import { STATUS_LABELS } from '../../constants/labels';
import '../../styles/components/table.css';

export interface StatusBadgeProps {
  status: PostStatus;
  onChange?: (status: PostStatus) => void;
  disabled?: boolean;
  className?: string;
}

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  onChange,
  disabled = false,
  className = '',
}) => {
  const getStatusClass = (status: PostStatus) => {
    switch (status) {
      case 'FLAGGED':
        return 'posts-table__status--flagged';
      case 'UNDER_REVIEW':
        return 'posts-table__status--under-review';
      case 'DISMISSED':
        return 'posts-table__status--dismissed';
      default:
        return '';
    }
  };

  const getStatusLabel = (status: PostStatus) => {
    return STATUS_LABELS[status] || status;
  };

  if (onChange) {
    return (
      <select
        value={status}
        onChange={e => onChange(e.target.value as PostStatus)}
        disabled={disabled}
        className={`posts-table__status ${getStatusClass(status)} ${className}`}
      >
        <option value={PostStatus.FLAGGED}>
          {getStatusLabel(PostStatus.FLAGGED)}
        </option>
        <option value={PostStatus.UNDER_REVIEW}>
          {getStatusLabel(PostStatus.UNDER_REVIEW)}
        </option>
        <option value={PostStatus.DISMISSED}>
          {getStatusLabel(PostStatus.DISMISSED)}
        </option>
      </select>
    );
  }

  return (
    <span
      className={`posts-table__status ${getStatusClass(status)} ${className}`}
    >
      {getStatusLabel(status)}
    </span>
  );
};
