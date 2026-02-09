import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetWorkerProfile } from '../hooks/queries/useWorkers';
import { useGetWorkerReviews } from '../hooks/queries/useReviews';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import WorkerContactActions from '../components/workers/WorkerContactActions';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '../components/ui/avatar';
import { Badge } from '../components/ui/badge';
import { Separator } from '../components/ui/separator';
import { ArrowLeft, Star, MapPin, DollarSign } from 'lucide-react';

export default function WorkerProfilePage() {
  const { workerId } = useParams({ strict: false });
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();

  const { data: worker, isLoading: workerLoading, isError: workerError } = useGetWorkerProfile(workerId ? BigInt(workerId) : BigInt(0));
  const { data: reviews = [] } = useGetWorkerReviews(workerId ? BigInt(workerId) : BigInt(0));

  const isAuthenticated = !!identity;

  const averageRating = reviews.length > 0
    ? reviews.reduce((acc, r) => acc + Number(r.rating), 0) / reviews.length
    : 0;

  const handleBookNow = () => {
    if (!isAuthenticated) {
      navigate({ to: '/login' });
      return;
    }
    navigate({ to: '/booking/$workerId', params: { workerId: workerId || '0' } });
  };

  if (workerLoading) {
    return (
      <div className="container max-w-4xl mx-auto px-4 py-8">
        <div className="text-center py-12">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4" />
          <p className="text-muted-foreground">Loading worker profile...</p>
        </div>
      </div>
    );
  }

  if (workerError || !worker) {
    return (
      <div className="container max-w-4xl mx-auto px-4 py-8">
        <div className="text-center py-12 bg-destructive/10 rounded-lg p-6">
          <p className="text-destructive font-medium">Worker not found.</p>
          <Button onClick={() => navigate({ to: '/home' })} className="mt-4">
            Go Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="container max-w-4xl mx-auto px-4 py-8">
      <div className="space-y-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate({ to: '/home' })}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>

        <Card className="shadow-lg">
          <CardHeader className="space-y-6">
            <div className="flex flex-col sm:flex-row items-center gap-6">
              <Avatar className="h-24 w-24">
                <AvatarImage src="" alt={worker.name} />
                <AvatarFallback className="text-2xl bg-primary/10">
                  <img
                    src="/assets/generated/profile-placeholder.dim_512x512.png"
                    alt={worker.name}
                    className="h-full w-full object-cover"
                  />
                </AvatarFallback>
              </Avatar>
              <div className="flex-1 text-center sm:text-left space-y-2">
                <h1 className="text-3xl font-bold text-foreground">{worker.name}</h1>
                <Badge variant="secondary" className="text-base px-3 py-1">
                  {worker.serviceType}
                </Badge>
                <div className="flex items-center gap-4 justify-center sm:justify-start text-muted-foreground">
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

            {reviews.length > 0 && (
              <div className="flex items-center gap-2 justify-center sm:justify-start">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`h-5 w-5 ${
                        star <= averageRating
                          ? 'fill-yellow-400 text-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-lg font-semibold">{averageRating.toFixed(1)}</span>
                <span className="text-muted-foreground">({reviews.length} reviews)</span>
              </div>
            )}
          </CardHeader>

          <CardContent className="space-y-6">
            <WorkerContactActions phone={worker.phone} />

            <Separator />

            <Button onClick={handleBookNow} size="lg" className="w-full h-14 text-lg">
              Book Now
            </Button>

            {reviews.length > 0 && (
              <>
                <Separator />
                <div className="space-y-4">
                  <h3 className="text-xl font-semibold">Reviews</h3>
                  <div className="space-y-4">
                    {reviews.map((review) => (
                      <Card key={review.id.toString()} className="bg-muted/30">
                        <CardContent className="pt-4 space-y-2">
                          <div className="flex items-center gap-1">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <Star
                                key={star}
                                className={`h-4 w-4 ${
                                  star <= Number(review.rating)
                                    ? 'fill-yellow-400 text-yellow-400'
                                    : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                          {review.comment && (
                            <p className="text-muted-foreground">{review.comment}</p>
                          )}
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
