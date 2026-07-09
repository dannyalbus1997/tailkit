import type React from "react";

export interface TableColumnI {
  id: string;
  header: string;
  [key: string]: unknown;
}

export interface TableColumnFilterPropsI {
  columns: TableColumnI[];
  visibleColumns?: string[];
  onColumnVisibilityChange?: (visibleColumns: string[]) => void;
  icon?: React.ReactNode;
  disabled?: boolean;
  menuProps?: React.HTMLAttributes<HTMLDivElement>;
  iconButtonStyles?: React.CSSProperties;
  showAllLabel?: string;
  resetAllLabel?: string;
  defaultVisibleColumns?: string[];
  permanentColumns?: string[];
}
