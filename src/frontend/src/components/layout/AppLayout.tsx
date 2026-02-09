import { Outlet } from '@tanstack/react-router';
import UserStatusBadge from '../auth/UserStatusBadge';

export default function AppLayout() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center gap-2">
            <img 
              src="/assets/generated/mana-app-icon.dim_512x512.png" 
              alt="Mana Local Services" 
              className="h-10 w-10"
            />
            <h1 className="text-xl font-bold text-foreground">Mana Local Services</h1>
          </div>
          <UserStatusBadge />
        </div>
      </header>
      <main className="flex-1">
        <Outlet />
      </main>
      <footer className="border-t bg-muted/30 py-6 mt-auto">
        <div className="container px-4 text-center text-sm text-muted-foreground">
          © 2026. Built with ❤️ using{' '}
          <a 
            href="https://caffeine.ai" 
            target="_blank" 
            rel="noopener noreferrer"
            className="font-medium text-foreground hover:underline"
          >
            caffeine.ai
          </a>
        </div>
      </footer>
    </div>
  );
}
