"use client";

import React from "react";
import { cn } from "@utils";

export interface IconButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon: React.ReactNode;
  size?: "small" | "medium" | "large";
}

const sizeClass: Record<NonNullable<IconButtonProps["size"]>, string> = {
  small: "h-8 w-8",
  medium: "h-10 w-10",
  large: "h-12 w-12",
};

const CustomIconButton = ({
  icon,
  size = "medium",
  className,
  type = "button",
  ...rest
}: IconButtonProps) => {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex items-center justify-center rounded-full bg-transparent text-foreground transition-colors hover:bg-[var(--action-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 disabled:pointer-events-none disabled:opacity-50",
        sizeClass[size],
        className,
      )}
      {...rest}
    >
      {icon}
    </button>
  );
};

export default CustomIconButton;
