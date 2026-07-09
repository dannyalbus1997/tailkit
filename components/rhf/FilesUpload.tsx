"use client";

import type { ReactNode } from "react";
import React, { useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { cn } from "@utils";
import { CustomLabel } from "../custom-label";
import { CustomTypography } from "../custom-typography";
import UploadFolderIcon from "../icons/UploadFolderIcon";
import DeleteIcon from "../icons/DeleteIcon";

interface FilesUploadProps {
  name: string;
  accept?: string;
  limit?: number;
  icons?: ReactNode;
  labelText?: string;
  subLabelText?: string;
  label?: string;
  required?: boolean;
}

export default function FilesUpload({
  name,
  accept = "image/*,video/*,application/pdf",
  limit = 3,
  icons = <UploadFolderIcon className="text-primary" />,
  labelText = "Drag and drop files here, or click to select files",
  subLabelText,
  label,
  required = false,
}: FilesUploadProps) {
  const { control, watch } = useFormContext();
  const selectedFiles: File[] = Array.isArray(watch(name)) ? watch(name) : [];

  const [isDragging, setIsDragging] = useState(false);
  const [currentPreview, setCurrentPreview] = useState<File | null>(null);
  const [objectURLs, setObjectURLs] = useState<Map<File, string>>(new Map());
  const objectURLsRef = React.useRef<Map<File, string>>(new Map());

  const handleFileChange = (
    event: React.ChangeEvent<HTMLInputElement>,
    onChange: (value: File[]) => void,
  ) => {
    const files = event.target.files ? Array.from(event.target.files) : [];
    const updatedFiles = [...selectedFiles, ...files].slice(0, limit);
    onChange(updatedFiles);
    if (!currentPreview && updatedFiles.length > 0) {
      setCurrentPreview(updatedFiles[0]);
    }
  };

  const handleDrop = (
    event: React.DragEvent<HTMLDivElement>,
    onChange: (value: File[]) => void,
  ) => {
    event.preventDefault();
    setIsDragging(false);
    const files = Array.from(event.dataTransfer.files);
    const updatedFiles = [...selectedFiles, ...files].slice(0, limit);
    onChange(updatedFiles);
    if (!currentPreview && updatedFiles.length > 0) {
      setCurrentPreview(updatedFiles[0]);
    }
  };

  const handleRemoveFile = (
    index: number,
    onChange: (value: File[]) => void,
  ) => {
    const updatedFiles = selectedFiles.filter((_, i) => i !== index);
    onChange(updatedFiles);
    if (currentPreview === selectedFiles[index]) {
      setCurrentPreview(updatedFiles[0] || null);
    }
  };

  const renderPreview = (file: File & { preview?: string }) => {
    if (file.preview) return file.preview;
    if (
      file instanceof File &&
      (file.type.startsWith("image/") || file.type.startsWith("video/"))
    ) {
      if (!objectURLs.has(file)) {
        const url = URL.createObjectURL(file);
        setObjectURLs((prev) => new Map(prev).set(file, url));
        return url;
      }
      return objectURLs.get(file) || "";
    }
    return "";
  };

  React.useEffect(() => {
    objectURLsRef.current = objectURLs;
  }, [objectURLs]);

  React.useEffect(() => {
    const currentFiles = new Set(selectedFiles);
    const urlsToCleanup: string[] = [];
    objectURLsRef.current.forEach((url, file) => {
      if (!currentFiles.has(file)) {
        urlsToCleanup.push(url);
        objectURLsRef.current.delete(file);
      }
    });
    urlsToCleanup.forEach((url) => URL.revokeObjectURL(url));
  }, [selectedFiles]);

  React.useEffect(() => {
    const urls = objectURLsRef.current;
    return () => {
      urls.forEach((url) => URL.revokeObjectURL(url));
      urls.clear();
    };
  }, []);

  return (
    <Controller
      name={name}
      control={control}
      render={({ field: { onChange }, fieldState: { error } }) => (
        <div className="flex w-full flex-col gap-1.5">
          {label && (
            <CustomLabel label={label} required={required} error={error} />
          )}
          <div
            className={cn(
              "cursor-pointer rounded-card border-2 border-dashed border-primary p-4 text-center transition-colors",
              isDragging ? "bg-gold-50" : "bg-surface",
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
                multiple
                className="hidden"
                id={name}
                onChange={(e) => handleFileChange(e, onChange)}
              />
              <div className="flex flex-col items-center gap-1">
                {icons}
                <CustomTypography
                  variant="textSmMedium"
                  className="mt-2 text-muted"
                >
                  {labelText}
                </CustomTypography>
                {subLabelText && (
                  <CustomTypography variant="textXs" className="text-ink-400">
                    {subLabelText}
                  </CustomTypography>
                )}
              </div>
            </label>
          </div>

          {error?.message && (
            <p className="text-[1.2rem] text-error">{String(error.message)}</p>
          )}

          {currentPreview && (
            <div className="mt-4">
              {currentPreview.type.startsWith("image/") && (
                // eslint-disable-next-line @next/next/no-img-element
                <img
                  src={renderPreview(currentPreview)}
                  alt={currentPreview.name}
                  className="mb-2 max-h-[300px] max-w-full rounded-lg"
                />
              )}
              {currentPreview.type.startsWith("video/") && (
                <video
                  controls
                  src={renderPreview(currentPreview) || ""}
                  className="mb-2 max-h-[300px] max-w-full rounded-lg"
                />
              )}
            </div>
          )}

          {selectedFiles.length > 0 && (
            <div className="flex gap-2 overflow-x-auto">
              {selectedFiles.map((file, index) => (
                <div key={index} className="relative shrink-0">
                  {file.type.startsWith("image/") ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={renderPreview(file)}
                      alt={file.name}
                      onClick={() => setCurrentPreview(file)}
                      className={cn(
                        "h-[100px] w-[100px] cursor-pointer rounded object-cover",
                        file === currentPreview && "ring-2 ring-primary",
                      )}
                    />
                  ) : file.type.startsWith("video/") ? (
                    <video
                      src={renderPreview(file)}
                      onClick={() => setCurrentPreview(file)}
                      className={cn(
                        "h-[100px] w-[100px] cursor-pointer rounded object-cover",
                        file === currentPreview && "ring-2 ring-primary",
                      )}
                    />
                  ) : (
                    <div
                      onClick={() => setCurrentPreview(file)}
                      className={cn(
                        "flex h-[100px] w-[100px] cursor-pointer items-center justify-center rounded bg-neutral-200",
                        file === currentPreview && "ring-2 ring-primary",
                      )}
                    >
                      <CustomTypography variant="textXs">File</CustomTypography>
                    </div>
                  )}
                  <button
                    type="button"
                    aria-label="delete"
                    onClick={() => handleRemoveFile(index, onChange)}
                    className="absolute bottom-1 right-1 rounded bg-black/50 p-0.5 text-white"
                  >
                    <DeleteIcon className="h-[16px] w-[16px] text-white" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    />
  );
}
