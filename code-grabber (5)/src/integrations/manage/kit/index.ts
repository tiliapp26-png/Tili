/**
 * The admin kit: the shared parts every plugin's dashboard pages are built from,
 * re-exported by `@/integrations/manage`. Additive only: an export is never
 * removed or changed in meaning; something new is a new export
 * (tests/test_manage_kit_exports.py pins the list). Templates import UI only
 * from here, never from the site's `@/components/ui/*`, which each site owns and
 * may have changed; the kit uses its own copies (`kit/ui/`). The agents' reference,
 * src/appbuilder/wp/docs/manage_kit.md, is generated from these exports.
 */
export { write, isOk, isRefusal, asRequestError } from "./actions";
export type { Refusal, Written, RequestError, WriteOptions } from "./actions";
export {
  Button,
  IconButton,
  Input,
  Textarea,
  Select,
  Checkbox,
  Toggle,
  Field,
  SecretInput,
  CopyValue,
  Pill,
  Spinner,
  ErrorState,
  EmptyState,
  Card,
  Swatch,
  Kbd,
  SaveBar,
} from "./controls";
export { Chart, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "./charts";
export type { ChartConfig, ChartProps } from "./charts";
export { ActionMenu, Tooltip, Skeleton, Avatar, StepTrail } from "./display";
export type { ActionMenuItem, ActionMenuProps, TooltipProps, SkeletonProps, AvatarProps, StepTrailProps } from "./display";
export type { ButtonProps, ButtonVariant, ButtonSize, ToggleProps, FieldProps, PillTone, EmptyStateProps, CardProps, IconButtonProps, SaveBarProps } from "./controls";
export { DataTable, Pagination, Toolbar, SearchInput, Tabs, StatCard, StatRow, UnmeasuredStat, Sparkline } from "./data";
export type { Column, Sort, DataTableProps, PaginationProps, ToolbarProps, SearchInputProps, TabDef, TabsProps, StatCardProps, StatRowProps, SparklineProps } from "./data";
export { useFormState, useUnsavedGuard, isEmail, isHM, isDate, TimeInput, DateInput, NumberInput, ColorInput, Repeater } from "./forms";
export type { Validator, TimeInputProps, DateInputProps, NumberInputProps, RepeaterProps } from "./forms";
export { withQuery, useSetSearch, useGo, param, intParam, useCanOpen, useShown, useNow, useScrollToNow, useAdminWidth } from "./hooks";
export type { Params, OptionKind } from "./hooks";
export { Modal, Drawer, ConfirmDialog, Popover } from "./overlays";
export type { ModalProps, DrawerProps, ConfirmDialogProps, PopoverProps } from "./overlays";
export { MultiSelect, PermissionGrid } from "./access";
export type { MultiSelectOption, MultiSelectProps, PermissionGridRole, PermissionGridGroup, PermissionGridProps } from "./access";
export { Page } from "./page";
export type { PageProps } from "./page";
export { Forbidden, FeatureOff, BootError } from "./states";
export { ManageToaster } from "./toaster";

