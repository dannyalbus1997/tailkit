"use client";
import type { ChangeEvent, CSSProperties, KeyboardEvent, MouseEvent, ReactNode } from "react";
import { cn } from "@utils";

export interface CustomSliderProps {
  children?: ReactNode;
  orientation?: "horizontal" | "vertical";
  className?: string;
  customStyles?: CSSProperties;
  /** Kept for API compatibility with the old MUI Slider (mostly no-ops). */
  marks?: unknown;
  scale?: (value: number) => number;
  step?: number;
  value?: number | number[];
  onChange?: (event: ChangeEvent<HTMLInputElement>, value: number) => void;
  onChangeCommitted?: (event: unknown, value: number) => void;
  valueLabelDisplay?: "on" | "auto" | "off";
  min?: number;
  max?: number;
  disabled?: boolean;
  disableSwap?: boolean;
  shiftStep?: number;
  size?: "small" | "medium";
  tabIndex?: number;
  track?: "normal" | "inverted" | false;
  valueLabelFormat?: (value: number) => ReactNode;
}

const resolveValue = (value?: number | number[]): number | undefined =>
  Array.isArray(value) ? value[0] : value;

/**
 * Tailwind port of MUI `<Slider>` — a styled, controlled `<input type="range">`.
 * Single-thumb only; keeps the original prop surface for caller compatibility.
 */
const CustomSlider = ({
  orientation = "horizontal",
  className,
  customStyles,
  step,
  value,
  onChange,
  onChangeCommitted,
  valueLabelDisplay = "off",
  min = 0,
  max = 100,
  disabled = false,
  size = "small",
  tabIndex,
  valueLabelFormat,
}: CustomSliderProps) => {
  const current = resolveValue(value);

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    onChange?.(event, Number(event.target.value));
  };

  const handleCommit = (event: MouseEvent<HTMLInputElement> | KeyboardEvent<HTMLInputElement>) => {
    onChangeCommitted?.(event, Number(event.currentTarget.value));
  };

  const showLabel =
    valueLabelDisplay !== "off" && current !== undefined;
  const labelText =
    current !== undefined && valueLabelFormat ? valueLabelFormat(current) : current;

  return (
    <span
      className={cn(
        "inline-flex items-center gap-[0.8rem]",
        orientation === "vertical" && "h-full flex-col",
      )}
    >
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={current ?? min}
        disabled={disabled}
        tabIndex={tabIndex}
        onChange={handleChange}
        onMouseUp={handleCommit}
        onKeyUp={handleCommit}
        style={{
          ...(orientation === "vertical"
            ? ({ writingMode: "vertical-lr", direction: "rtl" } as CSSProperties)
            : {}),
          ...customStyles,
        }}
        className={cn(
          "cursor-pointer appearance-none rounded-full bg-neutral-200 accent-primary",
          size === "small" ? "h-[0.4rem]" : "h-[0.6rem]",
          orientation === "horizontal" ? "w-full" : "w-[0.6rem]",
          disabled && "cursor-not-allowed opacity-50",
          className,
        )}
      />
      {showLabel && (
        <span className="min-w-fit text-[1.2rem] font-medium text-primary">{labelText}</span>
      )}
    </span>
  );
};

export default CustomSlider;
