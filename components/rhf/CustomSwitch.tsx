"use client";

import React, { ReactNode } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { cn } from "@utils";

interface CustomSwitchProps {
  name: string;
  disabled?: boolean;
  label?: string;
  labelPlacement?: "start" | "end";
  onChange?: (value: boolean) => void;
  helperText?: ReactNode;
  className?: string;
}

export default function CustomSwitch({
  name,
  disabled,
  label,
  labelPlacement = "end",
  onChange,
  helperText = "",
  className,
}: CustomSwitchProps) {
  const { control } = useFormContext();

  return (
    <>
      <Controller
        name={name}
        control={control}
        render={({ field }) => {
          const checked = field.value ?? false;
          return (
            <label
              className={cn(
                "inline-flex items-center gap-2",
                labelPlacement === "start" && "flex-row-reverse",
                disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer",
                className,
              )}
            >
              <button
                type="button"
                role="switch"
                aria-checked={checked}
                disabled={disabled}
                onClick={() => {
                  const next = !checked;
                  field.onChange(next);
                  onChange?.(next);
                }}
                className={cn(
                  "relative inline-flex h-[18px] w-[36px] shrink-0 items-center rounded-full transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400",
                  "bg-neutral-300 aria-checked:bg-primary",
                )}
              >
                <span
                  className={cn(
                    "inline-block h-[13px] w-[13px] transform rounded-full bg-white shadow transition-transform",
                    checked ? "translate-x-[20px]" : "translate-x-[3px]",
                  )}
                />
              </button>
              {label && (
                <span className="text-[1.4rem] text-foreground">{label}</span>
              )}
            </label>
          );
        }}
      />
      {helperText && helperText}
    </>
  );
}
