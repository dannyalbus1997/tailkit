"use client";
import type { CSSProperties } from "react";
import { cn, pxToRem } from "@utils";
import { CustomTypography } from "@components/custom-typography";

export interface CommonLinearProgressProps {
  variant?: "determinate" | "indeterminate";
  /** Extra class for the track color (default `bg-neutral-200`). */
  backgroundBarColor?: string;
  /** Extra class for the fill color (default `bg-primary`). */
  progressBarColor?: string;
  width?: number | string;
  height?: number | string;
  className?: string;
  customStyles?: CSSProperties;
  progressBarLabel?: string;
  showLabel?: boolean;
  value?: number;
  totalValue?: number;
  labelColor?: string;
}

const toDim = (value: number | string): string =>
  typeof value === "number" ? pxToRem(value) : value;

/** Tailwind port of MUI `<LinearProgress>`. */
export const CommonLinearProgress = ({
  variant = "indeterminate",
  backgroundBarColor,
  progressBarColor,
  width,
  height = pxToRem(5),
  className,
  customStyles,
  progressBarLabel,
  showLabel = false,
  value = 0,
  totalValue = 100,
  labelColor,
}: CommonLinearProgressProps) => {
  const isDeterminate = showLabel || variant === "determinate";
  const resolvedWidth = width ?? (isDeterminate ? "100%" : pxToRem(70));
  const progressValue = totalValue > 0 ? (value / totalValue) * 100 : 0;
  const clamped = Math.min(100, Math.max(0, progressValue));

  const trackClass =
    backgroundBarColor && backgroundBarColor.includes("-")
      ? backgroundBarColor
      : "bg-neutral-200";
  const fillClass =
    progressBarColor && progressBarColor.includes("-")
      ? progressBarColor
      : "bg-primary";

  const bar = (
    <div
      role="progressbar"
      aria-label={progressBarLabel ?? `linear-progress-bar-${variant}`}
      aria-valuenow={isDeterminate ? clamped : undefined}
      className={cn(
        "relative overflow-hidden rounded-[3px]",
        trackClass,
        showLabel && "flex-1",
        className,
      )}
      style={{ width: showLabel ? undefined : toDim(resolvedWidth), height: toDim(height), ...customStyles }}
    >
      <style>{
        "@keyframes commonLinearIndeterminate{0%{left:-40%;right:100%}60%{left:100%;right:-90%}100%{left:100%;right:-90%}}"
      }</style>
      {isDeterminate ? (
        <div
          className={cn("h-full rounded-[3px] transition-[width] duration-200", fillClass)}
          style={{ width: `${clamped}%` }}
        />
      ) : (
        <div
          className={cn("absolute top-0 h-full rounded-[3px]", fillClass)}
          style={{ animation: "commonLinearIndeterminate 1.5s ease-in-out infinite" }}
        />
      )}
    </div>
  );

  if (showLabel) {
    return (
      <div className="flex items-center gap-[0.8rem]">
        {bar}
        <CustomTypography
          variant="textSm"
          className={cn("min-w-fit", labelColor?.includes("-") ? labelColor : "text-muted")}
        >
          {value}/{totalValue}
        </CustomTypography>
      </div>
    );
  }

  return bar;
};

export default CommonLinearProgress;
