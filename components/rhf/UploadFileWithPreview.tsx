"use client";

import type { JSX } from "react";
import React, { useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { cn } from "@utils";
import { CustomLabel } from "../custom-label";
import { CustomTypography } from "../custom-typography";
import UploadFolderIcon from "../icons/UploadFolderIcon";

interface UploadSingleFileWithPreviewProps {
  name: string;
  label?: string;
  supportedFormats?: string;
  showUploadButton?: boolean;
  showIcon?: boolean;
  required?: boolean;
  dragText?: string;
  dragTextColor?: string;
  accept?: string | Record<string, string[]>;
  buttonVariant?: boolean;
  upLoadFileIcon?: JSX.Element;
  disabled?: boolean;
  previewImage?: string;
  maxFileSize?: number;
  onBlurHandler?: (file: File | null) => void;
  otherTitle?: React.ReactNode;
  [key: string]: unknown;
}

const acceptToString = (
  accept?: string | Record<string, string[]>,
): string | undefined => {
  if (!accept) return undefined;
  if (typeof accept === "string") return accept;
  return Object.entries(accept)
    .flatMap(([mime, exts]) => [mime, ...exts])
    .join(",");
};

const resolvePreview = (value: unknown): string => {
  if (!value) return "";
  if (typeof value === "string") return value;
  if (value instanceof File && value.type.startsWith("image/")) {
    return URL.createObjectURL(value);
  }
  return "";
};

export default function UploadSingleFileWithPreview({
  name,
  label,
  supportedFormats,
  required = false,
  dragText = "Drag and drop file here, or click to select a file",
  accept,
  upLoadFileIcon = <UploadFolderIcon className="text-primary" />,
  disabled = false,
  previewImage,
  onBlurHandler,
  otherTitle,
}: UploadSingleFileWithPreviewProps): JSX.Element {
  const { control } = useFormContext();
  const [isDragging, setIsDragging] = useState(false);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => {
        const hasError = Boolean(error) && !field.value;
        const preview = resolvePreview(field.value) || previewImage || "";

        const setFile = (file: File | null) => {
          field.onChange(file);
          onBlurHandler?.(file);
        };

        return (
          <div className="flex w-full flex-col gap-1.5">
            <div className="flex items-center justify-between">
              {label && (
                <CustomLabel label={label} required={required} error={error} />
              )}
              {otherTitle}
            </div>
            <div
              className={cn(
                "cursor-pointer rounded-card border-2 border-dashed border-divider p-4 text-center transition-colors",
                isDragging ? "bg-gold-50" : "bg-surface",
                hasError && "border-error",
                disabled && "pointer-events-none opacity-50",
              )}
              onDragOver={(e) => {
                e.preventDefault();
                setIsDragging(true);
              }}
              onDragLeave={() => setIsDragging(false)}
              onDrop={(e) => {
                e.preventDefault();
                setIsDragging(false);
                const file = e.dataTransfer.files?.[0] ?? null;
                if (file) setFile(file);
              }}
            >
              <label htmlFor={name} className="block cursor-pointer">
                <input
                  type="file"
                  id={name}
                  accept={acceptToString(accept)}
                  disabled={disabled}
                  className="hidden"
                  onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                />
                {preview ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={preview}
                    alt="preview"
                    className="mx-auto max-h-[220px] max-w-full rounded-lg object-contain"
                  />
                ) : (
                  <div className="flex flex-col items-center gap-1">
                    {upLoadFileIcon}
                    <CustomTypography
                      variant="textSmMedium"
                      className="mt-2 text-muted"
                    >
                      {dragText}
                    </CustomTypography>
                    {supportedFormats && (
                      <CustomTypography
                        variant="textXs"
                        className="text-ink-400"
                      >
                        {supportedFormats}
                      </CustomTypography>
                    )}
                  </div>
                )}
              </label>
            </div>
            {error?.message && (
              <p className="text-[1.2rem] text-error">
                {String(error.message)}
              </p>
            )}
          </div>
        );
      }}
    />
  );
}
