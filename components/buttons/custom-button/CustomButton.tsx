"use client";

import React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@utils";

export const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 rounded-[10px] text-[1.4rem] font-normal tracking-[-0.02em] whitespace-nowrap select-none transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-gold-400 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        contained:
          "text-white shadow-[inset_0px_1px_0px_1px_rgba(255,255,255,0.12)]",
        outlined: "border bg-transparent",
        text: "bg-transparent",
      },
      color: {
        primary: "",
        secondary: "",
        info: "",
        success: "",
        warning: "",
        error: "",
      },
      size: {
        small: "min-h-[36px] px-[10px] py-[8px]",
        medium: "min-h-[40px] px-[12px] py-[8px]",
        large: "min-h-[40px] px-[14px] py-[12px]",
      },
      fullWidth: { true: "w-full", false: "" },
      capitalize: { true: "capitalize", false: "normal-case" },
    },
    compoundVariants: [
      // contained
      { variant: "contained", color: "primary", class: "bg-gold-500 hover:bg-gold-600" },
      { variant: "contained", color: "secondary", class: "bg-signal-500 hover:bg-signal-600" },
      { variant: "contained", color: "info", class: "bg-signal-500 hover:bg-signal-600" },
      { variant: "contained", color: "success", class: "bg-sage-500 hover:bg-sage-600" },
      { variant: "contained", color: "warning", class: "bg-warning-500 hover:bg-warning-600" },
      { variant: "contained", color: "error", class: "bg-oxblood-500 hover:bg-oxblood-600" },
      // outlined
      { variant: "outlined", color: "primary", class: "border-gold-500 text-gold-700 hover:bg-gold-50" },
      { variant: "outlined", color: "secondary", class: "border-signal-500 text-signal-700 hover:bg-signal-50" },
      { variant: "outlined", color: "info", class: "border-signal-500 text-signal-700 hover:bg-signal-50" },
      { variant: "outlined", color: "success", class: "border-sage-500 text-sage-700 hover:bg-sage-50" },
      { variant: "outlined", color: "warning", class: "border-warning-500 text-warning-700 hover:bg-warning-50" },
      { variant: "outlined", color: "error", class: "border-oxblood-500 text-oxblood-700 hover:bg-oxblood-50" },
      // text
      { variant: "text", color: "primary", class: "text-gold-700 hover:bg-gold-50" },
      { variant: "text", color: "secondary", class: "text-signal-700 hover:bg-signal-50" },
      { variant: "text", color: "info", class: "text-signal-700 hover:bg-signal-50" },
      { variant: "text", color: "success", class: "text-sage-700 hover:bg-sage-50" },
      { variant: "text", color: "warning", class: "text-warning-700 hover:bg-warning-50" },
      { variant: "text", color: "error", class: "text-oxblood-700 hover:bg-oxblood-50" },
    ],
    defaultVariants: {
      variant: "contained",
      color: "primary",
      size: "medium",
      fullWidth: false,
      capitalize: false,
    },
  },
);

export interface ButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "color">,
    VariantProps<typeof buttonVariants> {
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  loading?: boolean;
  /** Optional node shown in place of the default spinner while loading. */
  loadingIndicator?: React.ReactNode;
}

const Spinner = () => (
  <svg
    className="h-[1.6rem] w-[1.6rem] animate-spin"
    viewBox="0 0 24 24"
    fill="none"
    aria-hidden="true"
  >
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
    <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
  </svg>
);

const Button = ({
  variant,
  color,
  size,
  fullWidth,
  capitalize,
  className,
  children,
  startIcon,
  endIcon,
  loading = false,
  loadingIndicator,
  disabled,
  type = "button",
  ...rest
}: ButtonProps) => {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      className={cn(
        buttonVariants({ variant, color, size, fullWidth, capitalize }),
        className,
      )}
      {...rest}
    >
      {loading ? (loadingIndicator ?? <Spinner />) : startIcon}
      {children}
      {!loading && endIcon}
    </button>
  );
};

export default Button;
