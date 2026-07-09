"use client";

import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import { cn } from "@utils";
import { CustomLabel } from "../custom-label";

interface RHFRadioButtonProps {
  name: string;
  label?: string;
  disabled?: boolean;
  required?: boolean;
  className?: string;
}

export default function RHFRadioButton({
  name,
  label,
  disabled = false,
  required = false,
  className,
}: RHFRadioButtonProps) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      defaultValue={false}
      render={({ field: { value, onChange }, fieldState: { error } }) => (
        <div className="flex flex-col gap-1.5">
          <label
            className={cn(
              "flex items-center gap-2",
              disabled ? "cursor-not-allowed" : "cursor-pointer",
              className,
            )}
          >
            <input
              type="radio"
              checked={Boolean(value)}
              disabled={disabled}
              onChange={(e) => onChange(e.target.checked)}
              className="accent-primary h-4 w-4"
            />
            {label && (
              <CustomLabel label={label} required={required} error={error} />
            )}
          </label>
          {error?.message && (
            <p className="text-[1.2rem] text-error">{error.message}</p>
          )}
        </div>
      )}
    />
  );
}
