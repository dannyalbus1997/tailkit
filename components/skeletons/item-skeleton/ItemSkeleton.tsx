import type { CSSProperties } from "react";
import { CustomSkeleton } from "../custom-skeleton";

interface SkeletonDims {
  width?: number | string;
  height?: number | string;
}

export interface ItemSkeletonProps {
  length?: number;
  /** MUI Grid column counts (out of 12) per breakpoint. */
  sm?: number;
  md?: number;
  lg?: number;
  xl?: number;
  showSecondSkeleton?: boolean;
  firstSkeleton?: SkeletonDims;
  secondSkeleton?: SkeletonDims;
}

const cols = (n: number) => Math.max(1, Math.round(12 / n));

/**
 * Responsive grid of bordered skeleton cards. The MUI Grid column counts are
 * translated into CSS-grid column counts via CSS variables.
 */
export const ItemSkeleton = ({
  length = 4,
  sm = 6,
  md = 6,
  lg = 4,
  xl = 3,
  showSecondSkeleton = true,
  firstSkeleton,
  secondSkeleton,
}: ItemSkeletonProps) => {
  const gridVars = {
    "--cols-sm": cols(sm),
    "--cols-md": cols(md),
    "--cols-lg": cols(lg),
    "--cols-xl": cols(xl),
  } as CSSProperties;

  return (
    <div
      style={gridVars}
      className="grid gap-[1.6rem] [grid-template-columns:repeat(var(--cols-sm),minmax(0,1fr))] md:[grid-template-columns:repeat(var(--cols-md),minmax(0,1fr))] lg:[grid-template-columns:repeat(var(--cols-lg),minmax(0,1fr))] xl:[grid-template-columns:repeat(var(--cols-xl),minmax(0,1fr))]"
    >
      {Array.from({ length }).map((_, id) => (
        <div
          key={`skeleton-${id}`}
          className="h-full rounded-card border border-divider p-[1.6rem]"
        >
          <CustomSkeleton width={firstSkeleton?.width} height={firstSkeleton?.height} />
          <br />
          {showSecondSkeleton && (
            <CustomSkeleton
              width={secondSkeleton?.width}
              height={secondSkeleton?.height}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default ItemSkeleton;
