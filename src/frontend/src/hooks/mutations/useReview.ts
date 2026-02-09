import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { CreateReviewRequest } from '../../backend';

export function useCreateReview() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (request: CreateReviewRequest) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createReview(request);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['reviews', variables.workerId.toString()] });
      queryClient.invalidateQueries({ queryKey: ['allReviews'] });
      queryClient.invalidateQueries({ queryKey: ['worker', variables.workerId.toString()] });
    },
  });
}
