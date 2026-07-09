"use client";

import React from "react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { cn } from "@utils";
import { Button } from "../buttons";
import { CustomTypography } from "../custom-typography";
import ArrowDropdownRoundedIcon from "../icons/ArrowDropdownRoundedIcon";
import { useDropdownButton } from "./useDropdownButton";
import type {
  DropdownButtonPropsI,
  DropdownOptionI,
} from "./dropdown-button.interface";

export const DropdownButton: React.FC<DropdownButtonPropsI> = (props) => {
  const {
    dropdownOptions,
    disabled,
    dropdownName = "Actions",
    hasEndIcon = true,
    btnVariant = "outlined",
    Variant = Button,
    color = "primary",
    startIcon,
    endIcon,
    className,
  } = props;

  const { open, setOpen, handleMenuItemClick } = useDropdownButton(props);

  const isButton = Variant === Button;
  const CustomTrigger = Variant as React.ElementType;

  return (
    <DropdownMenu.Root open={open} onOpenChange={setOpen}>
      <DropdownMenu.Trigger asChild>
        {isButton ? (
          <Button
            variant={btnVariant}
            color={color === "inherit" ? "primary" : color}
            disabled={disabled}
            className={className}
            aria-haspopup="true"
            startIcon={startIcon || undefined}
            endIcon={
              endIcon ||
              (hasEndIcon ? (
                <ArrowDropdownRoundedIcon className="h-[20px] w-[20px]" />
              ) : undefined)
            }
          >
            {dropdownName}
          </Button>
        ) : (
          <CustomTrigger className={className} disabled={disabled}>
            {dropdownName}
          </CustomTrigger>
        )}
      </DropdownMenu.Trigger>

      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="start"
          sideOffset={4}
          className={cn(
            "z-50 min-w-[180px] rounded-lg border border-divider bg-surface p-1 shadow-lg",
          )}
        >
          {dropdownOptions?.map((option: DropdownOptionI) => (
            <DropdownMenu.Item
              key={option?._id ?? option?.id}
              disabled={option?.disabled}
              onSelect={(event) => {
                event.preventDefault();
                handleMenuItemClick(option);
              }}
              className={cn(
                "flex cursor-pointer items-center gap-2 rounded-[6px] px-3 py-2 outline-none",
                "data-[highlighted]:bg-[var(--action-hover)]",
                "data-[disabled]:pointer-events-none data-[disabled]:opacity-50",
                option?.className,
              )}
            >
              {option?.icon && (
                <span className="inline-flex text-gold-700">{option.icon}</span>
              )}
              <CustomTypography
                variant="textSm"
                component="div"
                className="text-gold-700"
              >
                {option?.title}
              </CustomTypography>
            </DropdownMenu.Item>
          ))}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};
