import type React from "react";

export interface CustomListPropsI
  extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
  component?: React.ElementType;
  /** Reduce vertical padding. */
  dense?: boolean;
  /** Remove the list's outer vertical padding. */
  disablePadding?: boolean;
  subheader?: React.ReactNode;
  className?: string;
}

export interface CustomListItemPropsI
  extends React.LiHTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
  component?: React.ElementType;
  alignItems?: "center" | "flex-start";
  autoFocus?: boolean;
  dense?: boolean;
  disableGutters?: boolean;
  disablePadding?: boolean;
  divider?: boolean;
  className?: string;
}
