import { useState } from 'react';
import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetBooking } from '../hooks/queries/useBooking';
import { useGetWorkerProfile } from '../hooks/queries/useWorkers';
import { useCreateReview } from '../hooks/mutations/useReview';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import StarRatingInput from '../components/reviews/StarRatingInput';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Textarea } from '../components/ui/textarea';
import { Label } from '../components/ui/label';
import { ArrowLeft } from 'lucide-react';
import { Variant_cancelled_pending_completed_confirmed } from '../backend';

export default function RatingReviewPage() {
  const { bookingId } = useParams({ strict: false });
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();

  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');

  const { data: booking, isLoading: bookingLoading } = useGetBooking(bookingId ? BigInt(bookingId) : BigInt(0));
  const { data: worker } = useGetWorkerProfile(booking?.workerId || BigInt(0));
  const createReview = useCreateReview();

  const isAuthenticated = !!identity;

  if (!isAuthenticated) {
    navigate({ to: '/login' });
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!booking || rating === 0) return;

    createReview.mutate(
      {
        workerId: booking.workerId,
        rating: BigInt(rating),
        comment,
      },
      {
        onSuccess: () => {
          navigate({ to: '/home' });
        },
      }
    );
  };

  if (bookingLoading) {
    return (
      <div className="container max-w-2xl mx-auto px-4 py-8">
        <div className="text-center py-12">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="container max-w-2xl mx-auto px-4 py-8">
        <div className="text-center py-12 bg-destructive/10 rounded-lg p-6">
          <p className="text-destructive font-medium">Booking not found.</p>
        </div>
      </div>
    );
  }

  const isCompleted = booking.status === Variant_cancelled_pending_completed_confirmed.completed;

  return (
    <div className="container max-w-2xl mx-auto px-4 py-8">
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
          <CardHeader>
            <CardTitle className="text-2xl">Rate & Review</CardTitle>
            <CardDescription className="text-base">
              {isCompleted
                ? `Share your experience with ${worker?.name || 'this worker'}`
                : 'This booking must be completed before you can leave a review'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {!isCompleted ? (
              <div className="text-center py-8 bg-muted/30 rounded-lg">
                <p className="text-muted-foreground">
                  Booking status: <span className="font-semibold capitalize">{booking.status}</span>
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="space-y-3">
                  <Label className="text-base">Your Rating</Label>
                  <StarRatingInput value={rating} onChange={setRating} />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="comment" className="text-base">
                    Your Review (Optional)
                  </Label>
                  <Textarea
                    id="comment"
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Share your experience..."
                    className="min-h-32 text-base"
                  />
                </div>

                <Button
                  type="submit"
                  size="lg"
                  className="w-full h-14 text-lg"
                  disabled={rating === 0 || createReview.isPending}
                >
                  {createReview.isPending ? 'Submitting...' : 'Submit Review'}
                </Button>

                {createReview.isError && (
                  <p className="text-sm text-destructive text-center bg-destructive/10 p-3 rounded-md">
                    Failed to submit review. Please try again.
                  </p>
                )}

                {createReview.isSuccess && (
                  <p className="text-sm text-green-600 text-center bg-green-50 p-3 rounded-md">
                    Review submitted successfully!
                  </p>
                )}
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
