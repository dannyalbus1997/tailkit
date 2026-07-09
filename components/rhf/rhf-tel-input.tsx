"use client";

import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";
import { cn } from "@utils";
import { CustomLabel } from "../custom-label";

interface RHFTelInputProps {
  name: string;
  outerLabel?: string;
  readOnly?: boolean;
  required?: boolean;
  country?: string;
  className?: string;
  [key: string]: any;
}

export function RHFTelInput({
  name,
  outerLabel,
  readOnly = false,
  required = false,
  country = "gb",
  className,
  ...other
}: RHFTelInputProps): React.JSX.Element {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const isError = Boolean(error);
        return (
          <div className="relative flex w-full flex-col gap-1.5">
            {outerLabel && (
              <CustomLabel label={outerLabel} required={required} error={error} />
            )}
            <div
              className={cn(
                "w-full [&_.react-tel-input]:w-full [&_.react-tel-input_.form-control]:h-auto [&_.react-tel-input_.form-control]:w-full [&_.react-tel-input_.form-control]:rounded-lg [&_.react-tel-input_.form-control]:border [&_.react-tel-input_.form-control]:border-divider [&_.react-tel-input_.form-control]:bg-surface [&_.react-tel-input_.form-control]:py-2 [&_.react-tel-input_.form-control]:text-[1.4rem] [&_.react-tel-input_.form-control]:text-foreground [&_.react-tel-input_.flag-dropdown]:border-divider [&_.react-tel-input_.flag-dropdown]:bg-surface [&_.react-tel-input_.selected-flag:hover]:bg-transparent [&_.react-tel-input_.selected-flag.open]:bg-transparent",
                isError &&
                  "[&_.react-tel-input_.form-control]:border-error [&_.react-tel-input_.flag-dropdown]:border-error",
                className,
              )}
            >
              <PhoneInput
                country={country}
                value={field.value || ""}
                onChange={(value) => field.onChange(value)}
                disabled={readOnly}
                inputProps={{
                  required,
                  name,
                }}
                specialLabel=""
                {...other}
              />
            </div>
            {error?.message && (
              <p className="text-[1.2rem] text-error">{error.message}</p>
            )}
          </div>
        );
      }}
    />
  );
}
