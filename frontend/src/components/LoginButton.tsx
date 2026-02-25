import { useInternetIdentity } from '../hooks/useInternetIdentity';
import { useQueryClient } from '@tanstack/react-query';
import { LogIn, LogOut, Loader2 } from 'lucide-react';

export default function LoginButton() {
  const { login, clear, loginStatus, identity } = useInternetIdentity();
  const queryClient = useQueryClient();

  const isAuthenticated = !!identity;
  const isLoggingIn = loginStatus === 'logging-in';

  const handleAuth = async () => {
    if (isAuthenticated) {
      await clear();
      queryClient.clear();
    } else {
      try {
        await login();
      } catch (error: unknown) {
        const msg = error instanceof Error ? error.message : '';
        if (msg === 'User is already authenticated') {
          await clear();
          setTimeout(() => login(), 300);
        }
      }
    }
  };

  return (
    <button
      onClick={handleAuth}
      disabled={isLoggingIn}
      className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-semibold transition-all duration-200 disabled:opacity-50"
      style={
        isAuthenticated
          ? {
              background: 'oklch(1 0 0 / 0.08)',
              color: 'oklch(1 0 0 / 0.7)',
              border: '1px solid oklch(1 0 0 / 0.12)',
            }
          : {
              background: 'linear-gradient(135deg, oklch(0.82 0.19 88), oklch(0.75 0.18 70))',
              color: 'oklch(0.14 0.04 265)',
              border: 'none',
              boxShadow: '0 2px 12px oklch(0.82 0.19 88 / 0.35)',
            }
      }
    >
      {isLoggingIn ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin" />
          <span className="hidden sm:inline">Signing in…</span>
        </>
      ) : isAuthenticated ? (
        <>
          <LogOut className="w-4 h-4" />
          <span className="hidden sm:inline">Admin Logout</span>
        </>
      ) : (
        <>
          <LogIn className="w-4 h-4" />
          <span className="hidden sm:inline">Admin Login</span>
        </>
      )}
    </button>
  );
}
