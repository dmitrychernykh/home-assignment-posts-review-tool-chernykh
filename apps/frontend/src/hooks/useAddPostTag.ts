import { useMutation, useQueryClient } from '@tanstack/react-query';

import { PostsApiService } from '../services/postsApi';

export function useAddPostTag() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, tag }: { id: number; tag: string }) =>
      PostsApiService.addTag(id, tag),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['posts'] });
      queryClient.invalidateQueries({ queryKey: ['tags'] });
    },
  });
}
