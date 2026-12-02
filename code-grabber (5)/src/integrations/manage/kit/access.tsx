/**
 * Choosing several things and who may do what: a multi-choice picker (a
 * person's add-on roles, a manager's locations) and the roles × permissions
 * grid (a Roles & permissions page). Built on the kit's own parts and the
 * site's theme tokens only.
 */
import { t, tn } from "../i18n";
import { Check, ChevronDown, Lock } from "lucide-react";
import { useId, useMemo, useState } from "react";
import type { ReactNode } from "react";
import { cn } from "../../../lib/utils";
import { Popover } from "./overlays";

/* --------------------------------------------------------------- MultiSelect */

export interface MultiSelectOption {
  value: string;
  label: string;
  /** A short line under the label. */
  hint?: string;
  /** Shown, not choosable (a role the signed-in person may not give). */
  disabled?: boolean;
}

export interface MultiSelectProps {
  options: MultiSelectOption[];
  value: string[];
  onChange: (value: string[]) => void;
  /** What the button says with nothing chosen ("Every location", "None"). */
  placeholder?: ReactNode;
  disabled?: boolean;
  /** The accessible name when no visible label is tied to the control. */
  "aria-label"?: string;
  /** Show a filter box above the choices (default: from 8 choices). */
  searchable?: boolean;
  className?: string;
}

/** Several choices from a list: a button naming what is chosen, opening ticks. */
export function MultiSelect({
  options,
  value,
  onChange,
  placeholder,
  disabled,
  searchable,
  className,
  "aria-label": ariaLabel,
}: MultiSelectProps) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const listId = useId();
  const chosen = useMemo(() => new Set(value), [value]);
  const names = options.filter((o) => chosen.has(o.value)).map((o) => o.label);
  const filter = searchable ?? options.length >= 8;
  const shown = filter && query.trim()
    ? options.filter((o) => o.label.toLowerCase().includes(query.trim().toLowerCase()))
    : options;

  const toggle = (option: MultiSelectOption) => {
    if (option.disabled) return;
    onChange(chosen.has(option.value) ? value.filter((v) => v !== option.value) : [...value, option.value]);
  };

  const label =
    names.length === 0 ? (placeholder ?? t("None")) : names.length <= 2 ? names.join(", ") : tn("{n} chosen", "{n} chosen", names.length);

  return (
    <Popover
      open={open}
      onOpenChange={(o) => {
        setOpen(o);
        if (!o) setQuery("");
      }}
      align="start"
      className="p-2"
      trigger={
        <button
          type="button"
          disabled={disabled}
          aria-label={ariaLabel}
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listId}
          className={cn(
            "flex h-9 w-full items-center justify-between gap-2 rounded-md border border-input bg-transparent px-3 text-left text-sm shadow-xs outline-none",
            "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50",
            className,
          )}
        >
          <span className={cn("min-w-0 truncate", names.length === 0 && "text-muted-foreground")}>{label}</span>
          <ChevronDown className="h-4 w-4 shrink-0 opacity-60" aria-hidden />
        </button>
      }
    >
      {filter ? (
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={t("Filter")}
          aria-label={t("Filter")}
          className="mb-2 h-8 w-full rounded-md border border-input bg-transparent px-2 text-sm outline-none focus-visible:ring-2 focus-visible:ring-ring"
        />
      ) : null}
      <ul id={listId} role="listbox" aria-multiselectable="true" className="max-h-64 space-y-0.5 overflow-y-auto">
        {shown.map((option) => {
          const on = chosen.has(option.value);
          return (
            <li key={option.value}>
              <button
                type="button"
                role="option"
                aria-selected={on}
                disabled={option.disabled}
                onClick={() => toggle(option)}
                className={cn(
                  "flex min-h-9 w-full items-start gap-2 rounded-md px-2 py-1.5 text-left text-sm hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  option.disabled && "cursor-not-allowed opacity-50 hover:bg-transparent",
                )}
              >
                <span
                  className={cn(
                    "mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded border border-border",
                    on && "border-primary bg-primary text-primary-foreground",
                  )}
                  aria-hidden
                >
                  {on ? <Check className="h-3 w-3" /> : null}
                </span>
                <span className="min-w-0">
                  <span className="block">{option.label}</span>
                  {option.hint ? <span className="block text-xs text-muted-foreground">{option.hint}</span> : null}
                </span>
              </button>
            </li>
          );
        })}
        {shown.length === 0 ? <li className="px-2 py-1.5 text-sm text-muted-foreground">{t("Nothing matches")}</li> : null}
      </ul>
    </Popover>
  );
}

