import { Platform, Post, PostStatus } from '@posts-review/shared';

import { PLATFORM_LABELS } from '../constants/labels';
import { usePostsFilters } from '../hooks/usePostsFilters';

import {
  StatusBadge,
  TagsList,
  Table,
  TableHeader,
  TableRow,
  TableCell,
} from './ui';
import '../styles/components/table.css';

interface PostsTableProps {
  posts: Post[];
  onUpdateStatus: (id: number, status: PostStatus) => void;
  onAddTag: (id: number, tag: string) => void;
  onRemoveTag: (id: number, tag: string) => void;
  isUpdating: boolean;
}

export default function PostsTable({
  posts,
  onUpdateStatus,
  onAddTag,
  onRemoveTag,
  isUpdating,
}: PostsTableProps) {
  const { filters, updateFilters } = usePostsFilters();

  const handleStatusChange = (id: number, newStatus: PostStatus) => {
    onUpdateStatus(id, newStatus);
  };

  const handleRemoveTag = (postId: number, tag: string) => {
    onRemoveTag(postId, tag);
  };

  const handleSort = (field: string) => {
    const currentSort = filters.sort || '';
    let newSort: string;

    if (currentSort === field) {
      newSort = `-${field}`;
    } else if (currentSort === `-${field}`) {
      newSort = '';
    } else {
      newSort = field;
    }

    updateFilters({ sort: newSort || undefined });
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  const getPlatformLabel = (platform: string) => {
    return PLATFORM_LABELS[platform as Platform] || platform;
  };

  return (
    <Table>
      <TableHeader currentSort={filters.sort} onSort={handleSort} />
      <tbody>
        {posts.map(post => (
          <TableRow key={post.id}>
            <TableCell className='posts-table__text'>{post.text}</TableCell>
            <TableCell>{getPlatformLabel(post.platform)}</TableCell>
            <TableCell>
              <StatusBadge
                status={post.status}
                onChange={status => handleStatusChange(post.id, status)}
                disabled={isUpdating}
              />
            </TableCell>
            <TableCell>
              <TagsList
                tags={post.tags}
                onRemoveTag={tag => handleRemoveTag(post.id, tag)}
                onAddTag={tag => onAddTag(post.id, tag)}
              />
            </TableCell>
            <TableCell className='posts-table__date'>
              {formatDate(post.created_at)}
            </TableCell>
          </TableRow>
        ))}
      </tbody>
    </Table>
  );
}
