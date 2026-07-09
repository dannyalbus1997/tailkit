"use client";

import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import { cn } from "@utils";
import { CustomLabel } from "../custom-label";

interface RhfCheckboxProps {
  name: string;
  required?: boolean;
  disabled?: boolean;
  label?: string | React.ReactNode;
  onChangeHandler?: (e: any, value: boolean) => void;
  showErrorMessage?: boolean;
  className?: string;
}

export default function RhfCheckbox({
  name,
  required,
  label,
  disabled,
  onChangeHandler,
  showErrorMessage = false,
  className,
}: RhfCheckboxProps) {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <div className="flex flex-col gap-1">
          <label
            className={cn(
              "flex items-center gap-2",
              disabled ? "cursor-not-allowed" : "cursor-pointer",
              className,
            )}
          >
            <input
              type="checkbox"
              disabled={disabled}
              checked={field?.value ?? false}
              onChange={(e) => {
                const value = e.target.checked;
                field.onChange(value);
                onChangeHandler?.(e, value);
              }}
              onBlur={field.onBlur}
              name={field.name}
              ref={field.ref}
              className="accent-primary h-4 w-4 disabled:opacity-50"
            />
            {label && (
              <CustomLabel label={label} required={required} error={error} />
            )}
          </label>
          {showErrorMessage && error?.message && (
            <p className="text-[1.2rem] text-error">{error.message}</p>
          )}
        </div>
      )}
    />
  );
}
