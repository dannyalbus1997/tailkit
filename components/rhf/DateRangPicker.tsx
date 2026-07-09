"use client";

import type { JSX } from "react";
import { useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { DateRange, type Range, type RangeKeyDict } from "react-date-range";
import "react-date-range/dist/styles.css";
import "react-date-range/dist/theme/default.css";
import { cn } from "@utils";
import { CustomLabel } from "../custom-label";
import { Button } from "../buttons";
import DateRangeIcon from "../icons/DateRangeIcon";

interface DateRangePickerProps {
  name: string;
  label: string;
  required?: boolean;
  size?: "small" | "medium";
  fullWidth?: boolean;
  selectionRange?: Range;
  hasSubmitButton?: boolean;
  disableSubmitButton?: boolean;
  handleSubmitButton?: () => void;
  cancelBtnEffect?: () => void;
  placeholder?: string;
  disabled?: boolean;
  [key: string]: unknown;
}

export const DATE_FORMAT = {
  UI: "MM/DD/YYYY",
  API: "YYYY-MM-DD",
};

const controlBase =
  "flex w-full items-center gap-2 rounded-lg border border-divider bg-surface px-3 py-2 text-[1.4rem] text-foreground transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-gold-400";
const controlError = "border-error focus-within:ring-oxblood-300";

const formatDate = (d: Date | null | undefined): string => {
  if (!d) return "";
  const date = new Date(d);
  if (Number.isNaN(date.getTime())) return "";
  const dd = String(date.getDate()).padStart(2, "0");
  const mm = String(date.getMonth() + 1).padStart(2, "0");
  const yyyy = date.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
};

export default function RHFDateRangePicker(
  props: DateRangePickerProps,
): JSX.Element {
  const {
    name,
    label,
    required = false,
    selectionRange = {
      startDate: new Date(),
      endDate: new Date(),
      key: "selection",
    },
    hasSubmitButton = false,
    disableSubmitButton = false,
    handleSubmitButton,
    placeholder = "Select Date Range",
    cancelBtnEffect,
    disabled = false,
  } = props;

  const { control, setValue } = useFormContext();
  const [open, setOpen] = useState(false);

  const handleClear = () => {
    setValue(name, { startDate: null, endDate: null, key: "selection" });
    handleSubmitButton?.();
    cancelBtnEffect?.();
  };

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const value = (field.value ?? {}) as Range;
        const { startDate, endDate } = value;
        const displayValue =
          startDate && endDate
            ? `${formatDate(startDate)} - ${formatDate(endDate)}`
            : "";

        return (
          <div className="relative flex w-full flex-col gap-1.5">
            {label && (
              <CustomLabel label={label} required={required} error={error} />
            )}
            <div className={cn(controlBase, error && controlError)}>
              <input
                readOnly
                disabled={disabled}
                value={displayValue}
                placeholder={placeholder}
                onClick={() => !disabled && setOpen(true)}
                className="w-full cursor-pointer bg-transparent text-foreground placeholder:text-ink-200 focus:outline-none"
              />
              {displayValue && (
                <button
                  type="button"
                  aria-label="Clear date range"
                  onClick={handleClear}
                  className="text-muted transition-colors hover:text-foreground"
                >
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    className="h-[20px] w-[20px]"
                  >
                    <path
                      d="M18 6 6 18M6 6l12 12"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              )}
              <button
                type="button"
                aria-label="Open date range"
                onClick={() => !disabled && setOpen((o) => !o)}
                className="text-muted transition-colors hover:text-foreground"
              >
                <DateRangeIcon />
              </button>
            </div>

            {open && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setOpen(false)}
                />
                <div className="absolute top-full z-50 mt-1 overflow-hidden rounded-card border border-divider bg-surface shadow-lg">
                  <DateRange
                    editableDateInputs
                    moveRangeOnFirstSelection={false}
                    ranges={[
                      startDate || endDate
                        ? { startDate, endDate, key: "selection" }
                        : selectionRange,
                    ]}
                    onChange={(item: RangeKeyDict) => {
                      setValue(name, item.selection);
                    }}
                  />
                  {hasSubmitButton && (
                    <div className="mb-4 px-4 text-right">
                      <Button
                        variant="contained"
                        disabled={disableSubmitButton}
                        onClick={() => {
                          handleSubmitButton?.();
                          setOpen(false);
                        }}
                      >
                        Submit
                      </Button>
                    </div>
                  )}
                </div>
              </>
            )}
            {error?.message && (
              <p className="text-[1.2rem] text-error">
                {String(error.message)}
              </p>
            )}
          </div>
        );
      }}
    />
  );
}
