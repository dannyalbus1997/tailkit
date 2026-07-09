import React from "react";
import { cn } from "@utils";

/** Trim `text` to `size` chars, appending an ellipsis when it overflows. */
const truncateText = (text: string, size: number): string =>
  text.length > size ? `${text.slice(0, size)}...` : text;

export interface TruncateTextProps {
  retainTextLeft?: React.ReactNode;
  retainTextRight?: React.ReactNode;
  text?: string;
  /** Accepted for API compatibility; the native browser tooltip is used. */
  customTooltipProps?: Record<string, unknown>;
  boxProps?: React.HTMLAttributes<HTMLSpanElement>;
  size?: number;
  isCapital?: boolean;
}

export const TruncateText = ({
  retainTextLeft,
  retainTextRight,
  text = undefined,
  customTooltipProps: _customTooltipProps,
  boxProps,
  size = 20,
  isCapital = true,
}: TruncateTextProps) => {
  const checkedText = text ? text : "---";
  const { className, ...restBoxProps } = boxProps ?? {};

  return (
    <span
      {...restBoxProps}
      title={checkedText.length > size ? checkedText : undefined}
      className={cn(
        "inline-block",
        isCapital ? "capitalize" : "normal-case",
        className,
      )}
    >
      {retainTextLeft}
      {truncateText(checkedText, size)}
      {retainTextRight}
    </span>
  );
};
