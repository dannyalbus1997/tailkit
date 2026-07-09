"use client";

import React, { useEffect } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { cn } from "@utils";
import { CustomLabel } from "../custom-label";

interface Option {
  label: string;
  value: string | number;
  checked?: boolean;
  disabled?: boolean;
}

interface RHFMultiCheckboxProps {
  md?: number;
  required?: boolean;
  label?: string;
  name: string;
  options: Option[];
  className?: string;
}

export default function RHFMultiCheckbox({
  md = 6,
  required,
  label,
  name,
  options,
  className,
}: RHFMultiCheckboxProps) {
  const { control, setValue, getValues } = useFormContext();

  const columns = Math.max(1, Math.round(12 / md));

  useEffect(() => {
    if (options.length === 0 || typeof options[0]?.checked === "undefined") {
      return;
    }
    const currentValues: (string | number)[] = getValues(name) || [];
    const initialSelected: (string | number)[] = options
      .filter((option) => option.checked)
      .map((option) => option.value);
    const updatedValues = Array.from(
      new Set([...currentValues, ...initialSelected]),
    );
    setValue(name, updatedValues, { shouldValidate: true });
  }, [options, getValues, name, setValue]);

  return (
    <Controller
      name={name}
      control={control}
      defaultValue={[]}
      render={({ field, fieldState: { error } }) => {
        const onSelected = (option: Option): (string | number)[] => {
          const selectedValues: (string | number)[] = Array.isArray(field?.value)
            ? field.value
            : [];
          if (selectedValues.includes(option.value)) {
            return selectedValues.filter((value) => value !== option.value);
          }
          return [...selectedValues, option.value];
        };

        return (
          <div className={cn("flex flex-col gap-1.5 w-full", className)}>
            {label && (
              <CustomLabel label={label} required={required} error={error} />
            )}
            <div
              className="grid grid-cols-1 gap-2"
              style={{
                gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))`,
              }}
            >
              {options.map((option) => {
                const checked =
                  Array.isArray(field?.value) &&
                  field.value.includes(option.value);
                return (
                  <label
                    key={option.value}
                    className={cn(
                      "flex items-center gap-2",
                      option.disabled
                        ? "cursor-not-allowed opacity-50"
                        : "cursor-pointer",
                    )}
                  >
                    <input
                      type="checkbox"
                      checked={checked}
                      disabled={option.disabled}
                      onChange={() => field?.onChange(onSelected(option))}
                      className="accent-primary h-4 w-4"
                    />
                    <span className="text-[1.4rem] text-foreground">
                      {option.label}
                    </span>
                  </label>
                );
              })}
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
