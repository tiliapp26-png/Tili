/**
 * Data components of the admin kit: a declarative table that becomes cards on a
 * phone, pagination, the one-toolbar filter popover, view tabs, stat cards and an
 * inline SVG sparkline. Columns and filters are plain arrays, so an edit can
 * reorder or hide them without touching logic. Built on the kit's copies of the
 * site's shadcn table and tabs.
 */
import { t } from "../i18n";
import { ArrowDown, ArrowUp, ChevronLeft, ChevronRight, Filter, Search, X } from "lucide-react";
import { useEffect, useId, useState } from "react";
import type { ReactNode } from "react";
import { cn } from "../../../lib/utils";
import { Button, Input, Pill, Spinner } from "./controls";
import { Popover } from "./overlays";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Tabs as TabsRoot, TabsList, TabsTrigger } from "./ui/tabs";
import { Hint } from "./ui/tooltip";

/* ------------------------------------------------------------ DataTable */

export interface Column<T> {
  key: string;
  header: ReactNode;
  cell: (row: T) => ReactNode;
  /** Sort key sent to the API (`orderby`); absent = not sortable. */
  sort?: string;
  className?: string;
  /** Hide this column in the card layout (phone). */
  hideOnCard?: boolean;
  /** The card's title cell (one column should set it). */
  primary?: boolean;
  /**
   * When the table has room for the column, by the admin's own width (UX rule LT1):
   * 1 always, 2 from Tablet (600 px), 3 from Laptop (960 px). Absent = 1.
   */
  priority?: 1 | 2 | 3;
}

export interface Sort {
  orderby: string;
  order: "asc" | "desc";
}

export interface DataTableProps<T> {
  rows: T[];
  columns: Column<T>[];
  rowKey: (row: T) => string | number;
  /** The row's main action (opening its record); absent = rows are not clickable. */
  onRowClick?: (row: T) => void;
  sort?: Sort;
  onSort?: (s: Sort) => void;
  loading?: boolean;
  selectable?: boolean;
  selected?: Set<string | number>;
  onSelect?: (next: Set<string | number>) => void;
  rowActions?: (row: T) => ReactNode;
  /** Read by screen readers: what the table lists. */
  caption: string;
  /**
   * "table": stays a table at every width, scrolling sideways in its own box with
   * the first column fixed: for numbers people compare (reports, UX rule LT3).
   * Absent: a table from Tablet up, cards on a phone.
   */
  layout?: "table";
}

