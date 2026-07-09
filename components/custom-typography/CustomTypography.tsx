import React from "react";
import { cn } from "@utils";
import { typographyVariants, type TypographyVariant } from "./variants";

type AlignVariant = "inherit" | "left" | "center" | "right" | "justify";

const alignClass: Record<AlignVariant, string> = {
  inherit: "",
  left: "text-left",
  center: "text-center",
  right: "text-right",
  justify: "text-justify",
};

export interface CustomTypographyProps
  extends Omit<React.HTMLAttributes<HTMLElement>, "color"> {
  children?: React.ReactNode;
  variant?: TypographyVariant;
  /** HTML element to render (default `span`). */
  component?: React.ElementType;
  align?: AlignVariant;
  noWrap?: boolean;
  gutterBottom?: boolean;
  isCapital?: boolean;
  className?: string;
}

/**
 * Tailwind port of the MUI `<Typography>` wrapper. `variant` maps to the
 * ported type scale; everything else composes as Tailwind classes.
 */
const CustomTypography = ({
  children,
  variant = "textMd",
  component: Component = "span",
  align = "inherit",
  noWrap = false,
  gutterBottom = false,
  isCapital = false,
  className,
  ...rest
}: CustomTypographyProps) => {
  return (
    <Component
      className={cn(
        typographyVariants[variant],
        alignClass[align],
        noWrap && "truncate",
        gutterBottom && "mb-[0.35em]",
        isCapital && "capitalize",
        className,
      )}
      {...rest}
    >
      {children}
    </Component>
  );
};

export default CustomTypography;
