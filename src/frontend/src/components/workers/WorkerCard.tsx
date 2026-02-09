import { Card, CardContent } from '../ui/card';
import { Badge } from '../ui/badge';
import { Star, MapPin, DollarSign } from 'lucide-react';
import type { WorkerProfile } from '../../backend';

interface WorkerCardProps {
  worker: WorkerProfile;
  rating: number;
  onClick: () => void;
}

export default function WorkerCard({ worker, rating, onClick }: WorkerCardProps) {
  return (
    <Card
      className="cursor-pointer transition-all hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
      onClick={onClick}
    >
      <CardContent className="p-6">
        <div className="flex items-start gap-4">
          <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <img
              src="/assets/generated/profile-placeholder.dim_512x512.png"
              alt={worker.name}
              className="h-12 w-12 rounded-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0 space-y-2">
            <div className="flex items-start justify-between gap-2">
              <h3 className="text-xl font-semibold text-foreground truncate">
                {worker.name}
              </h3>
              {rating > 0 && (
                <div className="flex items-center gap-1 shrink-0">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span className="font-semibold">{rating.toFixed(1)}</span>
                </div>
              )}
            </div>
            <Badge variant="secondary">{worker.serviceType}</Badge>
            <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
              <div className="flex items-center gap-1">
                <MapPin className="h-4 w-4" />
                <span>{worker.area}</span>
              </div>
              <div className="flex items-center gap-1">
                <DollarSign className="h-4 w-4" />
                <span>₹{Number(worker.hourlyRate)}/hr</span>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
