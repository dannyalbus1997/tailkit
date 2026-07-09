"use client";

import React, { type ReactNode } from "react";
import { cn } from "@utils";
import { CustomTypography } from "../custom-typography";
import { Button, type ButtonProps } from "../buttons";

interface EmptyStateCardProps {
  icon?: ReactNode;
  title: string;
  subtitle?: string;
  buttonText?: string;
  onButtonClick?: () => void;
  buttonProps?: Partial<ButtonProps>;
  className?: string;
}

function EmptyStateCard({
  icon,
  title,
  subtitle,
  buttonText,
  onButtonClick,
  buttonProps,
  className,
}: EmptyStateCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center gap-[0.8rem] rounded-[14px] border border-neutral-300 p-[11.4rem]",
        className,
      )}
    >
      {icon && <div>{icon}</div>}
      <CustomTypography variant="textLgMedium" className="text-foreground">
        {title}
      </CustomTypography>
      {subtitle && (
        <CustomTypography variant="textSm" className="text-neutral-400">
          {subtitle}
        </CustomTypography>
      )}
      {buttonText && (
        <Button
          variant="contained"
          size="medium"
          onClick={onButtonClick}
          {...buttonProps}
        >
          {buttonText}
        </Button>
      )}
    </div>
  );
}

export default EmptyStateCard;
