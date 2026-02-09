import { useState } from 'react';
import { useParams, useNavigate } from '@tanstack/react-router';
import { useGetWorkerProfile } from '../hooks/queries/useWorkers';
import { useCreateBooking } from '../hooks/mutations/useBooking';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { ArrowLeft } from 'lucide-react';

export default function BookingConfirmationPage() {
  const { workerId } = useParams({ strict: false });
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();

  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [duration, setDuration] = useState('2');

  const { data: worker, isLoading: workerLoading } = useGetWorkerProfile(workerId ? BigInt(workerId) : BigInt(0));
  const createBooking = useCreateBooking();

  const isAuthenticated = !!identity;

  if (!isAuthenticated) {
    navigate({ to: '/login' });
    return null;
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!workerId || !date || !time || !duration) return;

    createBooking.mutate(
      {
        workerId: BigInt(workerId),
        date,
        time,
        duration: BigInt(duration),
      },
      {
        onSuccess: (data) => {
          navigate({ to: '/home' });
        },
      }
    );
  };

  if (workerLoading) {
    return (
      <div className="container max-w-2xl mx-auto px-4 py-8">
        <div className="text-center py-12">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!worker) {
    return (
      <div className="container max-w-2xl mx-auto px-4 py-8">
        <div className="text-center py-12 bg-destructive/10 rounded-lg p-6">
          <p className="text-destructive font-medium">Worker not found.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container max-w-2xl mx-auto px-4 py-8">
      <div className="space-y-6">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => navigate({ to: '/worker/$workerId', params: { workerId: workerId || '0' } })}
          className="gap-2"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Button>

        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl">Book Service</CardTitle>
            <CardDescription className="text-base">
              Schedule a service with {worker.name}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="bg-muted/30 p-4 rounded-lg space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Service:</span>
                  <span className="font-semibold">{worker.serviceType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Area:</span>
                  <span className="font-semibold">{worker.area}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Rate:</span>
                  <span className="font-semibold">₹{Number(worker.hourlyRate)}/hr</span>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="date" className="text-base">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  className="h-12 text-base"
                  required
                  min={new Date().toISOString().split('T')[0]}
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="time" className="text-base">Time</Label>
                <Input
                  id="time"
                  type="time"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="h-12 text-base"
                  required
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="duration" className="text-base">Duration (hours)</Label>
                <Input
                  id="duration"
                  type="number"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  className="h-12 text-base"
                  min="1"
                  max="12"
                  required
                />
              </div>

              <div className="bg-primary/10 p-4 rounded-lg">
                <div className="flex justify-between items-center">
                  <span className="text-lg font-semibold">Estimated Cost:</span>
                  <span className="text-2xl font-bold text-primary">
                    ₹{Number(worker.hourlyRate) * Number(duration)}
                  </span>
                </div>
              </div>

              <Button
                type="submit"
                size="lg"
                className="w-full h-14 text-lg"
                disabled={createBooking.isPending}
              >
                {createBooking.isPending ? 'Confirming...' : 'Confirm Booking'}
              </Button>

              {createBooking.isError && (
                <p className="text-sm text-destructive text-center bg-destructive/10 p-3 rounded-md">
                  Failed to create booking. Please try again.
                </p>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
