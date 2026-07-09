"use client";

import React, { type ReactNode } from "react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { cn } from "@utils";
import ChevronDownIcon from "../../icons/ChevronDownIcon";

interface TableActionProps {
  children: ReactNode;
  selectButtonProps?: React.ButtonHTMLAttributes<HTMLButtonElement>;
  menuProps?: React.HTMLAttributes<HTMLDivElement>;
  placeholder?: string;
  buttonStyles?: React.CSSProperties;
  iconStyles?: React.CSSProperties;
}

export function TableAction({
  children,
  menuProps,
  selectButtonProps,
  placeholder,
  buttonStyles,
  iconStyles,
}: TableActionProps) {
  const { className: buttonClassName, ...restButtonProps } =
    selectButtonProps ?? {};
  const { className: menuClassName, ...restMenuProps } = menuProps ?? {};

  return (
    <div>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild>
          <button
            type="button"
            style={buttonStyles}
            className={cn(
              "flex items-center justify-center gap-1 rounded-[6px] border border-[#D0D5DD] px-[7px] py-[6px] text-[1.4rem] text-primary transition-colors hover:bg-[var(--action-hover)] focus-visible:outline-none",
              buttonClassName,
            )}
            {...restButtonProps}
          >
            {placeholder || "select"}
            <ChevronDownIcon
              className="h-[1.6rem] w-[1.6rem] text-primary"
              style={iconStyles}
            />
          </button>
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content
            align="start"
            sideOffset={4}
            className={cn(
              "z-50 min-w-[12rem] rounded-card border border-divider bg-surface p-1 shadow-lg",
              menuClassName,
            )}
            {...restMenuProps}
          >
            {children}
          </DropdownMenu.Content>
        </DropdownMenu.Portal>
      </DropdownMenu.Root>
    </div>
  );
}
