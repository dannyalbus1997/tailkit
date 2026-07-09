"use client";

import React from "react";
import { cn } from "@utils";
import { Button } from "../buttons";
import FilterLinesIcon from "../icons/FilterLinesIcon";
import type { CommonFilterButtonProps } from "./interface";

const CommonFilterButton = ({
  label = "Filters",
  iconSize = 24,
  active = false,
  count,
  iconOnly = false,
  className,
  ...rest
}: CommonFilterButtonProps) => {
  const showCount = typeof count === "number" && count > 0;

  return (
    <Button
      type="button"
      variant="outlined"
      className={cn(
        "min-h-0 gap-[0.4rem] rounded-[10px] border border-divider bg-surface text-[1.2rem] font-normal normal-case text-neutral-500 shadow-none",
        "hover:border-primary hover:bg-gold-50 hover:text-neutral-500",
        "focus-visible:ring-offset-0",
        iconOnly ? "px-[7px] py-[7px]" : "px-3 py-[7px]",
        active &&
          "border-primary bg-gold-50 text-primary hover:bg-gold-100 hover:text-primary",
        className,
      )}
      aria-label={iconOnly ? "Filters" : undefined}
      startIcon={
        <FilterLinesIcon
          className="text-neutral-500"
          style={{ width: iconSize, height: iconSize }}
        />
      }
      {...rest}
    >
      {!iconOnly && label}
      {showCount && (
        <span className="ml-[0.2rem] inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-[9px] bg-primary px-1 text-[1.1rem] font-semibold leading-none text-white">
          {count}
        </span>
      )}
    </Button>
  );
};

export default CommonFilterButton;
