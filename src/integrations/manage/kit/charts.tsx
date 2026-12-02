/**
 * Charts of the admin kit, on the kit's copy of the site's shadcn chart
 * (recharts): series colours from the theme, a hover box and a legend in the
 * site's look. A page draws the recharts chart (`BarChart`, `LineChart`,
 * `Bar`, `XAxis`, ...) from `recharts` inside `Chart`, fed only with what a
 * route returns.
 */
import type { ReactElement } from "react";
import { cn } from "../../../lib/utils";
import {
  ChartContainer,
  ChartLegend as UiChartLegend,
  ChartLegendContent as UiChartLegendContent,
  ChartTooltip as UiChartTooltip,
  ChartTooltipContent as UiChartTooltipContent,
} from "./ui/chart";
import type { ChartConfig as UiChartConfig } from "./ui/chart";

/** Each series' label and colour: `{ bookings: { label: "Bookings", color: "var(--chart-1)" } }`; the chart reads them as `var(--color-bookings)`. */
export type ChartConfig = UiChartConfig;

export interface ChartProps {
  /** The series' labels and theme colours. */
  config: ChartConfig;
  /** One recharts chart (`<BarChart data={rows}>...</BarChart>`). */
  children: ReactElement;
  /** Its height, in Tailwind classes; the width is the container's. */
  className?: string;
}

/** The frame of one recharts chart: full width, theme colours from `config`, responsive. */
export function Chart({ config, children, className }: ChartProps) {
  return (
    <ChartContainer config={config} className={cn("aspect-auto h-64 w-full", className)}>
      {children}
    </ChartContainer>
  );
}

/** The hover box of a chart, used inside it: `<ChartTooltip content={<ChartTooltipContent />} />`. */
export const ChartTooltip = UiChartTooltip;

/** What the hover box shows, in the site's look (`indicator`, `hideLabel`, `formatter` as in shadcn). */
export const ChartTooltipContent = UiChartTooltipContent;

/** The legend of a chart, used inside it: `<ChartLegend content={<ChartLegendContent />} />`. */
export const ChartLegend = UiChartLegend;

/** What the legend shows: each series' label from `config` and its colour. */
export const ChartLegendContent = UiChartLegendContent;