/** A list of records: a sortable, selectable table on wide screens, cards on a phone. */
export function DataTable<T>({
  rows,
  columns,
  rowKey,
  onRowClick,
  sort,
  onSort,
  loading,
  selectable,
  selected,
  onSelect,
  rowActions,
  caption,
  layout,
}: DataTableProps<T>) {
  const uid = useId();
  const allSelected = selectable && rows.length > 0 && rows.every((r) => selected?.has(rowKey(r)));
  const toggleAll = () => {
    if (!onSelect) return;
    const next = new Set(selected ?? []);
    if (allSelected) rows.forEach((r) => next.delete(rowKey(r)));
    else rows.forEach((r) => next.add(rowKey(r)));
    onSelect(next);
  };
  const toggleOne = (row: T) => {
    if (!onSelect) return;
    const next = new Set(selected ?? []);
    const k = rowKey(row);
    if (next.has(k)) next.delete(k);
    else next.add(k);
    onSelect(next);
  };
  const clickSort = (c: Column<T>) => {
    if (!c.sort || !onSort) return;
    const active = sort?.orderby === c.sort;
    onSort({ orderby: c.sort, order: active && sort?.order === "asc" ? "desc" : "asc" });
  };
  if (loading && rows.length === 0) return <Spinner />;
  const primary = columns.find((c) => c.primary) ?? columns[0];
  const tableOnly = layout === "table";
  // Priority 3 shows from Laptop; 1 and 2 always show in the table, which starts at Tablet.
  const fit = (c: Column<T>) => (c.priority === 3 && !tableOnly ? "hidden @min-[960px]:table-cell" : undefined);
  // A report keeps its first column in view while it scrolls sideways.
  const pinned = (i: number) => (tableOnly && !selectable && i === 0 ? "sticky left-0 z-[1] bg-card" : undefined);
  const open = onRowClick;
  const check = (label: string, checked: boolean, onChange: () => void) => (
    <label className="relative z-[2] inline-flex size-6 shrink-0 items-center justify-center">
      <input type="checkbox" aria-label={label} checked={checked} onChange={onChange} className="accent-primary" />
    </label>
  );

  return (
    <div className={cn("relative", loading && "opacity-60")} aria-busy={loading || undefined}>
      {/* Table: from Tablet (600 px of the admin's own width), or always for a report */}
      <div className={cn("rounded-[var(--radius)] border border-border bg-card", tableOnly ? "block" : "hidden @min-[600px]:block")}>
        <Table containerClassName="max-h-[calc(100dvh-7rem)] overflow-auto">
          <caption className="sr-only">{caption}</caption>
          <TableHeader>
            <TableRow>
              {selectable ? (
                <TableHead className="sticky top-0 z-[3] w-8 bg-muted px-3">{check(t("Select all rows"), !!allSelected, toggleAll)}</TableHead>
              ) : null}
              {columns.map((c, i) => (
                <TableHead
                  key={c.key}
                  className={cn(
                    "sticky top-0 z-[2] bg-muted px-3 text-xs uppercase tracking-wide text-muted-foreground",
                    pinned(i) && "left-0 z-[3]",
                    fit(c),
                    c.className,
                  )}
                >
                  {c.sort && onSort ? (
                    <button
                      type="button"
                      onClick={() => clickSort(c)}
                      className="inline-flex min-h-6 items-center gap-1 uppercase hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                      aria-sort={sort?.orderby === c.sort ? (sort.order === "asc" ? "ascending" : "descending") : "none"}
                    >
                      {c.header}
                      {sort?.orderby === c.sort ? (
                        sort.order === "asc" ? (
                          <ArrowUp className="h-3 w-3" aria-hidden />
                        ) : (
                          <ArrowDown className="h-3 w-3" aria-hidden />
                        )
                      ) : null}
                    </button>
                  ) : (
                    c.header
                  )}
                </TableHead>
              ))}
              {rowActions ? (
                <TableHead className="sticky top-0 z-[2] bg-muted px-3">
                  <span className="sr-only">{t("Actions")}</span>
                </TableHead>
              ) : null}
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((row) => {
              const k = rowKey(row);
              return (
                <TableRow
                  key={k}
                  data-state={selected?.has(k) ? "selected" : undefined}
                  className={cn(
                    "group",
                    open && "cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                  )}
                  onClick={open ? () => open(row) : undefined}
                  // A row opens from the keyboard too: Tab to it, then Enter or Space (UX rule A1).
                  tabIndex={open ? 0 : undefined}
                  onKeyDown={
                    open
                      ? (e) => {
                          if (e.target !== e.currentTarget || (e.key !== "Enter" && e.key !== " ")) return;
                          e.preventDefault();
                          open(row);
                        }
                      : undefined
                  }
                >
                  {selectable ? (
                    <TableCell className="px-3" onClick={(e) => e.stopPropagation()}>
                      {check(t("Select row"), !!selected?.has(k), () => toggleOne(row))}
                    </TableCell>
                  ) : null}
                  {columns.map((c, i) => (
                    <TableCell key={c.key} className={cn("px-3 whitespace-normal", pinned(i), fit(c), c.className)}>
                      {c.cell(row)}
                    </TableCell>
                  ))}
                  {rowActions ? (
                    <TableCell className="px-3 text-right" onClick={(e) => e.stopPropagation()}>
                      {/* Shown on hover with a mouse; always shown on a touch screen (UX rule LT5). */}
                      <div className="flex items-center justify-end gap-1 opacity-100 pointer-fine:opacity-0 pointer-fine:group-hover:opacity-100 pointer-fine:group-focus-within:opacity-100">
                        {rowActions(row)}
                      </div>
                    </TableCell>
                  ) : null}
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
      </div>

      {/* Cards: on a phone (under 600 px of the admin's own width) */}
      {tableOnly ? null : (
        <ul className="space-y-2 @min-[600px]:hidden" aria-label={caption}>
          {rows.map((row) => {
            const k = rowKey(row);
            const titleId = `${uid}-${k}`;
            return (
              <li
                key={k}
                className={cn("relative rounded-[var(--radius)] border border-border bg-card p-3 text-card-foreground", selected?.has(k) && "ring-2 ring-ring")}
              >
                {/* The whole card opens the row; the cells' own links and buttons stay above it, not inside it. */}
                {open ? (
                  <button
                    type="button"
                    aria-labelledby={titleId}
                    onClick={() => open(row)}
                    className="absolute inset-0 z-[1] rounded-[var(--radius)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  />
                ) : null}
                <div className="flex items-start gap-3">
                  {selectable ? check(t("Select row"), !!selected?.has(k), () => toggleOne(row)) : null}
                  <div className="pointer-events-none min-w-0 flex-1 [&_a]:pointer-events-auto [&_a]:relative [&_a]:z-[2] [&_button]:pointer-events-auto [&_button]:relative [&_button]:z-[2]">
                    <div id={titleId} className="font-medium">
                      {primary.cell(row)}
                    </div>
                    <dl className="mt-1 grid grid-cols-2 gap-x-3 gap-y-1 text-xs">
                      {columns
                        .filter((c) => c !== primary && !c.hideOnCard)
                        .map((c) => (
                          <div key={c.key} className="min-w-0">
                            <dt className="text-muted-foreground">{c.header}</dt>
                            <dd className="truncate">{c.cell(row)}</dd>
                          </div>
                        ))}
                    </dl>
                  </div>
                </div>
                {rowActions ? <div className="relative z-[2] mt-2 flex flex-wrap justify-end gap-1">{rowActions(row)}</div> : null}
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}

/* ----------------------------------------------------------- Pagination */

export interface PaginationProps {
  page: number;
  perPage: number;
  total: number;
  onPage: (p: number) => void;
  /** What is counted, plural ("bookings"). */
  noun: string;
}

/** "1–20 of 134 bookings" with previous and next page buttons. */
export function Pagination({ page, perPage, total, onPage, noun }: PaginationProps) {
  const pages = Math.max(1, Math.ceil(total / Math.max(1, perPage)));
  const from = total === 0 ? 0 : (page - 1) * perPage + 1;
  const to = Math.min(total, page * perPage);
  return (
    <nav className="mt-3 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground" aria-label={t("Pagination")}>
      <span>{total === 0 ? t("No {noun}", { noun }) : t("{from}–{to} of {total} {noun}", { from, to, total, noun })}</span>
      {pages > 1 ? (
        <div className="flex items-center gap-1">
          <Hint label={t("Previous page")}>
            <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => onPage(page - 1)} aria-label={t("Previous page")}>
              <ChevronLeft className="h-4 w-4" aria-hidden />
            </Button>
          </Hint>
          <span className="px-2">
            {t("Page {page} of {pages}", { page, pages })}
          </span>
          <Hint label={t("Next page")}>
            <Button variant="outline" size="sm" disabled={page >= pages} onClick={() => onPage(page + 1)} aria-label={t("Next page")}>
              <ChevronRight className="h-4 w-4" aria-hidden />
            </Button>
          </Hint>
        </div>
      ) : null}
    </nav>
  );
}

/* -------------------------------------------------------------- Toolbar */

export interface ToolbarProps {
  search?: string;
  onSearch?: (s: string) => void;
  searchPlaceholder?: string;
  /** The filter popover's content: controls that write to the address. */
  filters?: ReactNode;
  /** Human labels for the active filters, shown on the button and as chips. */
  activeFilters?: { key: string; label: string; onClear: () => void }[];
  onClearFilters?: () => void;
  children?: ReactNode;
  right?: ReactNode;
}

/** One row above a list: search, ONE Filter popover with removable chips, and trailing actions. */
export function Toolbar({ search, onSearch, searchPlaceholder, filters, activeFilters, onClearFilters, children, right }: ToolbarProps) {
  const active = activeFilters?.length ?? 0;
  return (
    <div className="mb-3 flex flex-col gap-2">
      <div className="flex flex-wrap items-center gap-2">
        {onSearch ? <SearchInput value={search ?? ""} onChange={onSearch} placeholder={searchPlaceholder ?? t("Search")} /> : null}
        {children}
        {filters ? (
          <Popover
            trigger={
              <Button variant="outline" aria-label={active ? t("Filters, {count} active", { count: active }) : t("Filters")}>
                <Filter className="h-4 w-4" aria-hidden />
                <span>{t("Filter")}</span>
                {active ? <Pill tone="primary">{active}</Pill> : null}
              </Button>
            }
          >
            <div className="space-y-3">
              {filters}
              {active && onClearFilters ? (
                <Button variant="link" size="sm" onClick={onClearFilters}>
                  {t("Clear filters")}
                </Button>
              ) : null}
            </div>
          </Popover>
        ) : null}
        {right ? <div className="ml-auto flex flex-wrap items-center gap-2">{right}</div> : null}
      </div>
      {active ? (
        <div className="flex flex-wrap items-center gap-1">
          {activeFilters!.map((f) => (
            <button
              key={f.key}
              type="button"
              onClick={f.onClear}
              className="inline-flex min-h-6 items-center gap-1 rounded-full bg-muted px-2 py-0.5 text-xs text-muted-foreground hover:text-foreground"
              aria-label={t("Remove filter {filter}", { filter: f.label })}
            >
              {f.label}
              <X className="h-3 w-3" aria-hidden />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}

export interface SearchInputProps {
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  className?: string;
}

/** A search box that reports after the person stops typing (350 ms). */
export function SearchInput({ value, onChange, placeholder, className }: SearchInputProps) {
  const [local, setLocal] = useState(value);
  useEffect(() => setLocal(value), [value]);
  useEffect(() => {
    if (local === value) return;
    const timer = setTimeout(() => onChange(local), 350);
    return () => clearTimeout(timer);
  }, [local, value, onChange]);
  const id = useId();
  return (
    <div className={cn("relative w-full @min-[600px]:w-64", className)}>
      <label htmlFor={id} className="sr-only">
        {placeholder ?? t("Search")}
      </label>
      <Search className="pointer-events-none absolute left-2.5 top-2.5 h-4 w-4 text-muted-foreground" aria-hidden />
      <Input id={id} type="search" value={local} onChange={(e) => setLocal(e.target.value)} placeholder={placeholder} className="pl-8" />
    </div>
  );
}

/* ----------------------------------------------------------------- Tabs */

export interface TabDef {
  value: string;
  label: ReactNode;
  count?: number;
}

export interface TabsProps {
  tabs: TabDef[];
  value: string;
  onChange: (v: string) => void;
  children?: ReactNode;
  className?: string;
  /** Wrap onto more lines instead of scrolling sideways; only when the plugin's interface document asks for it (UX rule LT9). */
  wrap?: boolean;
}

/** Views of one list as tabs, each with an optional count; one line that scrolls sideways when they don't fit. */
export function Tabs({ tabs, value, onChange, children, className, wrap }: TabsProps) {
  return (
    <TabsRoot value={value} onValueChange={onChange} className={cn("gap-0", className)}>
      <TabsList aria-label={t("Views")} className={cn("mb-3 max-w-full justify-start overflow-x-auto", wrap && "h-auto flex-wrap")}>
        {tabs.map((tab) => (
          <TabsTrigger key={tab.value} value={tab.value} className="flex-none">
            {tab.label}
            {tab.count !== undefined ? <span className="rounded-full bg-muted px-1.5 text-xs text-muted-foreground">{tab.count}</span> : null}
          </TabsTrigger>
        ))}
      </TabsList>
      {children}
    </TabsRoot>
  );
}

/* ------------------------------------------------------------ StatCard */

export interface StatCardProps {
  label: string;
  value: ReactNode;
  /** Always present: what the number means ("of 12 bookable"). */
  caption: ReactNode;
  /** Opens the list behind the number; absent = not clickable. */
  onClick?: () => void;
  tone?: "warning";
}

/** One number with its label and a caption giving it context. */
export function StatCard({ label, value, caption, onClick, tone }: StatCardProps) {
  const inner = (
    <>
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className={cn("mt-1 text-2xl font-semibold tabular-nums", tone === "warning" && "text-destructive")}>{value}</p>
      <p className="mt-1 text-xs text-muted-foreground">{caption}</p>
    </>
  );
  const cls = "rounded-[var(--radius)] border border-border bg-card p-4 text-left text-card-foreground";
  return onClick ? (
    <button type="button" onClick={onClick} className={cn(cls, "w-full hover:bg-accent/40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring")}>
      {inner}
    </button>
  ) : (
    <div className={cls}>{inner}</div>
  );
}

/** A number that cannot be measured says why, never a zero. */
export function UnmeasuredStat({ label, reason, action }: { label: string; reason: string; action?: { label: string; onClick: () => void } }) {
  return (
    <div className="rounded-[var(--radius)] border border-dashed border-border bg-card p-4 text-card-foreground">
      <p className="text-xs font-medium uppercase tracking-wide text-muted-foreground">{label}</p>
      <p className="mt-1 text-sm text-muted-foreground">{reason}</p>
      {action ? (
        <Button variant="link" size="sm" className="mt-1" onClick={action.onClick}>
          {action.label}
        </Button>
      ) : null}
    </div>
  );
}

export interface StatRowProps {
  /** StatCards, UnmeasuredStats or short facts, in their order. */
  children: ReactNode;
  className?: string;
}

/**
 * Number tiles or key facts in a row, in their order (UX rules DA2, RC2): 2 per
 * row on a phone; from Tablet up as many as fit (about 11rem each), filling
 * the row, so three tiles never leave an empty column.
 */
export function StatRow({ children, className }: StatRowProps) {
  return <div className={cn("grid grid-cols-2 gap-3 @min-[600px]:grid-cols-[repeat(auto-fit,minmax(11rem,1fr))]", className)}>{children}</div>;
}

/* ------------------------------------------------------------ Sparkline */

export interface SparklineProps {
  points: number[];
  labels: string[];
  title: string;
  height?: number;
}

/** A small line chart of a short series, with a hover value and a table for screen readers. */
export function Sparkline({ points, labels, title, height = 48 }: SparklineProps) {
  const [hover, setHover] = useState<number | null>(null);
  const w = 240;
  const h = height;
  const max = Math.max(1, ...points);
  const step = points.length > 1 ? w / (points.length - 1) : w;
  const xy = points.map((p, i) => [i * step, h - 4 - (p / max) * (h - 8)] as const);
  const d = xy.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ");
  const area = `${d} L${w},${h} L0,${h} Z`;
  const last = points[points.length - 1] ?? 0;
  const shown = hover ?? points.length - 1;
  return (
    <figure className="w-full">
      <div className="flex items-baseline justify-between">
        <figcaption className="text-xs text-muted-foreground">{title}</figcaption>
        <span className="text-xs tabular-nums text-muted-foreground" aria-live="polite">
          {labels[shown]}: <span className="font-medium text-foreground">{points[shown]}</span>
        </span>
      </div>
      <svg
        viewBox={`0 0 ${w} ${h}`}
        className="mt-1 h-12 w-full text-primary"
        role="img"
        aria-label={`${title}: ${points.map((p, i) => `${labels[i]} ${p}`).join(", ")}`}
        onMouseLeave={() => setHover(null)}
      >
        <path d={area} fill="currentColor" opacity="0.12" />
        <path d={d} fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" />
        {xy.map(([x, y], i) => (
          <g key={i}>
            <rect x={x - step / 2} y={0} width={step} height={h} fill="transparent" onMouseEnter={() => setHover(i)} />
            <circle cx={x} cy={y} r={hover === i || i === points.length - 1 ? 3 : 0} fill="currentColor" />
          </g>
        ))}
      </svg>
      <span className="sr-only">{t("Latest value {value}.", { value: last })}</span>
      <table className="sr-only">
        <caption>{title}</caption>
        <tbody>
          {points.map((p, i) => (
            <tr key={i}>
              <th scope="row">{labels[i]}</th>
              <td>{p}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

