import { Dialog, DialogContent, DialogDescription, DialogTitle } from "@/components/ui/dialog";
import { useAuth } from "@/lib/auth/authContext";
import { LoginPanel } from "./LoginPanel";

/** Global sign-in dialog: opened with useAuth().openLogin(reason) from anywhere on the site. */
export function LoginDialog() {
  const { loginOpen, loginReason, closeLogin } = useAuth();
  return (
    <Dialog open={loginOpen} onOpenChange={(o) => !o && closeLogin()}>
      <DialogContent dir="rtl" className="[&>button]:left-4 [&>button]:right-auto max-h-[92dvh] max-w-[calc(100vw-1.5rem)] overflow-y-auto rounded-[28px] border-border bg-card p-7 sm:max-w-[420px] sm:p-9">
        <DialogTitle className="sr-only">התחברות ל-Tili</DialogTitle>
        <DialogDescription className="sr-only">התחברות עם Google או עם קישור במייל</DialogDescription>
        <LoginPanel reason={loginReason} compact />
      </DialogContent>
    </Dialog>
  );
}
