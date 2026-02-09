import { useQuery } from '@tanstack/react-query';
import { useActor } from '../useActor';
import type { Booking } from '../../backend';

export function useGetBooking(id: bigint) {
  const { actor, isFetching } = useActor();

  return useQuery<Booking | null>({
    queryKey: ['booking', id.toString()],
    queryFn: async () => {
      if (!actor) return null;
      return actor.getBooking(id);
    },
    enabled: !!actor && !isFetching && id > BigInt(0),
  });
}

export function useGetMyBookings() {
  const { actor, isFetching } = useActor();

  return useQuery<Booking[]>({
    queryKey: ['myBookings'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getMyBookings();
    },
    enabled: !!actor && !isFetching,
  });
}
