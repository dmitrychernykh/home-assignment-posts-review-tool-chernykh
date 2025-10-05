import { useQuery } from '@tanstack/react-query';

import { PostsApiService } from '../services/postsApi';

import { usePostsFilters } from './usePostsFilters';

export function usePosts() {
  const { toApiQuery } = usePostsFilters();

  const query = useQuery({
    queryKey: ['posts', toApiQuery()],
    queryFn: () => PostsApiService.getPosts(toApiQuery()),
  });

  return {
    posts: query.data?.data || [],
    total: query.data?.total || 0,
    isLoading: query.isLoading,
    isError: query.isError,
    error: query.error,
  };
}
