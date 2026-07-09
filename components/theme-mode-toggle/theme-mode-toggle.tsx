"use client";

import React from "react";
import { cn } from "@utils";
import { useColorMode } from "@root/contexts/color-mode-context";
import { CustomTooltip } from "../custom-tooltip";

interface ThemeModeToggleProps {
  size?: "small" | "medium" | "large";
  className?: string;
}

const buttonSizeClass: Record<
  NonNullable<ThemeModeToggleProps["size"]>,
  string
> = {
  small: "h-8 w-8",
  medium: "h-10 w-10",
  large: "h-12 w-12",
};

const iconSizeMap: Record<NonNullable<ThemeModeToggleProps["size"]>, number> = {
  small: 18,
  medium: 22,
  large: 26,
};

const SunIcon = ({ size }: { size: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden
  >
    <circle cx="12" cy="12" r="5" />
    <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42" />
  </svg>
);

const MoonIcon = ({ size }: { size: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden
  >
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
  </svg>
);

export function ThemeModeToggle({
  size = "medium",
  className,
}: ThemeModeToggleProps) {
  const { mode, toggleColorMode } = useColorMode();
  const isDark = mode === "dark";
  const iconSize = iconSizeMap[size];
  const label = isDark ? "Switch to light mode" : "Switch to dark mode";

  return (
    <CustomTooltip title={label} placement="bottom">
      <button
        type="button"
        onClick={toggleColorMode}
        aria-label={label}
        className={cn(
          "inline-flex items-center justify-center rounded-full text-foreground transition-colors hover:bg-[var(--action-hover)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold-400",
          buttonSizeClass[size],
          className,
        )}
      >
        {isDark ? <SunIcon size={iconSize} /> : <MoonIcon size={iconSize} />}
      </button>
    </CustomTooltip>
  );
}
