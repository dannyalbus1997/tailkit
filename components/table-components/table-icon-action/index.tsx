"use client";

import React, { type ReactNode, type JSX } from "react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { cn } from "@utils";
import { IconButton } from "../../buttons";

interface TableIconActionProps {
  children: ReactNode;
  selectButtonProps?: React.ButtonHTMLAttributes<HTMLButtonElement>;
  menuProps?: React.HTMLAttributes<HTMLDivElement>;
  icon?: ReactNode | JSX.Element;
  disabled?: boolean;
}

export function TableIconActions({
  children,
  menuProps,
  selectButtonProps,
  icon,
  disabled,
}: TableIconActionProps): JSX.Element {
  const { className: menuClassName, ...restMenuProps } = menuProps ?? {};

  return (
    <div>
      <DropdownMenu.Root>
        <DropdownMenu.Trigger asChild>
          <IconButton
            icon={icon}
            disabled={disabled}
            {...selectButtonProps}
          />
        </DropdownMenu.Trigger>
        <DropdownMenu.Portal>
          <DropdownMenu.Content
            align="end"
            sideOffset={4}
            className={cn(
              "z-50 min-w-[12rem] rounded-card border border-divider bg-surface p-1 text-[1.4rem] shadow-lg [&>*]:pr-[40px]",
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
