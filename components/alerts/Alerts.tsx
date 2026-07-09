"use client";

import React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { cn } from "@utils";
import { Button } from "../buttons";
import DeleteIcon from "../icons/DeleteIcon";
import InfoIcon from "../icons/InfoIcon";
import InformationIcon from "../icons/InformationIcon";

type ButtonColor =
  | "primary"
  | "secondary"
  | "info"
  | "success"
  | "warning"
  | "error";
type ButtonVariant = "contained" | "outlined" | "text";

interface AcceptButtonProps {
  color?: ButtonColor;
  variant?: ButtonVariant;
  disabled?: boolean;
  className?: string;
}

const maxWidthClasses: Record<
  NonNullable<AlertsProps["maxWidth"]>,
  string
> = {
  xs: "max-w-[444px]",
  sm: "max-w-[600px]",
  md: "max-w-[900px]",
  lg: "max-w-[1200px]",
  xl: "max-w-[1536px]",
};

export interface AlertsProps {
  maxWidth?: "xl" | "lg" | "md" | "sm" | "xs";
  isLoading?: boolean;
  open?: boolean;
  type?: React.ReactNode;
  onClose?: () => void;
  title?: string;
  message?: string | React.ReactNode;
  acceptButtonProps?: AcceptButtonProps;
  onAccept?: () => void;
  customAcceptComponent?: React.ReactNode;
  rejectText?: string;
  acceptText?: string;
  onReject?: () => void;
  children?: React.ReactNode;
  titleProps?: React.HTMLAttributes<HTMLHeadingElement>;
  hideCancelBtn?: boolean;
  SubmitBtn?: boolean;
  loadingIndicator?: React.ReactNode;
  subTitle?: string;
  buttonSize?: "small" | "medium" | "large";
  customIcon?: React.ReactNode;
  disabledCancelBtn?: boolean;
  className?: string;
}

const Alerts: React.FC<AlertsProps> = (props: AlertsProps) => {
  const {
    maxWidth = "sm",
    open = false,
    isLoading = false,
    onClose = () => {},
    type = "delete",
    subTitle,
    title = "Alert",
    message = "Deleting will stop people from reporting issues via your printed or digital issue QR codes. If you decide to create a new issue QR code after deletion, you'll need to print and share it again.",
    onAccept = () => {},
    acceptButtonProps,
    rejectText = "Cancel",
    acceptText = "Yes, sure!",
    onReject,
    SubmitBtn = false,
    children,
    titleProps,
    hideCancelBtn = false,
    loadingIndicator,
    buttonSize = "medium",
    customIcon,
    disabledCancelBtn = isLoading,
    className,
  } = props;

  const {
    color,
    variant,
    disabled: acceptDisabled,
    className: acceptClassName,
  } = acceptButtonProps || {};

  const acceptButtonColor: ButtonColor = color ?? "primary";
  const acceptButtonVariant: ButtonVariant = variant ?? "contained";

  return (
    <Dialog.Root
      open={open}
      onOpenChange={(next) => {
        if (!next) onClose();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-50 bg-black/40" />
        <Dialog.Content
          className={cn(
            "fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 bg-surface rounded-modal p-6 shadow-xl focus:outline-none",
            maxWidthClasses[maxWidth],
            className,
          )}
        >
          <div className="mb-6 flex flex-col items-center justify-center">
            <div className="mt-[10px] flex flex-col items-center gap-4">
              {type === "delete" && <DeleteIcon />}
              {type === "info" && <InfoIcon />}
              {type === "information" && (
                <InformationIcon className="h-[48px] w-[48px]" />
              )}
              {type === "success" && (
                <svg
                  className="h-[48px] w-[48px] text-success"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                </svg>
              )}
              {type === "error" && (
                <svg
                  className="h-[48px] w-[48px] text-error"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M15.73 3H8.27L3 8.27v7.46L8.27 21h7.46L21 15.73V8.27L15.73 3zM12 17.3a1.3 1.3 0 110-2.6 1.3 1.3 0 010 2.6zm1-4.3a1 1 0 01-2 0V8a1 1 0 012 0v5z" />
                </svg>
              )}
              {type === "custom" && (customIcon ? customIcon : null)}
              {title && (
                <Dialog.Title
                  className={cn(
                    "text-[2rem] font-semibold leading-[28px] text-primary-dark",
                    titleProps?.className,
                  )}
                  {...titleProps}
                >
                  {title}
                </Dialog.Title>
              )}
            </div>
            <div className="mx-4 my-6">
              {subTitle && (
                <p className="text-center text-[1.6rem] font-semibold leading-[24px] text-muted">
                  {subTitle}
                </p>
              )}
              {message && (
                <div className="text-center text-[1.6rem] font-normal leading-[24px] text-muted sm:px-[10px] lg:px-[30px]">
                  {message}
                </div>
              )}
            </div>
          </div>

          {children && <div>{children}</div>}

          <div className="mt-[2px] flex justify-start gap-[10px]">
            {!hideCancelBtn && (
              <Button
                size={buttonSize}
                fullWidth
                variant="outlined"
                className="w-full border border-divider bg-surface font-medium sm:w-1/2"
                onClick={onReject || onClose}
                disabled={disabledCancelBtn}
              >
                {rejectText}
              </Button>
            )}

            {!SubmitBtn && (
              <Button
                size={buttonSize}
                loading={isLoading}
                variant={acceptButtonVariant}
                color={acceptButtonColor}
                fullWidth
                onClick={onAccept}
                disabled={acceptDisabled}
                className={cn("m-0 w-full normal-case sm:w-1/2", acceptClassName)}
                loadingIndicator={loadingIndicator}
              >
                {acceptText}
              </Button>
            )}
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default Alerts;
