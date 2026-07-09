"use client";

import React from "react";
import type { ReactNode } from "react";
import { cn } from "@utils";
import { Button } from "../buttons";
import { CustomTypography } from "../custom-typography";
import CheckboxIcon from "../icons/CheckboxIcon";
import CancelIcon from "../icons/CancelIcon";

interface DeleteTooltipProps {
  title?: string;
  selectedRowsCount: number;
  onClearSelection: () => void;
  buttonOneLabel?: string;
  buttonTwoLabel?: string;
  buttonThreeLabel?: string;
  /** Optional CSS color override for the bar background. */
  tooltipBackgroundColor?: string;
  /** Optional CSS color override for the action button text. */
  buttonColor?: string;
  /** Optional CSS color override for the action button background. */
  buttonBackgroundColor?: string;
  /** Optional CSS color override for the clear icon. */
  iconColor?: string;
  buttonOneClick?: () => void;
  buttonTwoClick?: () => void;
  buttonThreeClick?: () => void;
  buttonOneStartIcon?: ReactNode;
  buttonTwoStartIcon?: ReactNode;
  buttonThreeStartIcon?: ReactNode;
  buttonOneLoading?: boolean;
  buttonTwoLoading?: boolean;
  buttonThreeLoading?: boolean;
  className?: string;
}

const DeleteTooltip: React.FC<DeleteTooltipProps> = ({
  title = "",
  selectedRowsCount,
  onClearSelection,
  buttonOneLabel = "",
  buttonTwoLabel = "",
  buttonThreeLabel = "",
  buttonOneClick = () => {},
  buttonTwoClick = () => {},
  buttonThreeClick = () => {},
  tooltipBackgroundColor,
  buttonColor,
  buttonBackgroundColor,
  iconColor,
  buttonOneStartIcon,
  buttonTwoStartIcon,
  buttonThreeStartIcon,
  buttonOneLoading = false,
  buttonTwoLoading = false,
  buttonThreeLoading = false,
  className,
}) => {
  const buttonStyle: React.CSSProperties = {
    color: buttonColor,
    backgroundColor: buttonBackgroundColor,
  };

  const actionButtons: Array<{
    label: string;
    onClick: () => void;
    startIcon?: ReactNode;
    loading: boolean;
  }> = [
    {
      label: buttonOneLabel,
      onClick: buttonOneClick,
      startIcon: buttonOneStartIcon,
      loading: buttonOneLoading,
    },
    {
      label: buttonTwoLabel,
      onClick: buttonTwoClick,
      startIcon: buttonTwoStartIcon,
      loading: buttonTwoLoading,
    },
    {
      label: buttonThreeLabel,
      onClick: buttonThreeClick,
      startIcon: buttonThreeStartIcon,
      loading: buttonThreeLoading,
    },
  ];

  return (
    <div
      className={cn(
        "mb-8 flex w-full flex-wrap items-center justify-between gap-2 rounded-lg bg-primary p-4",
        className,
      )}
      style={
        tooltipBackgroundColor
          ? { backgroundColor: tooltipBackgroundColor }
          : undefined
      }
    >
      <div className="flex items-center gap-2">
        <CheckboxIcon className="h-[24px] w-[24px] text-white/60" />
        <CustomTypography
          variant="xlMedium"
          component="p"
          className="text-white"
        >
          {selectedRowsCount} {title}
        </CustomTypography>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        {actionButtons.map(
          (btn, index) =>
            btn.label && (
              <Button
                key={index}
                variant="outlined"
                size="medium"
                className="border-white bg-white capitalize"
                style={buttonStyle}
                onClick={btn.onClick}
                startIcon={btn.startIcon}
                loading={btn.loading}
              >
                {btn.label}
              </Button>
            ),
        )}

        <button
          type="button"
          onClick={onClearSelection}
          aria-label="Clear selection"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full text-white transition-colors hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50"
          style={iconColor ? { color: iconColor } : undefined}
        >
          <CancelIcon className="h-[20px] w-[20px]" />
        </button>
      </div>
    </div>
  );
};

export default DeleteTooltip;
