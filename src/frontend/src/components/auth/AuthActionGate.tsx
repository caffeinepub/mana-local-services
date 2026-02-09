import { useInternetIdentity } from '../../hooks/useInternetIdentity';
import { useNavigate } from '@tanstack/react-router';
import { ReactNode } from 'react';

interface AuthActionGateProps {
  children: ReactNode;
  fallback?: ReactNode;
  onUnauthenticated?: () => void;
}

export default function AuthActionGate({ 
  children, 
  fallback,
  onUnauthenticated 
}: AuthActionGateProps) {
  const { identity } = useInternetIdentity();
  const navigate = useNavigate();

  const isAuthenticated = !!identity;

  if (!isAuthenticated) {
    if (onUnauthenticated) {
      onUnauthenticated();
    } else {
      navigate({ to: '/login' });
    }
    return fallback ? <>{fallback}</> : null;
  }

  return <>{children}</>;
}
