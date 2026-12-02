/**
 * One way to run a write to a WVC plugin: await the interaction route, toast the
 * outcome, hand refusals to the caller. WVC plugin writes answer HTTP 200 with
 * `success: true` or `success: false` (a refusal with `code` and `message`);
 * a resolved promise is not success. A rejected promise is a transport failure
 * (`pluginRequest` rejects with `{ code, message, status, data }`).
 */
import { t } from "../i18n";
import { toast } from "sonner";

/** A refused write: the plugin answered `success: false`. */
export interface Refusal {
  success: false;
  code: string;
  message: string;
  data?: Record<string, any>;
}

/** What a WVC plugin write answers. */
export type Written<T> = ({ success: true } & T) | Refusal;

/** A failed request (401, 403, 404, 429, network), as `pluginRequest` rejects. */
export interface RequestError {
  code: string;
  message: string;
  status: number;
  data?: Record<string, unknown>;
}

/** Reads any rejection as a `RequestError`. */
export function asRequestError(e: unknown): RequestError {
  if (e && typeof e === "object" && "code" in e) {
    const r = e as Partial<RequestError>;
    return {
      code: String(r.code ?? "error"),
      message: String(r.message ?? t("Something went wrong.")),
      status: Number(r.status ?? 0),
      data: r.data,
    };
  }
  return { code: "error", message: t("Something went wrong."), status: 0 };
}

export interface WriteOptions<T> {
  /** Past-tense toast on success ("Booking moved."). */
  ok?: string;
  onOk?: (res: { success: true } & T) => void;
  /** Return true when the refusal was handled (e.g. a confirm dialog opened). */
  onRefused?: (res: Refusal) => boolean | void;
  /** Called on a transport rejection (401/403/404/429/network). */
  onError?: (err: RequestError) => void;
}

/** Runs a plugin write: toasts success, hands a refusal to `onRefused` (else toasts it), toasts a failure. */
export async function write<T>(promise: Promise<Written<T>>, opts: WriteOptions<T> = {}): Promise<Written<T> | null> {
  let res: Written<T>;
  try {
    res = await promise;
  } catch (e) {
    const err = asRequestError(e);
    opts.onError?.(err);
    toast.error(err.message || t("The request failed."));
    return null;
  }
  if (res && (res as any).success === true) {
    if (opts.ok) toast.success(opts.ok);
    opts.onOk?.(res as { success: true } & T);
    return res;
  }
  const refusal = res as Refusal;
  const handled = opts.onRefused?.(refusal);
  if (!handled) toast.error(refusal?.message || t("That was refused."));
  return res;
}

/** Whether a write was refused. */
export function isRefusal<T>(res: Written<T> | null): res is Refusal {
  return !!res && (res as any).success === false;
}

/** Whether a write succeeded. */
export function isOk<T>(res: Written<T> | null): res is { success: true } & T {
  return !!res && (res as any).success === true;
}

