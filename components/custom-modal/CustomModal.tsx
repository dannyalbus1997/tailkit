"use client";

import React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { cn } from "@utils";
import { Button } from "../buttons";
import type {
  ModalProps,
  ModalAcceptButtonProps,
} from "./CustomModal.interface";

const maxWidthClasses: Record<NonNullable<ModalProps["maxWidth"]>, string> = {
  xs: "max-w-[444px]",
  sm: "max-w-[600px]",
  md: "max-w-[900px]",
  lg: "max-w-[1200px]",
  xl: "max-w-[1536px]",
};

const CloseIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={cn("h-[24px] w-[24px]", className)}
  >
    <path d="M18.3 5.71a1 1 0 00-1.42 0L12 10.59 7.11 5.7A1 1 0 105.7 7.11L10.59 12 5.7 16.89a1 1 0 101.41 1.41L12 13.41l4.89 4.89a1 1 0 001.41-1.41L13.41 12l4.89-4.89a1 1 0 000-1.4z" />
  </svg>
);

const CustomModal: React.FC<ModalProps> = (props: ModalProps) => {
  const {
    maxWidth = "sm",
    open = false,
    isLoading = false,
    onClose = () => {},
    headerIcon = "",
    title = "Your modal title",
    message = "",
    acceptText = "Delete",
    onAccept = () => {},
    acceptButtonProps = { color: "error" },
    customAcceptComponent = "",
    rejectText = "Cancel",
    onReject,
    hideFooter,
    children,
    titleProps,
    hideAcceptBtn = false,
    hideCancelBtn = false,
    closeIconChange = true,
    buttonIcon,
    header = true,
    size = "small",
    acceptButtonDisabled = false,
    cancelBtnDisabled = isLoading,
    dialogAction = undefined,
    isSubmitButton = false,
    className,
  } = props;

  const acceptButtonProp: ModalAcceptButtonProps = isSubmitButton
    ? { color: "primary", type: "submit" }
    : acceptButtonProps;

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
            "fixed left-1/2 top-1/2 z-50 w-[calc(100%-2rem)] -translate-x-1/2 -translate-y-1/2 rounded-modal border border-divider bg-surface p-6 shadow-xl focus:outline-none",
            maxWidthClasses[maxWidth],
            className,
          )}
        >
          {header ? (
            <div className="mb-[5px]">
              <div className="mb-[12px] flex items-center justify-between">
                <div className="flex flex-1 items-center gap-4">
                  {headerIcon}
                  {title && (
                    <Dialog.Title
                      className={cn(
                        "text-[1.8rem] font-medium text-foreground",
                        titleProps?.className,
                      )}
                      {...titleProps}
                    >
                      {title}
                    </Dialog.Title>
                  )}
                </div>
                {closeIconChange ? (
                  <button
                    type="button"
                    onClick={onClose}
                    aria-label="Close"
                    className="ml-auto cursor-pointer text-muted"
                  >
                    <CloseIcon />
                  </button>
                ) : (
                  buttonIcon
                )}
              </div>
              {message && (
                <p className="mt-6 text-[1.4rem] text-foreground">{message}</p>
              )}
              <hr className="mb-[21px] border-divider" />
            </div>
          ) : (
            <Dialog.Title className="sr-only">
              {typeof title === "string" ? title : "Modal"}
            </Dialog.Title>
          )}

          <div>{children}</div>

          {!hideFooter && (
            <div className="mt-[2px] flex justify-start gap-[10px]">
              {!hideCancelBtn && (
                <Button
                  fullWidth
                  variant="outlined"
                  size={size}
                  className="w-full border border-divider bg-surface font-medium sm:w-1/2"
                  onClick={onReject || onClose}
                  disabled={cancelBtnDisabled}
                >
                  {rejectText}
                </Button>
              )}
              {!!dialogAction && dialogAction}
              {!hideAcceptBtn &&
                (customAcceptComponent || (
                  <Button
                    loading={isLoading}
                    variant={acceptButtonProp.variant ?? "contained"}
                    color={acceptButtonProp.color ?? "error"}
                    type={acceptButtonProp.type ?? "button"}
                    fullWidth
                    onClick={onAccept}
                    disabled={acceptButtonDisabled}
                    size={size}
                    className={cn(
                      "m-0 w-full normal-case sm:w-1/2",
                      acceptButtonProp.className,
                    )}
                  >
                    {acceptText}
                  </Button>
                ))}
            </div>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default CustomModal;
