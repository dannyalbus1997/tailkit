"use client";

import React from "react";
import * as DropdownMenu from "@radix-ui/react-dropdown-menu";
import { cn } from "@utils";
import { CustomTypography } from "../../custom-typography";
import FilterLinesIcon from "../../icons/FilterLinesIcon";
import type {
  TableColumnFilterPropsI,
  TableColumnI,
} from "./TableColumnFilter.interface";
import { tableColumnFilterStyles } from "./TableColumnFilter.styles";
import { useTableColumnFilter } from "./useTableColumnFilter";

interface CheckboxRowProps {
  label: string;
  checked: boolean;
  disabled?: boolean;
  onChange: (checked: boolean) => void;
}

const CheckboxRow = ({ label, checked, disabled, onChange }: CheckboxRowProps) => (
  <label className="flex flex-1 cursor-pointer items-center gap-2">
    <input
      type="checkbox"
      className="h-4 w-4 accent-[var(--color-primary,currentColor)]"
      checked={checked}
      disabled={disabled}
      onChange={(e) => onChange(e.target.checked)}
    />
    <CustomTypography variant="textSm">{label}</CustomTypography>
  </label>
);

export const TableColumnFilter: React.FC<TableColumnFilterPropsI> = (props) => {
  const {
    columns = [],
    icon,
    disabled = false,
    menuProps,
    iconButtonStyles,
    showAllLabel = "Show All Columns",
    resetAllLabel = "Reset All",
    permanentColumns = [],
  } = props;

  const {
    open,
    setOpen,
    visibleColumns,
    allColumnsVisible,
    handleColumnToggle,
    handleShowAll,
    handleResetAll,
  } = useTableColumnFilter(props);

  const { className: menuClassName, ...restMenuProps } = menuProps ?? {};

  return (
    <DropdownMenu.Root open={open} onOpenChange={setOpen}>
      <DropdownMenu.Trigger asChild disabled={disabled}>
        <div
          style={iconButtonStyles}
          className={cn(
            "inline-flex",
            disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
          )}
        >
          {icon || <FilterLinesIcon className="text-primary" />}
        </div>
      </DropdownMenu.Trigger>
      <DropdownMenu.Portal>
        <DropdownMenu.Content
          align="end"
          sideOffset={4}
          className={cn(tableColumnFilterStyles.menuPaper, menuClassName)}
          {...restMenuProps}
        >
          <div className={tableColumnFilterStyles.headerContainer}>
            <div className="flex w-full items-center justify-between gap-2">
              <div className="flex-1">
                <CheckboxRow
                  label={showAllLabel}
                  checked={allColumnsVisible}
                  onChange={(checked) =>
                    checked ? handleShowAll() : handleResetAll()
                  }
                />
              </div>
              <div
                className={tableColumnFilterStyles.resetLink}
                onClick={handleResetAll}
              >
                <CustomTypography variant="textSm" className="text-primary">
                  {resetAllLabel}
                </CustomTypography>
              </div>
            </div>
          </div>
          {columns.map((column: TableColumnI) => {
            const isVisible = visibleColumns.includes(column.id);
            const isPermanent = permanentColumns.includes(column.id);
            return (
              <div
                key={column.id}
                className={cn(
                  tableColumnFilterStyles.checkboxContainer,
                  isPermanent ? "cursor-not-allowed" : "cursor-default",
                )}
              >
                <CheckboxRow
                  label={column.header}
                  checked={isVisible}
                  disabled={isPermanent}
                  onChange={(checked) => handleColumnToggle(column.id, checked)}
                />
              </div>
            );
          })}
        </DropdownMenu.Content>
      </DropdownMenu.Portal>
    </DropdownMenu.Root>
  );
};

export default TableColumnFilter;
