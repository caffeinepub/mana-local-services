import { useParams, useNavigate, useSearch } from '@tanstack/react-router';
import { useState } from 'react';
import { useGetAllWorkers } from '../hooks/queries/useWorkers';
import { useGetAllReviews } from '../hooks/queries/useReviews';
import WorkerCard from '../components/workers/WorkerCard';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { ArrowLeft, Search } from 'lucide-react';

export default function WorkersListPage() {
  const { serviceType } = useParams({ strict: false });
  const navigate = useNavigate();
  const [areaFilter, setAreaFilter] = useState('');

  const { data: workers = [], isLoading: workersLoading, isError: workersError } = useGetAllWorkers();
  const { data: reviews = [] } = useGetAllReviews();

  const filteredWorkers = workers.filter((worker) => {
    const matchesService = worker.serviceType === serviceType;
    const matchesArea = !areaFilter || worker.area.toLowerCase().includes(areaFilter.toLowerCase());
    return matchesService && matchesArea;
  });

  const getWorkerRating = (workerId: bigint) => {
    const workerReviews = reviews.filter((r) => r.workerId === workerId);
    if (workerReviews.length === 0) return 0;
    const sum = workerReviews.reduce((acc, r) => acc + Number(r.rating), 0);
    return sum / workerReviews.length;
  };

  const handleWorkerClick = (workerId: bigint) => {
    navigate({ to: '/worker/$workerId', params: { workerId: workerId.toString() } });
  };

  return (
    <div className="container max-w-4xl mx-auto px-4 py-8">
      <div className="space-y-6">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate({ to: '/home' })}
            className="shrink-0"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <div>
            <h2 className="text-3xl font-bold text-foreground">{serviceType}</h2>
            <p className="text-muted-foreground">Find trusted professionals in your area</p>
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="area" className="text-base">Filter by Area</Label>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              id="area"
              value={areaFilter}
              onChange={(e) => setAreaFilter(e.target.value)}
              placeholder="Enter area or locality"
              className="h-12 pl-10 text-base"
            />
          </div>
        </div>

        {workersLoading && (
          <div className="text-center py-12">
            <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4" />
            <p className="text-muted-foreground">Loading workers...</p>
          </div>
        )}

        {workersError && (
          <div className="text-center py-12 bg-destructive/10 rounded-lg p-6">
            <p className="text-destructive font-medium">Failed to load workers. Please try again.</p>
          </div>
        )}

        {!workersLoading && !workersError && filteredWorkers.length === 0 && (
          <div className="text-center py-12 bg-muted/30 rounded-lg p-6">
            <p className="text-muted-foreground text-lg">
              No workers found for this service{areaFilter ? ' in this area' : ''}.
            </p>
          </div>
        )}

        {!workersLoading && !workersError && filteredWorkers.length > 0 && (
          <div className="grid gap-4">
            {filteredWorkers.map((worker) => (
              <WorkerCard
                key={worker.id.toString()}
                worker={worker}
                rating={getWorkerRating(worker.id)}
                onClick={() => handleWorkerClick(worker.id)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
