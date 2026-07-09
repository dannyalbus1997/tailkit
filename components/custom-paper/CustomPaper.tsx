import React from "react";
import { cn } from "@utils";

export interface CustomPaperProps
  extends React.HTMLAttributes<HTMLElement> {
  children?: React.ReactNode;
  /** Higher elevation → deeper shadow (0 disables the shadow). */
  elevation?: number;
  component?: React.ElementType;
  /** When true, drop the rounded corners. */
  square?: boolean;
  variant?: "elevation" | "outlined";
  className?: string;
}

/**
 * Tailwind port of MUI `<Paper>`. Renders a surface with the card radius and
 * a shadow (or a divider border when `variant="outlined"`).
 */
const CustomPaper = ({
  children,
  elevation = 1,
  component: Component = "div",
  square = false,
  variant = "elevation",
  className,
  ...rest
}: CustomPaperProps) => {
  return (
    <Component
      className={cn(
        "bg-surface text-foreground",
        !square && "rounded-card",
        variant === "outlined"
          ? "border border-divider"
          : elevation > 0 && "shadow-card",
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
};

export default CustomPaper;
