import type React from "react";
import type { ButtonProps } from "../buttons";

export interface CommonFilterButtonProps
  extends Omit<ButtonProps, "startIcon" | "children"> {
  label?: React.ReactNode;
  iconSize?: number;
  active?: boolean;
  count?: number;
  iconOnly?: boolean;
}
