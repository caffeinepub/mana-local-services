import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useGetMyWorkerProfile } from '../hooks/queries/useWorkers';
import WorkerProfileForm from '../components/workers/WorkerProfileForm';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import { ArrowLeft } from 'lucide-react';

export default function MyWorkerProfilePage() {
  const navigate = useNavigate();
  const { identity } = useInternetIdentity();
  const { data: myProfile, isLoading } = useGetMyWorkerProfile();

  const isAuthenticated = !!identity;

  if (!isAuthenticated) {
    navigate({ to: '/login' });
    return null;
  }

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
            <CardTitle className="text-2xl">
              {myProfile ? 'Edit Worker Profile' : 'Create Worker Profile'}
            </CardTitle>
            <CardDescription className="text-base">
              {myProfile
                ? 'Update your professional information'
                : 'Set up your profile to start receiving service requests'}
            </CardDescription>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="text-center py-12">
                <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto mb-4" />
                <p className="text-muted-foreground">Loading...</p>
              </div>
            ) : (
              <WorkerProfileForm existingProfile={myProfile || undefined} />
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
