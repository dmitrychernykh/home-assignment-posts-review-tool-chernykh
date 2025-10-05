import { useMutation, useQueryClient } from '@tanstack/react-query';

import { PostsApiService } from '../services/postsApi';

export function useRemovePostTag() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, tag }: { id: number; tag: string }) =>
      PostsApiService.removeTag(id, tag),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      queryClient.invalidateQueries({ queryKey: ['tags'] });
    },
  });
}
