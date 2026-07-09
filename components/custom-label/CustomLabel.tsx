import React from "react";
import { cn } from "@utils";
import { CustomTypography } from "../custom-typography";

export interface CustomLabelProps {
  label?: React.ReactNode;
  required?: boolean;
  /** Truthy when the associated field has a validation error. */
  error?: unknown;
  className?: string;
}

const CustomLabel = ({ label, required, error, className }: CustomLabelProps) => {
  return (
    <CustomTypography
      variant="textXsMedium"
      className={cn(error ? "text-error" : "text-muted", className)}
    >
      {label}
      {required && <span className="text-error"> *</span>}
    </CustomTypography>
  );
};

export default CustomLabel;
