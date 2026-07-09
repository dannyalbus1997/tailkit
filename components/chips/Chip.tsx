import React from "react";
import { cn } from "@utils";

type ChipType = "default" | "success" | "warning" | "error" | "info" | "inherit";
type ChipShape = "pill" | "rounded" | "square" | "corenerRounded" | "fullRounded";

export interface ChipStatusProps {
  label: React.ReactNode;
  variant?: "filled" | "outlined";
  type?: ChipType;
  size?: "small" | "medium";
  disabled?: boolean;
  shape?: ChipShape;
  isCapital?: boolean;
  className?: string;
}

const typeClass: Record<ChipType, string> = {
  default: "bg-gold-500 text-white",
  success: "bg-sage-100 text-sage-600",
  warning: "bg-warning-50 text-warning-600",
  error: "bg-oxblood-100 text-oxblood-600",
  info: "bg-signal-100 text-signal-600",
  inherit: "bg-neutral-50 text-neutral-500",
};

const shapeClass: Record<ChipShape, string> = {
  pill: "rounded-[4px]",
  rounded: "rounded-lg",
  square: "rounded-[4px]",
  corenerRounded: "rounded-[7px]",
  fullRounded: "rounded-[17px]",
};

const ChipStatus = ({
  label,
  variant = "filled",
  type = "default",
  size = "medium",
  disabled = false,
  shape = "pill",
  isCapital = false,
  className,
}: ChipStatusProps) => {
  return (
    <span
      className={cn(
        "inline-flex items-center justify-center whitespace-nowrap text-[1.3rem]",
        size === "small" ? "h-6 px-2" : "h-8 px-3",
        shape === "rounded" ? "font-bold" : "font-semibold",
        typeClass[type],
        shapeClass[shape],
        variant === "outlined" && "border border-current bg-transparent",
        isCapital ? "capitalize" : "normal-case",
        disabled && "pointer-events-none opacity-50",
        className,
      )}
    >
      {label}
    </span>
  );
};

export default ChipStatus;
