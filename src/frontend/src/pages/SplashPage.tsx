import { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';

export default function SplashPage() {
  const navigate = useNavigate();
  const { identity, isInitializing } = useInternetIdentity();

  useEffect(() => {
    if (!isInitializing) {
      const timer = setTimeout(() => {
        if (identity) {
          navigate({ to: '/home' });
        } else {
          navigate({ to: '/login' });
        }
      }, 1500);
      return () => clearTimeout(timer);
    }
  }, [identity, isInitializing, navigate]);

  return (
    <div className="flex h-screen items-center justify-center bg-gradient-to-br from-primary/5 via-background to-accent/5">
      <div className="text-center space-y-6 animate-in fade-in duration-700">
        <img
          src="/assets/generated/mana-app-icon.dim_512x512.png"
          alt="Mana Local Services"
          className="h-32 w-32 mx-auto drop-shadow-lg"
        />
        <h1 className="text-4xl font-bold text-foreground tracking-tight">
          Mana Local Services
        </h1>
        <p className="text-lg text-muted-foreground">
          Connecting you with trusted local professionals
        </p>
      </div>
    </div>
  );
}
