import type { CSSProperties, ReactNode } from "react";
import { cn, pxToRem } from "@utils";

export type SkeletonVariant = "text" | "rounded" | "rectangular" | "circular";

export interface CustomSkeletonProps {
  variant?: SkeletonVariant;
  width?: number | string;
  height?: number | string;
  className?: string;
  style?: CSSProperties;
  customStyles?: CSSProperties;
  children?: ReactNode;
  /** Accepted for API compatibility with the old MUI Skeleton (no-ops here). */
  animation?: "wave" | "pulse" | false;
  backgroundColor?: unknown;
  component?: unknown;
}

const variantRadius: Record<SkeletonVariant, string> = {
  text: "rounded",
  rounded: "rounded",
  rectangular: "rounded-none",
  circular: "rounded-full",
};

const toDim = (value: number | string): string =>
  typeof value === "number" ? pxToRem(value) : value;

/**
 * Tailwind port of the MUI `<Skeleton>` — a pulsing neutral placeholder box.
 */
export const CustomSkeleton = ({
  variant = "rounded",
  width = "95%",
  height = 50,
  className,
  style,
  customStyles,
  children,
}: CustomSkeletonProps) => {
  return (
    <div
      className={cn("animate-pulse bg-neutral-200", variantRadius[variant], className)}
      style={{ width: toDim(width), height: toDim(height), ...customStyles, ...style }}
    >
      {children}
    </div>
  );
};

export default CustomSkeleton;
