import React from "react";
import { cn } from "@utils";
import { ChipStatus, type ChipStatusProps } from "../chips";
import {
  typographyVariants,
  type TypographyVariant,
} from "../custom-typography/variants";

export interface RecordCountChipProps {
  isCountLoading?: boolean;
  totalCount?: number;
  recordName?: React.ReactNode;
  recordNameVariant?: TypographyVariant;
  chipType?: ChipStatusProps["type"];
  chipSize?: ChipStatusProps["size"];
  chipShape?: "rounded" | "square";
  chipFirst?: boolean;
  recordNameFontWeight?: number;
  className?: string;
}

const Spinner = () => (
  <svg
    className="h-[1.4rem] w-[1.4rem] animate-spin"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <circle
      className="opacity-25"
      cx="12"
      cy="12"
      r="10"
      stroke="currentColor"
      strokeWidth="4"
    />
    <path
      className="opacity-90"
      fill="currentColor"
      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
    />
  </svg>
);

export const RecordCountChip = ({
  isCountLoading = false,
  totalCount = 0,
  recordName,
  recordNameVariant = "textMd",
  chipType = "default",
  chipSize = "medium",
  chipShape = "rounded",
  chipFirst = false,
  recordNameFontWeight = 600,
  className,
}: RecordCountChipProps) => {
  return (
    <div className={cn("flex flex-wrap items-center gap-[0.8rem]", className)}>
      <div className={chipFirst ? "order-0" : "order-1"}>
        <ChipStatus
          type={chipType}
          size={chipSize}
          className={cn(
            "text-[1.6rem] font-bold",
            chipShape === "rounded" ? "rounded-[0.4rem]" : "rounded-[1.6rem]",
          )}
          label={
            isCountLoading ? (
              <span className="flex flex-wrap items-center justify-center">
                <Spinner />
              </span>
            ) : totalCount < 10 ? (
              `0${totalCount}`
            ) : (
              totalCount
            )
          }
        />
      </div>

      <span
        className={cn(
          typographyVariants[recordNameVariant],
          "leading-[2.6rem] text-neutral-400",
          chipFirst ? "order-1" : "order-0",
          recordNameFontWeight >= 700
            ? "font-bold"
            : recordNameFontWeight >= 600
              ? "font-semibold"
              : "font-normal",
        )}
      >
        {recordName}
      </span>
    </div>
  );
};

export default RecordCountChip;
