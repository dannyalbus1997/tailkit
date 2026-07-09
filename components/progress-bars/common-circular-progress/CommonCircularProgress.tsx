"use client";
import type { CSSProperties } from "react";
import { cn, pxToRem } from "@utils";

export interface CommonCircularProgressProps {
  variant?: "determinate" | "indeterminate";
  thickness?: number;
  value?: number;
  size?: number | string;
  /** Extra classes for the arc color (default `text-primary`). */
  progressBarColor?: string;
  /** Extra classes for the track color (default `text-neutral-200`). */
  color?: string;
  disableShrink?: boolean;
  progressBarLabel?: string;
  className?: string;
}

const VIEWBOX = 44;

/** Tailwind + SVG port of MUI `<CircularProgress>`. */
export const CommonCircularProgress = ({
  variant = "indeterminate",
  thickness = 3.6,
  value = 0,
  size = pxToRem(20),
  progressBarColor,
  color,
  progressBarLabel,
  className,
}: CommonCircularProgressProps) => {
  const dimension = typeof size === "number" ? pxToRem(size) : size;
  const radius = (VIEWBOX - thickness) / 2;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(100, Math.max(0, value));

  const isDeterminate = variant === "determinate";
  const arcColorClass =
    progressBarColor && progressBarColor.includes("-") ? progressBarColor : "text-primary";
  const trackColorClass =
    color && color.includes("-") ? color : "text-neutral-200";

  const style: CSSProperties = { width: dimension, height: dimension };

  return (
    <span
      role="progressbar"
      aria-label={progressBarLabel ?? `circular-progress-bar-${variant}`}
      aria-valuenow={isDeterminate ? clamped : undefined}
      className={cn("inline-block", !isDeterminate && "animate-spin", className)}
      style={style}
    >
      <svg viewBox={`0 0 ${VIEWBOX} ${VIEWBOX}`} className="h-full w-full">
        {isDeterminate && (
          <circle
            cx={VIEWBOX / 2}
            cy={VIEWBOX / 2}
            r={radius}
            fill="none"
            strokeWidth={thickness}
            className={trackColorClass}
            stroke="currentColor"
          />
        )}
        <circle
          cx={VIEWBOX / 2}
          cy={VIEWBOX / 2}
          r={radius}
          fill="none"
          strokeWidth={thickness}
          strokeLinecap="round"
          className={arcColorClass}
          stroke="currentColor"
          strokeDasharray={circumference}
          strokeDashoffset={
            isDeterminate
              ? circumference - (clamped / 100) * circumference
              : circumference * 0.7
          }
          transform={`rotate(-90 ${VIEWBOX / 2} ${VIEWBOX / 2})`}
        />
      </svg>
    </span>
  );
};

export default CommonCircularProgress;
