import { RouterProvider, createRouter, createRoute, createRootRoute } from '@tanstack/react-router';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetCallerUserProfile } from './hooks/queries/useUserProfile';
import SplashPage from './pages/SplashPage';
import LoginPage from './pages/LoginPage';
import HomePage from './pages/HomePage';
import WorkersListPage from './pages/WorkersListPage';
import WorkerProfilePage from './pages/WorkerProfilePage';
import BookingConfirmationPage from './pages/BookingConfirmationPage';
import RatingReviewPage from './pages/RatingReviewPage';
import MyWorkerProfilePage from './pages/MyWorkerProfilePage';
import AppLayout from './components/layout/AppLayout';
import ProfileSetupDialog from './components/auth/ProfileSetupDialog';

const rootRoute = createRootRoute({
  component: AppLayout,
});

const splashRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: SplashPage,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/login',
  component: LoginPage,
});

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/home',
  component: HomePage,
});

const workersListRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/workers/$serviceType',
  component: WorkersListPage,
});

const workerProfileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/worker/$workerId',
  component: WorkerProfilePage,
});

const bookingConfirmationRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/booking/$workerId',
  component: BookingConfirmationPage,
});

const ratingReviewRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/review/$bookingId',
  component: RatingReviewPage,
});

const myWorkerProfileRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/my-profile',
  component: MyWorkerProfilePage,
});

const routeTree = rootRoute.addChildren([
  splashRoute,
  loginRoute,
  homeRoute,
  workersListRoute,
  workerProfileRoute,
  bookingConfirmationRoute,
  ratingReviewRoute,
  myWorkerProfileRoute,
]);

const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  const { identity, isInitializing } = useInternetIdentity();
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();

  const isAuthenticated = !!identity;
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  if (isInitializing) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="text-center">
          <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
          <p className="text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  return (
    <>
      <RouterProvider router={router} />
      {showProfileSetup && <ProfileSetupDialog />}
    </>
  );
}
