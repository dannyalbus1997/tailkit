"use client";

import type { JSX } from "react";
import dynamic from "next/dynamic";
import { useFormContext, Controller } from "react-hook-form";
import "react-quill-new/dist/quill.snow.css";
import { cn } from "@utils";
import { CustomLabel } from "../custom-label";

const ReactQuill = dynamic(() => import("react-quill-new"), {
  ssr: false,
  loading: () => (
    <div className="h-40 w-full animate-pulse rounded-lg border border-divider bg-neutral-200" />
  ),
});

interface RHFEditorProps {
  name: string;
  label?: string;
  required?: boolean;
  disabled?: boolean;
  placeholder?: string;
  allowAttachments?: boolean;
  [key: string]: unknown;
}

export default function RHFEditor({
  name,
  label,
  required = false,
  disabled = false,
  placeholder,
}: RHFEditorProps): JSX.Element {
  const { control } = useFormContext();

  return (
    <Controller
      name={name}
      control={control}
      render={({ field, fieldState: { error } }) => (
        <div className="flex w-full flex-col gap-1.5">
          {label && (
            <CustomLabel label={label} required={required} error={error} />
          )}
          <div
            className={cn(
              "relative rounded-lg [&_.ql-toolbar]:rounded-t-lg [&_.ql-container]:rounded-b-lg [&_.ql-toolbar]:border-divider [&_.ql-container]:border-divider [&_.ql-editor]:text-[1.4rem] [&_.ql-editor]:min-h-[120px]",
              error && "[&_.ql-toolbar]:border-error [&_.ql-container]:border-error",
            )}
          >
            <ReactQuill
              theme="snow"
              id={`${name}-editor`}
              value={field.value ?? ""}
              onChange={field.onChange}
              readOnly={disabled}
              placeholder={placeholder}
            />
          </div>
          {error?.message && (
            <p className="text-[1.2rem] text-error">{String(error.message)}</p>
          )}
        </div>
      )}
    />
  );
}
