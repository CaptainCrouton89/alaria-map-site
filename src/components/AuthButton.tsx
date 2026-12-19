'use client';

import { usePathname } from 'next/navigation';
import { LogIn, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/hooks/useAuth';

export function AuthButton() {
  const { user, loaded } = useAuth();
  const pathname = usePathname();
  if (!loaded) return null;

  if (!user) {
    return (
      <Button asChild variant="nav" size="sm">
        <a href={`/api/auth/google?next=${encodeURIComponent(pathname)}`} aria-label="Sign in with Google">
          <LogIn className="w-4 h-4" />
          <span className="hidden sm:inline">Sign in</span>
        </a>
      </Button>
    );
  }

  return (
    <Button
      variant="nav"
      size="sm"
      title={`Signed in as ${user.email} — click to sign out`}
      aria-label="Sign out"
      onClick={async () => {
        await fetch('/api/auth/logout', { method: 'POST' });
        window.location.reload();
      }}
    >
      {user.picture ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={user.picture} alt="" className="w-4 h-4 rounded-full" referrerPolicy="no-referrer" />
      ) : (
        <LogOut className="w-4 h-4" />
      )}
      <span className="hidden sm:inline">Sign out</span>
    </Button>
  );
}
