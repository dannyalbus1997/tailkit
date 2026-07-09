"use client";

import React, { useRef, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { cn } from "@utils";
import { CustomLabel } from "../custom-label";
import EyeIcon from "../icons/EyeIcon";
import EyeOffIcon from "../icons/EyeOffIcon";

interface RHFTextFieldProps
  extends Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "name" | "type" | "onBlur"
  > {
  name: string;
  type?: "text" | "password" | "email" | "number" | "color";
  readOnly?: boolean;
  StartIcon?: React.ReactNode;
  EndIcon?: React.ReactNode;
  label?: string;
  fullWidth?: boolean;
  rules?: Record<string, unknown>;
  required?: boolean;
  onBlurHandler?: (value: any) => void;
  className?: string;
}

export default function RHFTextField({
  name,
  type = "text",
  readOnly = false,
  StartIcon,
  EndIcon,
  label,
  fullWidth = true,
  rules,
  required = false,
  onBlurHandler,
  className,
  defaultValue,
  ...other
}: RHFTextFieldProps) {
  const { control } = useFormContext();
  const [showPassword, setShowPassword] = useState<boolean>(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const isPassword = type === "password" && !EndIcon;

  const resolvedType = isPassword ? (showPassword ? "text" : "password") : type;

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      defaultValue={(defaultValue as string) || ""}
      render={({ field, fieldState: { error } }) => (
        <div
          className={cn(
            "flex flex-col gap-1.5",
            fullWidth ? "w-full" : "w-auto",
          )}
        >
          {label && (
            <CustomLabel label={label} required={required} error={error} />
          )}
          <div className="relative flex items-center">
            {StartIcon && (
              <span className="pointer-events-none absolute left-3 flex items-center text-muted">
                {StartIcon}
              </span>
            )}
            <input
              {...field}
              {...other}
              ref={inputRef}
              type={resolvedType}
              readOnly={readOnly}
              value={field?.value ?? ""}
              onChange={field?.onChange}
              onBlur={(e) => {
                const domVal =
                  inputRef.current?.value ??
                  (e.target as HTMLInputElement).value ??
                  "";
                if (domVal !== String(field.value ?? "")) {
                  field.onChange(domVal);
                }
                onBlurHandler?.(field.value);
                field?.onBlur?.();
              }}
              onInput={(e: React.FormEvent<HTMLInputElement>) => {
                const val = (e.target as HTMLInputElement).value;
                if (val !== String(field.value ?? "")) {
                  field.onChange(val);
                }
              }}
              className={cn(
                "w-full rounded-lg border border-divider bg-surface px-3 py-2 text-[1.4rem] text-foreground placeholder:text-ink-200 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-gold-400 disabled:opacity-50 disabled:pointer-events-none",
                StartIcon && "pl-10",
                (EndIcon || isPassword) && "pr-10",
                error &&
                  "border-error focus:border-error focus:ring-oxblood-300",
                className,
              )}
            />
            {isPassword ? (
              <button
                type="button"
                aria-label="toggle password visibility"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-3 flex items-center text-muted transition-colors hover:text-foreground"
              >
                {showPassword ? (
                  <EyeIcon className="h-[1.8rem] w-[1.8rem]" />
                ) : (
                  <EyeOffIcon className="h-[1.8rem] w-[1.8rem]" />
                )}
              </button>
            ) : (
              EndIcon && (
                <span className="absolute right-3 flex items-center text-muted">
                  {EndIcon}
                </span>
              )
            )}
          </div>
          {error?.message && (
            <p className="text-[1.2rem] text-error">{error.message}</p>
          )}
        </div>
      )}
    />
  );
}
