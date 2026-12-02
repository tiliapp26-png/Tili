/**
 * Auth Guard Component
 * Protects routes by checking for active session
 * Shows LoginPage if no session exists
 */

import { ReactNode, useEffect, useState } from "react";
import { useAuth } from "@/lib/auth/authContext";
import LoginPage from "@/pages/LoginPage";

interface AuthGuardProps {
  children: ReactNode;
  fallback?: ReactNode;
}

export function AuthGuard({ children, fallback }: AuthGuardProps) {
  const { user, isLoading } = useAuth();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Show nothing while hydrating
  if (!mounted || isLoading) {
    return (
      <div className="min-h-screen w-full bg-background flex items-center justify-center">
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center size-12 rounded-full bg-primary/10 animate-pulse">
            <div className="size-8 rounded-full bg-primary/20" />
          </div>
          <p className="text-sm text-muted-foreground">טוען...</p>
        </div>
      </div>
    );
  }

  // Show login page if no user
  if (!user) {
    return fallback || <LoginPage />;
  }

  // Show protected content
  return children;
}
