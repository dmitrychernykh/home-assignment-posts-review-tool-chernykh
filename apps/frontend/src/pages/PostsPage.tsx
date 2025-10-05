import { Container } from '../components/layout/Container';
import { EmptyState } from '../components/layout/EmptyState';
import { ErrorState } from '../components/layout/ErrorState';
import { LoadingState } from '../components/layout/LoadingState';
import Pagination from '../components/Pagination';
import PostsFilters from '../components/PostsFilters';
import PostsTable from '../components/PostsTable';
import { useAddPostTag } from '../hooks/useAddPostTag';
import { usePosts } from '../hooks/usePosts';
import { useRemovePostTag } from '../hooks/useRemovePostTag';
import { useUpdatePostStatus } from '../hooks/useUpdatePostStatus';
import '../styles/components/layout.css';

export default function PostsPage() {
  const { posts, total, isLoading, isError, error } = usePosts();

  const updateStatusMutation = useUpdatePostStatus();
  const addTagMutation = useAddPostTag();
  const removeTagMutation = useRemovePostTag();

  if (isLoading) {
    return (
      <Container variant='posts'>
        <LoadingState message='Loading posts...' />
      </Container>
    );
  }

  if (isError) {
    return (
      <Container variant='posts'>
        <ErrorState
          message={`Error loading posts: ${error?.message || 'Unknown error'}`}
        />
      </Container>
    );
  }

  const hasData = posts.length > 0;

  return (
    <Container variant='posts'>
      <PostsFilters />

      {!hasData && (
        <EmptyState
          title='No posts found'
          message='Try adjusting your filters or search terms'
        />
      )}

      {hasData && (
        <PostsTable
          posts={posts}
          onUpdateStatus={(id, status) =>
            updateStatusMutation.mutate({ id, status })
          }
          onAddTag={(id, tag) => addTagMutation.mutate({ id, tag })}
          onRemoveTag={(id, tag) => removeTagMutation.mutate({ id, tag })}
          isUpdating={updateStatusMutation.isPending}
        />
      )}
      {hasData && <Pagination total={total} />}
    </Container>
  );
}
