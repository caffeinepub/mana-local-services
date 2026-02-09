import { useQuery } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { Review, WorkerProfile } from '../../backend';

export function useGetWorkerReviews(workerId: bigint) {
  const { actor, isFetching } = useActor();

  return useQuery<Review[]>({
    queryKey: ['reviews', workerId.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getWorkerReviews(workerId);
    },
    enabled: !!actor && !isFetching && workerId > BigInt(0),
  });
}

export function useGetAllReviews() {
  const { actor, isFetching } = useActor();

  return useQuery<Review[]>({
    queryKey: ['allReviews'],
    queryFn: async () => {
      if (!actor) return [];
      const workers: WorkerProfile[] = await actor.getAllWorkerProfiles();
      const allReviews: Review[] = [];
      for (const worker of workers) {
        const reviews = await actor.getWorkerReviews(worker.id);
        allReviews.push(...reviews);
      }
      return allReviews;
    },
    enabled: !!actor && !isFetching,
  });
}
