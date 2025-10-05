import { PostStatus } from '@posts-review/shared';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { PostsApiService } from '../services/postsApi';

export function useUpdatePostStatus() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, status }: { id: number; status: PostStatus }) =>
      PostsApiService.updatePostStatus(id, status),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
    },
  });
}
