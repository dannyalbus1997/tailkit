import type { ReactNode, ElementType } from "react";

export interface DropdownButtonPropsI {
  dropdownOptions: DropdownOptionI[];
  disabled?: boolean;
  dropdownName?: string | ReactNode;
  hasEndIcon?: boolean;
  btnVariant?: "text" | "outlined" | "contained";
  /** Custom trigger element type; defaults to the ported `Button`. */
  Variant?: ElementType;
  color?:
    | "inherit"
    | "primary"
    | "secondary"
    | "error"
    | "info"
    | "success"
    | "warning";
  startIcon?: ReactNode;
  endIcon?: ReactNode;
  onMenuItemClick?: (...args: any[]) => any;
  className?: string;
}

export type DropdownButtonCloseMenuI = (e?: any) => void;

export interface DropdownOptionI {
  _id?: string | number;
  id?: string | number;
  title: string | ReactNode;
  handleClick?: (closeMenu: DropdownButtonCloseMenuI) => void;
  disabled?: boolean;
  icon?: ReactNode;
  className?: string;
}
