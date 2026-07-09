import type { ReactNode } from "react";

export interface TimerDisplayPropsI {
  formattedTime: string;
  label?: string;
  className?: string;
  children?: ReactNode;
}
