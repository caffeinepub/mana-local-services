import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { CreateWorkerProfileRequest, UpdateWorkerProfileRequest } from '../../backend';

export function useCreateWorkerProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (request: CreateWorkerProfileRequest) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createWorkerProfile(request);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['workers'] });
      queryClient.invalidateQueries({ queryKey: ['myWorkerProfile'] });
    },
  });
}

export function useUpdateWorkerProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, data }: { id: bigint; data: UpdateWorkerProfileRequest }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.updateWorkerProfile(id, data);
    },
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['workers'] });
      queryClient.invalidateQueries({ queryKey: ['worker', variables.id.toString()] });
      queryClient.invalidateQueries({ queryKey: ['myWorkerProfile'] });
    },
  });
}
