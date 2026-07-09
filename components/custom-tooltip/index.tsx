"use client";

import React from "react";
import * as Tooltip from "@radix-ui/react-tooltip";
import { cn } from "@utils";

type Side = "top" | "right" | "bottom" | "left";
type Align = "start" | "center" | "end";

export type TooltipPlacement =
  | Side
  | `${Side}-start`
  | `${Side}-end`;

export interface CustomTooltipProps {
  title?: React.ReactNode;
  children: React.ReactNode;
  placement?: TooltipPlacement;
  isCapital?: boolean;
  /** Optional CSS color override for the tooltip surface + arrow. */
  tooltipBgColor?: string;
  /** Optional CSS color override for the tooltip text. */
  tooltipTextColor?: string;
  className?: string;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  delayDuration?: number;
}

const sideFor = (placement: TooltipPlacement): Side =>
  placement.split("-")[0] as Side;

const alignFor = (placement: TooltipPlacement): Align => {
  const part = placement.split("-")[1];
  if (part === "start") return "start";
  if (part === "end") return "end";
  return "center";
};

/**
 * Radix-based replacement for the MUI `CustomTooltip`. Self-contained: it
 * carries its own `Tooltip.Provider`, so callers can drop it in anywhere.
 * When `title` is empty the children render without a tooltip.
 */
export const CustomTooltip = ({
  title = "",
  children,
  placement = "right",
  isCapital = false,
  tooltipBgColor,
  tooltipTextColor,
  className,
  open,
  defaultOpen,
  onOpenChange,
  delayDuration = 200,
}: CustomTooltipProps) => {
  if (!title) return <>{children}</>;

  return (
    <Tooltip.Provider delayDuration={delayDuration}>
      <Tooltip.Root
        open={open}
        defaultOpen={defaultOpen}
        onOpenChange={onOpenChange}
      >
        <Tooltip.Trigger asChild>
          <span>{children}</span>
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content
            side={sideFor(placement)}
            align={alignFor(placement)}
            sideOffset={6}
            className={cn(
              "z-50 flex h-[26px] select-none items-center rounded-[4px] bg-neutral-200 px-2 py-1 text-[1.4rem] font-bold text-neutral-900 shadow-md",
              isCapital ? "capitalize" : "normal-case",
              className,
            )}
            style={{
              backgroundColor: tooltipBgColor,
              color: tooltipTextColor,
            }}
          >
            {title}
            <Tooltip.Arrow
              width={10}
              height={5}
              className="fill-neutral-200"
              style={tooltipBgColor ? { fill: tooltipBgColor } : undefined}
            />
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
    </Tooltip.Provider>
  );
};
