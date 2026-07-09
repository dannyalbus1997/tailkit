import { cn } from "@utils";

/** Tailwind port of the roles/permission accordion styling. */
export const rolesPermissionAccordionStyles = {
  accordionParent: ({ depth = 0 }: { depth?: number } = {}) =>
    cn(
      "rounded-[12px] bg-surface border-none shadow-none",
      depth > 0 && "ml-6",
    ),
  accordionSummary: cn(
    "flex min-h-[42px] items-center justify-between rounded-[12px] px-4 py-3",
  ),
  accordionDetails: ({ hasChildren }: { hasChildren?: boolean }) =>
    cn(hasChildren ? "pt-3 pb-[3px] pl-[35px]" : "px-4 pt-3 pb-4"),
  headerContainer: "flex w-full items-center justify-between",
  titleContainer: "flex items-center gap-1",
  checkboxContainer: "flex items-center",
  expandIconButton:
    "group flex h-5 w-5 shrink-0 items-center justify-center p-0 mr-1",
  expandIconWrapper:
    "flex h-5 w-5 items-center justify-center rounded-full border border-divider bg-surface",
  expandIcon: "h-3 w-3",
  checkboxItemsContainer: "flex flex-col",
  /** MUI spacing unit is 8px; mirror that for the gap between items. */
  checkboxItemsGap: (checkboxItemsSpacing: number) => checkboxItemsSpacing * 8,
  checkboxItemWrapper: "pl-0",
  formControlLabel: "m-0 flex items-center",
  labelTypography: "text-primary ml-1",
};
