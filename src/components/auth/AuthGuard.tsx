/** Shows the sign-in page in place of a route that needs an account (e.g. /account). */
import type { ReactNode } from "react";
import { useAuth } from "@/lib/auth/authContext";
import LoginPage from "@/pages/LoginPage";

export function AuthGuard({ children }: { children: ReactNode }) {
  const { user, isLoading } = useAuth();
  if (isLoading) {
    return (
      <div className="flex min-h-[100dvh] items-center justify-center bg-background" role="status">
        <span className="size-10 animate-spin rounded-full border-2 border-primary/20 border-t-primary" aria-hidden="true" />
        <span className="sr-only">טוען…</span>
      </div>
    );
  }
  return user ? <>{children}</> : <LoginPage />;
}
