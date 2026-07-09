"use client";

import React, { ReactNode } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { cn } from "@utils";
import { CustomLabel } from "../custom-label";

interface Option {
  value: string | number | boolean;
  label: string | ReactNode;
  text?: string;
}

interface RHFRadioGroupProps {
  name: string;
  options: Option[];
  label?: string;
  row?: boolean;
  disabled?: boolean;
  required?: boolean;
  className?: string;
}

export default function RHFRadioGroup({
  name,
  options,
  label,
  row = true,
  disabled = false,
  required = false,
  className,
}: RHFRadioGroupProps) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      defaultValue={options[0]?.value ?? ""}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <div className="flex flex-col gap-1.5">
          {label && (
            <CustomLabel label={label} required={required} error={error} />
          )}
          <div
            className={cn(
              "flex gap-4",
              row ? "flex-row flex-wrap" : "flex-col",
              className,
            )}
          >
            {options.map(({ value: optValue, label: optLabel, text }) => (
              <label
                key={String(optValue)}
                className={cn(
                  "flex items-start gap-2",
                  disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
                )}
              >
                <input
                  type="radio"
                  name={name}
                  disabled={disabled}
                  checked={String(value) === String(optValue)}
                  onChange={() => {
                    if (optValue === true || String(optValue) === "true")
                      onChange(true);
                    else if (optValue === false || String(optValue) === "false")
                      onChange(false);
                    else onChange(optValue);
                  }}
                  className="accent-primary mt-0.5 h-4 w-4"
                />
                <div className="flex flex-col items-start gap-0.5">
                  <span className="text-[1.6rem] text-foreground">
                    {optLabel}
                  </span>
                  {text && (
                    <span className="text-[1.3rem] font-semibold text-muted">
                      {text}
                    </span>
                  )}
                </div>
              </label>
            ))}
          </div>
          {error?.message && (
            <p className="text-[1.2rem] text-error">{error.message}</p>
          )}
        </div>
      )}
    />
  );
}
