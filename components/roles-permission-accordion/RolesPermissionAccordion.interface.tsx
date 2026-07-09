import type { ReactNode } from "react";
import type { TypographyVariant } from "../custom-typography";

export interface PermissionItem {
  label: string;
  value: string;
  children?: PermissionItem[];
}

export interface RolesPermissionAccordionPropsI {
  title: string | ReactNode;
  permissions: PermissionItem[];
  values?: Record<string, boolean>;
  onValuesChange?: (values: Record<string, boolean>) => void;
  maxDepth?: number;
  checkboxItemsSpacing?: number;
  sxParentAccordion?: Record<string, unknown>;
  sxAccordionSummary?: Record<string, unknown>;
  sxAccordionDetails?: Record<string, unknown>;
  titleVariant?: TypographyVariant;
  disabled?: boolean;
  expanded?: boolean;
  setExpanded?: React.Dispatch<React.SetStateAction<boolean>>;
  onChange?: (
    event: React.SyntheticEvent<Element, Event> | null,
    isExpanded: boolean,
  ) => void;
}

export interface NestedAccordionProps
  extends Omit<RolesPermissionAccordionPropsI, "title" | "permissions"> {
  permissionItem: PermissionItem;
  depth: number;
  parentValues: Record<string, boolean>;
  parentHandleCheckboxChange: (
    value: string,
    checked: boolean,
    item?: PermissionItem,
  ) => void;
  parentFlattenPermissions: (
    items: PermissionItem[],
    depth?: number,
  ) => string[];
}
