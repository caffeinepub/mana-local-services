import { useEffect } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { LogIn } from 'lucide-react';

export default function LoginPage() {
  const { login, identity, isLoggingIn, isLoginError, loginError } = useInternetIdentity();
  const navigate = useNavigate();

  useEffect(() => {
    if (identity) {
      navigate({ to: '/home' });
    }
  }, [identity, navigate]);

  const handleLogin = async () => {
    try {
      await login();
    } catch (error: any) {
      console.error('Login error:', error);
    }
  };

  return (
    <div className="container max-w-md mx-auto px-4 py-16">
      <Card className="shadow-lg">
        <CardHeader className="space-y-3 text-center">
          <div className="mx-auto mb-2">
            <img
              src="/assets/generated/mana-app-icon.dim_512x512.png"
              alt="Mana Local Services"
              className="h-20 w-20 mx-auto"
            />
          </div>
          <CardTitle className="text-3xl">Welcome Back</CardTitle>
          <CardDescription className="text-base">
            Sign in to find local service professionals
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <Button
            onClick={handleLogin}
            disabled={isLoggingIn}
            className="w-full h-14 text-lg gap-3"
            size="lg"
          >
            <LogIn className="h-5 w-5" />
            {isLoggingIn ? 'Signing in...' : 'Sign in with Internet Identity'}
          </Button>
          {isLoginError && (
            <p className="text-sm text-destructive text-center bg-destructive/10 p-3 rounded-md">
              {loginError?.message || 'Failed to sign in. Please try again.'}
            </p>
          )}
          <p className="text-xs text-muted-foreground text-center pt-2">
            By signing in, you agree to our terms of service
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
