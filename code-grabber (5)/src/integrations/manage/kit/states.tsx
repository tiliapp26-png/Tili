/**
 * Whole-page states of the admin kit: no access, a switched-off part, and a
 * dashboard part that could not start. None builds a sign-in form: the dashboard
 * frame signs people in.
 */
import { t } from "../i18n";
import { ToggleLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useManage } from "../context";
import { AccessRefused } from "../ManageApp";
import { Button, ErrorState } from "./controls";

/** The dashboard's one "no access" page, naming who can grant access. */
export function Forbidden({ screen }: { screen?: string }) {
  const m = useManage();
  return <AccessRefused title={screen ?? m.screen.title} owner={m.owner} requester={m.user.name} />;
}

/** A part of the business that is switched off, said in plain words. */
export function FeatureOff({ screen, hint }: { screen: string; hint?: string }) {
  return (
    <div className="flex min-h-[50vh] items-center justify-center p-6">
      <div className="w-full max-w-sm rounded-[var(--radius)] border border-dashed border-border bg-card p-6 text-center text-card-foreground">
        <ToggleLeft className="mx-auto h-8 w-8 text-muted-foreground" aria-hidden />
        <h1 className="mt-3 text-lg font-semibold">{t("{screen} is switched off", { screen })}</h1>
        <p className="mt-1 text-sm text-muted-foreground">{hint ?? t("This part is switched off for the business.")}</p>
      </div>
    </div>
  );
}

/** A part of the dashboard that could not start, with Try again and Reload. */
export function BootError({ message, onRetry }: { message: string; onRetry: () => void }) {
  const navigate = useNavigate();
  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-6 text-foreground">
      <div className="w-full max-w-sm">
        <ErrorState title={t("The admin could not load")} message={message} onRetry={onRetry} />
        <Button variant="link" className="mt-2" onClick={() => navigate(0)}>
          {t("Reload the page")}
        </Button>
      </div>
    </div>
  );
}

