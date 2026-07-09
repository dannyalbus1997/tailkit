"use client";

import type { JSX } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { CustomTypography } from "../custom-typography";

type StaticDatePickerLandscapeProps = {
  name: string;
  label?: string;
  footer?: boolean;
  [key: string]: unknown;
};

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const parseDate = (value: unknown): Date | null => {
  if (!value) return null;
  const d = new Date(value as string | number | Date);
  return Number.isNaN(d.getTime()) ? null : d;
};

export default function StaticDatePickerLandscape({
  name,
}: StaticDatePickerLandscapeProps): JSX.Element {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field }) => {
        const date = parseDate(field.value);
        const day = date ? date.getDate() : "--";
        const month = date ? MONTHS[date.getMonth()] : "Select Date";
        const year = date ? date.getFullYear() : "";

        return (
          <div className="flex w-full flex-col items-center gap-2 rounded-card border border-divider bg-surface p-6">
            <div className="flex items-baseline gap-3">
              <span className="rounded-lg px-4 py-3 text-foreground shadow-md">
                <CustomTypography variant="lgMedium">{day}</CustomTypography>
              </span>
              <span className="rounded-lg px-4 py-3 text-foreground">
                <CustomTypography variant="mdMedium">{month}</CustomTypography>
              </span>
            </div>
            {year && (
              <CustomTypography variant="textMd" className="text-muted">
                {year}
              </CustomTypography>
            )}
          </div>
        );
      }}
    />
  );
}
