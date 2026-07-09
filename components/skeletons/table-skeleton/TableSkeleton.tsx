"use client";
import type { CSSProperties } from "react";
import { CustomSkeleton } from "../custom-skeleton";

export interface TableSkeletonProps {
  length?: number;
  /** MUI Grid column counts (out of 12) per breakpoint. */
  sm?: number;
  md?: number;
  lg?: number;
  xl?: number;
  isFormLoader?: boolean;
}

const cols = (n: number) => Math.max(1, Math.round(12 / n));

export const TableSkeleton = ({
  length = 4,
  sm = 12,
  md = sm,
  lg = md,
  xl = lg,
  isFormLoader = false,
}: TableSkeletonProps) => {
  const gridVars = {
    "--cols-sm": cols(sm),
    "--cols-md": cols(md),
    "--cols-lg": cols(lg),
    "--cols-xl": cols(xl),
  } as CSSProperties;

  return (
    <div
      style={gridVars}
      className="my-[0.8rem] grid w-full gap-[1.6rem] [grid-template-columns:repeat(var(--cols-sm),minmax(0,1fr))] md:[grid-template-columns:repeat(var(--cols-md),minmax(0,1fr))] lg:[grid-template-columns:repeat(var(--cols-lg),minmax(0,1fr))] xl:[grid-template-columns:repeat(var(--cols-xl),minmax(0,1fr))]"
    >
      {Array.from({ length }).map((_, id) => (
        <div key={`skeleton-${id}`}>
          {isFormLoader && <CustomSkeleton height={20} width="30%" />}
          <div className="my-[0.8rem] w-full rounded-card border border-divider p-[0.8rem]">
            <CustomSkeleton
              height={md !== 12 && !isFormLoader ? 80 : 30}
              width="100%"
            />
          </div>
        </div>
      ))}
    </div>
  );
};

export default TableSkeleton;
