"use client";

import type { JSX } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { cn } from "@utils";
import { CustomLabel } from "../custom-label";

interface TimePickerProps {
  name: string;
  label?: string;
  required?: boolean;
  size?: "small" | "medium";
  fullWidth?: boolean;
  openOnMount?: boolean;
  hasDefaultValue?: boolean;
  onChangeHandler?: (date: string | null) => void;
  disabled?: boolean;
  [key: string]: unknown;
}

const controlBase =
  "w-full rounded-lg border border-divider bg-surface px-3 py-2 text-[1.4rem] text-foreground placeholder:text-ink-200 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-gold-400 disabled:opacity-50 disabled:pointer-events-none";
const controlError =
  "border-error focus:border-error focus:ring-oxblood-300";

export default function RHFDateTimePicker({
  name,
  label,
  required = false,
  disabled = false,
  onChangeHandler,
}: TimePickerProps): JSX.Element {
  const { control } = useFormContext();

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
            type="datetime-local"
            disabled={disabled}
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
