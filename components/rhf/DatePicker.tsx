"use client";

import type { JSX } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { cn } from "@utils";
import { CustomLabel } from "../custom-label";

// ----------------------------------------------------------------------
interface DatePickerInterFace {
  name: string;
  label?: string;
  required?: boolean;
  yearOnly?: boolean;
  monthOnly?: boolean;
  monthYearOnly?: boolean;
  dateOnly?: boolean;
  fullWidth?: boolean;
  size?: "small" | "medium";
  onChangeHandler?: (date: string | null) => void;
  disabled?: boolean;
  minDate?: string | Date | null;
  maxDate?: string | Date | null;
  /** Kept for caller compatibility (not wired to the native input). */
  shouldDisableMonth?: (month: unknown) => boolean;
  shouldDisableDate?: (date: unknown) => boolean;
  [key: string]: unknown;
}

const controlBase =
  "w-full rounded-lg border border-divider bg-surface px-3 py-2 text-[1.4rem] text-foreground placeholder:text-ink-200 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-gold-400 disabled:opacity-50 disabled:pointer-events-none";
const controlError =
  "border-error focus:border-error focus:ring-oxblood-300";

const toInputString = (value: string | Date | null | undefined): string => {
  if (!value) return "";
  if (typeof value === "string") return value;
  return value.toISOString().slice(0, 10);
};

export default function RHFDatePicker({
  name,
  label,
  required = false,
  yearOnly = false,
  monthOnly = false,
  monthYearOnly = false,
  disabled = false,
  minDate,
  maxDate,
  onChangeHandler,
}: DatePickerInterFace): JSX.Element {
  const { control } = useFormContext();

  let type: "date" | "month" | "number" = "date";
  if (monthOnly || monthYearOnly) {
    type = "month";
  } else if (yearOnly) {
    type = "number";
  }

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <div className="flex flex-col gap-1.5 w-full">
          {label && (
            <CustomLabel label={label} required={required} error={error} />
          )}
          <input
            type={type}
            disabled={disabled}
            min={type === "number" ? 1900 : toInputString(minDate) || undefined}
            max={
              type === "number"
                ? 9999
                : toInputString(maxDate) || undefined
            }
            placeholder={yearOnly ? "YYYY" : undefined}
            value={field.value ?? ""}
            onChange={(e) => {
              const val = e.target.value || null;
              field.onChange(val);
              onChangeHandler?.(val);
            }}
            onBlur={field.onBlur}
            name={field.name}
            ref={field.ref}
            className={cn(controlBase, error && controlError)}
          />
          {error?.message && (
            <p className="text-[1.2rem] text-error">{String(error.message)}</p>
          )}
        </div>
      )}
    />
  );
}
