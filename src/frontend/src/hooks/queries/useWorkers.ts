import { useQuery } from '@tanstack/react-query';
import { useActor } from '../useActor';
import { useInternetIdentity } from '../useInternetIdentity';
import type { WorkerProfile } from '../../backend';

export function useGetAllWorkers() {
  const { actor, isFetching } = useActor();

  return useQuery<WorkerProfile[]>({
    queryKey: ['workers'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllWorkerProfiles();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetWorkerProfile(id: bigint) {
  const { actor, isFetching } = useActor();

  return useQuery<WorkerProfile | null>({
    queryKey: ['worker', id.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getWorkerProfile(id);
    },
    enabled: !!actor && !isFetching && id > BigInt(0),
  });
}

export function useGetMyWorkerProfile() {
  const { actor, isFetching } = useActor();
  const { identity } = useInternetIdentity();
  const { data: allWorkers = [] } = useGetAllWorkers();

  return useQuery<WorkerProfile | null>({
    queryKey: ['myWorkerProfile', identity?.getPrincipal().toString()],
    queryFn: async () => {
      if (!identity) return null;
      const myPrincipal = identity.getPrincipal().toString();
      const myProfile = allWorkers.find(
        (w) => w.owner.toString() === myPrincipal
      );
      return myProfile || null;
    },
    enabled: !!actor && !isFetching && !!identity && allWorkers.length > 0,
  });
}
