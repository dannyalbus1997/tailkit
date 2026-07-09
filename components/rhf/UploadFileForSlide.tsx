"use client";

import React, { useEffect, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { cn } from "@utils";
import { CustomLabel } from "../custom-label";
import { CustomTypography } from "../custom-typography";
import UploadFolderIcon from "../icons/UploadFolderIcon";
import DeleteIcon from "../icons/DeleteIcon";

interface UploadFileForSlideProps {
  name: string;
  accept?: string;
  labelText?: string;
  subLabelText?: string;
  label?: string;
  required?: boolean;
}

export default function UploadFileForSlide({
  name,
  accept = "image/*,video/*,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-excel",
  labelText = "Drag and drop files here, or click to select files",
  subLabelText,
  label,
  required = false,
}: UploadFileForSlideProps) {
  const { control, watch } = useFormContext();
  const selectedFile: File | null = watch(name) || null;

  const [isDragging, setIsDragging] = useState(false);
  const [currentPreview, setCurrentPreview] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    onChange: (value: File | null) => void,
  ) => {
    const file = event.target.files ? event.target.files[0] : null;
    if (file) {
      onChange(file);
      setCurrentPreview(file);
      setUploadProgress(0);
    }
  };

  const handleDrop = (
    event: React.DragEvent<HTMLDivElement>,
    onChange: (value: File | null) => void,
  ) => {
    event.preventDefault();
    setIsDragging(false);
    const file = event.dataTransfer.files[0];
    if (file) {
      onChange(file);
      setCurrentPreview(file);
      setUploadProgress(0);
    }
  };

  const handleRemoveFile = (onChange: (value: File | null) => void) => {
    onChange(null);
    setCurrentPreview(null);
    setUploadProgress(0);
  };

  useEffect(() => {
    if (selectedFile instanceof File) {
      setCurrentPreview(selectedFile);
    }
  }, [selectedFile]);

  useEffect(() => {
    if (currentPreview) {
      setUploadProgress(0);
      const interval = setInterval(() => {
        setUploadProgress((prev) => {
          if (prev >= 100) {
            clearInterval(interval);
            return 100;
          }
          const increment = Math.random() * 15 + 5;
          return Math.min(prev + increment, 100);
        });
      }, 200);
      return () => clearInterval(interval);
    }
    setUploadProgress(0);
    return undefined;
  }, [currentPreview]);

  const fileFormat = (() => {
    if (!currentPreview) return "PNG";
    const ext = currentPreview.name.split(".").pop()?.toUpperCase();
    if (currentPreview.type.includes("pdf")) return "PDF";
    if (currentPreview.type.includes("png")) return "PNG";
    if (
      currentPreview.type.includes("jpeg") ||
      currentPreview.type.includes("jpg")
    )
      return "JPG";
    return ext || "FILE";
  })();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange }, fieldState: { error } }) => (
        <div className="w-full">
          {label && (
            <CustomLabel label={label} required={required} error={error} />
          )}

          <div
            className={cn(
              "cursor-pointer rounded-card border border-dashed border-primary p-4 text-center transition-colors",
              isDragging ? "bg-neutral-100" : "bg-surface",
              (currentPreview || selectedFile) && "mb-4",
            )}
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={(e) => handleDrop(e, onChange)}
          >
            <label htmlFor={name} className="block cursor-pointer">
              <input
                type="file"
                accept={accept}
                className="hidden"
                id={name}
                onChange={(e) => handleFileChange(e, onChange)}
              />
              <div className="flex flex-col items-center gap-1">
                <UploadFolderIcon className="text-primary" />
                <CustomTypography
                  variant="textSm"
                  className="mt-2 text-muted"
                >
                  {labelText}
                </CustomTypography>
                {subLabelText && (
                  <CustomTypography variant="textXs" className="text-muted">
                    {subLabelText}
                  </CustomTypography>
                )}
              </div>
            </label>
          </div>

          {error?.message && (
            <p className="text-[1.2rem] text-error">{String(error.message)}</p>
          )}

          {(currentPreview || selectedFile) && (
            <div className="relative flex min-h-[83px] w-full items-center gap-2.5 rounded-card border border-divider p-[11px_16px]">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg bg-neutral-100">
                <UploadFolderIcon className="h-6 w-6 text-primary" />
              </div>

              <div className="flex min-w-0 flex-1 flex-col justify-center gap-1">
                <CustomTypography
                  variant="textMdMedium"
                  className="truncate text-foreground"
                >
                  {currentPreview?.name || "Document 1"}
                </CustomTypography>
                <CustomTypography variant="textXs" className="text-muted">
                  File Format: {fileFormat} File Size:{" "}
                  {currentPreview
                    ? (currentPreview.size / (1024 * 1024)).toFixed(2) + "MB"
                    : "12MB"}
                </CustomTypography>
              </div>

              <button
                type="button"
                aria-label="delete"
                onClick={() => handleRemoveFile(onChange)}
                className="ml-auto shrink-0 text-error"
              >
                <DeleteIcon className="h-5 w-5 text-error" />
              </button>

              <div className="absolute bottom-[11px] left-4 right-4 h-1">
                <div className="h-1 w-full overflow-hidden rounded-sm bg-neutral-200">
                  <div
                    className="h-full rounded-sm bg-primary transition-[width] duration-200"
                    style={{ width: `${uploadProgress}%` }}
                  />
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    />
  );
}
