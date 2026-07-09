"use client";

import React from "react";
import { Controller, useFormContext } from "react-hook-form";
import { cn } from "@utils";
import { CustomLabel } from "../custom-label";
import ChevronDownIcon from "../icons/ChevronDownIcon";

type SelectOption = string | { label: string; value: string };

interface RHFSelectProps
  extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, "name"> {
  name: string;
  outerLabel?: string;
  placeholder?: string;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  options?: SelectOption[];
  required?: boolean;
  className?: string;
}

const RHFSelect: React.FC<RHFSelectProps> = ({
  name,
  outerLabel,
  placeholder = "Select Option",
  startIcon,
  endIcon,
  options = [],
  required = false,
  className,
  disabled,
  ...other
}) => {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <div className="flex flex-col gap-1.5 w-full">
          {outerLabel && (
            <CustomLabel label={outerLabel} required={required} error={error} />
          )}
          <div className="relative flex items-center">
            {startIcon && (
              <span className="pointer-events-none absolute left-3 flex items-center text-muted">
                {startIcon}
              </span>
            )}
            <select
              {...field}
              {...other}
              disabled={disabled}
              value={field.value ? field.value : ""}
              className={cn(
                "w-full appearance-none rounded-lg border border-divider bg-surface px-3 py-2 text-[1.4rem] text-foreground transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-gold-400 disabled:opacity-50 disabled:pointer-events-none",
                !field.value && "text-ink-200",
                startIcon && "pl-10",
                "pr-10",
                error &&
                  "border-error focus:border-error focus:ring-oxblood-300",
                className,
              )}
            >
              <option disabled value="">
                {placeholder}
              </option>
              {options.map((option) =>
                typeof option === "string" ? (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ) : (
                  <option key={option.value} value={option.value}>
                    {option.label}
                  </option>
                ),
              )}
            </select>
            <span className="pointer-events-none absolute right-3 flex items-center text-muted">
              {endIcon ?? <ChevronDownIcon className="h-[1.8rem] w-[1.8rem]" />}
            </span>
          </div>
          {error?.message && (
            <p className="text-[1.2rem] text-error">{error.message}</p>
          )}
        </div>
      )}
    />
  );
};

export default RHFSelect;