/* ------------------------------------------------------------ PermissionGrid */

export interface PermissionGridRole {
  key: string;
  name: string;
  /** Shown ticked or as set, never changed here (the Owner role). */
  locked?: boolean;
}

export interface PermissionGridGroup {
  key: string;
  label: string;
  items: { key: string; label: string }[];
}

export interface PermissionGridProps {
  roles: PermissionGridRole[];
  groups: PermissionGridGroup[];
  /** Role key -> the permission keys it has. */
  value: Record<string, string[]>;
  /** One tick changed. Saving is the page's (one role at a time, or all at once). */
  onToggle: (role: string, permission: string, on: boolean) => void;
  /** A role whose column is being saved: its ticks wait. */
  busyRole?: string | null;
  disabled?: boolean;
}

/** Who may do what: permissions down the side in groups, a column per role, a tick per pair. */
export function PermissionGrid({ roles, groups, value, onToggle, busyRole, disabled }: PermissionGridProps) {
  const held = useMemo(() => {
    const out: Record<string, Set<string>> = {};
    for (const role of roles) out[role.key] = new Set(value[role.key] ?? []);
    return out;
  }, [roles, value]);

  return (
    <div className="overflow-x-auto rounded-md border border-border">
      <table className="w-full min-w-max border-collapse text-sm">
        <thead>
          <tr className="bg-muted/50">
            <th scope="col" className="sticky left-0 z-10 bg-muted/50 px-3 py-2 text-left font-medium">
              {t("Permission")}
            </th>
            {roles.map((role) => (
              <th key={role.key} scope="col" className="px-3 py-2 text-center font-medium">
                <span className="inline-flex items-center gap-1">
                  {role.name}
                  {role.locked ? <Lock className="h-3.5 w-3.5 text-muted-foreground" aria-label={t("Cannot be changed")} /> : null}
                </span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {groups.map((group) => (
            <GroupRows
              key={group.key}
              group={group}
              roles={roles}
              held={held}
              onToggle={onToggle}
              busyRole={busyRole}
              disabled={disabled}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

function GroupRows({
  group,
  roles,
  held,
  onToggle,
  busyRole,
  disabled,
}: {
  group: PermissionGridGroup;
  roles: PermissionGridRole[];
  held: Record<string, Set<string>>;
  onToggle: PermissionGridProps["onToggle"];
  busyRole?: string | null;
  disabled?: boolean;
}) {
  return (
    <>
      <tr className="border-t border-border">
        <th colSpan={roles.length + 1} scope="colgroup" className="bg-background px-3 pb-1 pt-3 text-left text-xs font-semibold uppercase tracking-wide text-muted-foreground">
          {group.label}
        </th>
      </tr>
      {group.items.map((item) => (
        <tr key={item.key} className="border-t border-border/60 hover:bg-muted/30">
          <th scope="row" className="sticky left-0 z-10 bg-background px-3 py-2 text-left font-normal">
            {item.label}
          </th>
          {roles.map((role) => {
            const on = held[role.key]?.has(item.key) ?? false;
            const off = disabled || role.locked || busyRole === role.key;
            return (
              <td key={role.key} className="px-3 py-1 text-center">
                <input
                  type="checkbox"
                  checked={on}
                  disabled={off}
                  onChange={(e) => onToggle(role.key, item.key, e.target.checked)}
                  aria-label={t("{role}: {permission}", { role: role.name, permission: item.label })}
                  className="h-4 w-4 cursor-pointer rounded border-border accent-primary focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-not-allowed"
                />
              </td>
            );
          })}
        </tr>
      ))}
    </>
  );
}

