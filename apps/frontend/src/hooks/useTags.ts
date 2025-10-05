import { useQuery } from '@tanstack/react-query';

import { PostsApiService } from '../services/postsApi';

export function useTags() {
  const {
    data: tags = [],
    isLoading: loading,
    error,
  } = useQuery({
    queryKey: ['tags'],
    queryFn: PostsApiService.getAllTags,
    staleTime: 1000 * 60 * 60 * 24, // 24 hours
  });

  return {
    tags,
    loading,
    error: error?.message || null,
  };
}
