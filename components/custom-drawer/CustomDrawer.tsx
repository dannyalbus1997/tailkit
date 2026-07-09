"use client";

import React from "react";
import * as Dialog from "@radix-ui/react-dialog";
import { cn } from "@utils";
import type { CustomDrawerPropsI } from "./custom-drawer.types";
import { Button, IconButton } from "../buttons";
import RefreshIcon from "../icons/RefreshIcon";
import SettingsIcon from "../icons/SettingsIcon";

const CloseRoundedIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={cn("h-[24px] w-[24px]", className)}
  >
    <path d="M18.3 5.71a1 1 0 00-1.42 0L12 10.59 7.11 5.7A1 1 0 105.7 7.11L10.59 12 5.7 16.89a1 1 0 101.41 1.41L12 13.41l4.89 4.89a1 1 0 001.41-1.41L13.41 12l4.89-4.89a1 1 0 000-1.4z" />
  </svg>
);

const ReplayIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={cn("h-[24px] w-[24px] text-foreground", className)}
  >
    <path d="M12 5V1L7 6l5 5V7a6 6 0 11-6 6H4a8 8 0 108-8z" />
  </svg>
);

const CustomDrawer = ({
  isDrawerOpen,
  onClose,
  children,
  title,
  titleProps,
  okText = "Save",
  submitHandler,
  isOk = false,
  cancelText = "Cancel",
  footer = false,
  headerIcon,
  footerActionText,
  footerResetIcon,
  onFooterActionSubmit,
  showResetIcon = false,
  isCancel = true,
  cancelBtnHandler,
  isFooterFeature = false,
  isFooterFeatureText,
  isFooterFeatureHandler,
  isLoading = false,
  isDisabled = false,
  variant,
  disabledCancelBtn = false,
  isFooterFeatureDisabled = false,
  zIndex,
  isFooterSection = true,
  isCancelIcon = true,
  isNotificationIcon = false,
  handlerNotification,
  handleSettingsClick,
  isSettingsIcon = false,
  "data-testid": testId,
  ariaLabel,
  ariaDescribedBy,
}: CustomDrawerPropsI) => {
  const drawerId = testId || "custom-drawer";

  return (
    <Dialog.Root
      open={isDrawerOpen}
      onOpenChange={(next) => {
        if (!next) onClose?.();
      }}
    >
      <Dialog.Portal>
        <Dialog.Overlay
          className="fixed inset-0 z-50 bg-black/40 transition-opacity data-[state=closed]:opacity-0 data-[state=open]:opacity-100"
          style={zIndex ? { zIndex } : undefined}
        />
        <Dialog.Content
          data-testid={drawerId}
          aria-label={
            ariaLabel || (typeof title === "string" ? title : "Drawer")
          }
          aria-describedby={ariaDescribedBy}
          style={zIndex ? { zIndex } : undefined}
          className={cn(
            "fixed inset-y-0 right-0 z-50 flex h-full w-screen flex-col rounded-l-[24px] bg-surface shadow-xl transition-transform duration-300 ease-out focus:outline-none sm:w-[300px] md:w-[450px] lg:w-[510px]",
            "translate-x-full data-[state=open]:translate-x-0",
          )}
        >
          {/* Header */}
          <header className="bg-surface text-foreground">
            <div className="flex items-center justify-between border-b border-divider px-6 pt-5">
              <div className="mb-5 flex items-center gap-1">
                {headerIcon}
                {title && (
                  <Dialog.Title asChild>
                    <span
                      className={cn(
                        "text-[1.8rem] font-medium capitalize text-foreground",
                        titleProps?.className,
                      )}
                      {...titleProps}
                    >
                      {title}
                    </span>
                  </Dialog.Title>
                )}
                {!title && <Dialog.Title className="sr-only">Drawer</Dialog.Title>}
              </div>
              {isCancelIcon && (
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close drawer"
                  className="cursor-pointer text-neutral-400"
                >
                  <CloseRoundedIcon />
                </button>
              )}
              {isNotificationIcon && handlerNotification && (
                <div className="flex items-center">
                  <IconButton
                    onClick={handlerNotification}
                    className="w-auto p-[5px]"
                    icon={<RefreshIcon />}
                    aria-label="Refresh"
                  />
                  {isSettingsIcon && handleSettingsClick && (
                    <IconButton
                      onClick={() => {
                        handleSettingsClick?.();
                        onClose?.();
                      }}
                      className="w-auto p-0"
                      icon={<SettingsIcon />}
                      aria-label="Settings"
                    />
                  )}
                </div>
              )}
            </div>
          </header>

          {/* Content */}
          <main className="mt-2 flex-1 overflow-auto">
            <div className="mx-auto w-full px-6">{children}</div>
          </main>

          {/* Footer */}
          <footer className="bg-surface">
            {isFooterSection && (
              <div
                className={cn(
                  "flex items-center gap-4 border-t border-divider p-6",
                  footerActionText ? "justify-between" : "justify-end",
                )}
              >
                {footer && (
                  <>
                    {showResetIcon && onFooterActionSubmit && (
                      <button
                        type="button"
                        onClick={onFooterActionSubmit}
                        aria-label="Reset"
                        disabled={isLoading || isDisabled}
                        className="inline-flex items-center justify-center rounded-[10px] border border-divider p-[5px] disabled:pointer-events-none disabled:opacity-50"
                      >
                        {footerResetIcon || <ReplayIcon />}
                      </button>
                    )}
                    <div className="flex w-full gap-[10px]">
                      {isCancel && (
                        <Button
                          className="w-full"
                          variant="outlined"
                          onClick={cancelBtnHandler || onClose}
                          disabled={disabledCancelBtn || isLoading}
                          aria-label={cancelText}
                        >
                          {cancelText || "Cancel"}
                        </Button>
                      )}
                      {isFooterFeature &&
                        isFooterFeatureText &&
                        isFooterFeatureHandler && (
                          <Button
                            onClick={isFooterFeatureHandler}
                            variant={variant ?? "outlined"}
                            disabled={isFooterFeatureDisabled || isLoading}
                            aria-label={isFooterFeatureText}
                          >
                            {isFooterFeatureText}
                          </Button>
                        )}
                      {isOk && (
                        <Button
                          className="w-full"
                          variant="contained"
                          loading={isLoading}
                          onClick={submitHandler}
                          disabled={isDisabled || isLoading}
                          aria-label={okText || "Save"}
                        >
                          {okText || "Save"}
                        </Button>
                      )}
                    </div>
                  </>
                )}
              </div>
            )}
          </footer>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
};

export default CustomDrawer;
