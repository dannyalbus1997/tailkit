"use client";

import type { JSX, ReactNode } from "react";
import { useFormContext, Controller } from "react-hook-form";
import { CustomLabel } from "../custom-label";
import { CustomTypography } from "../custom-typography";

interface TimePickerProps {
  name: string;
  label?: string;
  required?: boolean;
  placeholder?: string;
  endAdornment?: ReactNode;
  onChangeHandler?: (value: string | null) => void;
  size?: "small" | "medium";
  [key: string]: unknown;
}

const parseTimeParts = (value: unknown): [string, string, string] => {
  let date: Date;
  if (value && typeof value === "string" && /^\d{2}:\d{2}/.test(value)) {
    date = new Date(`1970-01-01T${value}`);
  } else if (value) {
    date = new Date(value as string | number | Date);
  } else {
    date = new Date();
  }
  if (Number.isNaN(date.getTime())) date = new Date();

  let hours = date.getHours();
  const minutes = date.getMinutes();
  const period = hours >= 12 ? "PM" : "AM";
  hours = hours % 12 || 12;
  return [
    String(hours).padStart(2, "0"),
    String(minutes).padStart(2, "0"),
    period,
  ];
};

export default function ReusableTimePicker({
  name,
  label,
  required = false,
}: TimePickerProps): JSX.Element {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const [hours, minutes, period] = parseTimeParts(field.value);

        return (
          <div className="flex flex-col gap-1.5 w-full">
            {label && (
              <CustomLabel label={label} required={required} error={error} />
            )}
            <div className="flex w-full items-center justify-center gap-2 rounded-card border border-divider bg-surface py-4">
              <span className="rounded-lg px-4 py-3 text-foreground shadow-md">
                <CustomTypography variant="mdMedium">{hours}</CustomTypography>
              </span>
              <CustomTypography variant="md" className="text-muted">
                :
              </CustomTypography>
              <span className="rounded-lg px-4 py-3 text-foreground">
                <CustomTypography variant="mdMedium">
                  {minutes}
                </CustomTypography>
              </span>
              <span className="rounded-lg px-4 py-3 text-muted">
                <CustomTypography variant="mdMedium">{period}</CustomTypography>
              </span>
            </div>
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
