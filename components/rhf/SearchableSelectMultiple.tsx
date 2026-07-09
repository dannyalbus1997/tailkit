"use client";

import React, { ReactNode, useEffect, useRef, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { cn } from "@utils";
import { CustomLabel } from "../custom-label";
import { ChipStatus } from "../chips";
import ChevronDownIcon from "../icons/ChevronDownIcon";

interface SearchableSelectMultipleProps {
  name: string;
  label?: string;
  options: any[];
  required?: boolean;
  noOptionsText?: string;
  limitTags?: number;
  placeholder?: string;
  freeSolo?: boolean;
  endAdornment?: ReactNode;
  disabled?: boolean;
  className?: string;
  onChangeHandler?: (
    event: any,
    newValue: any,
    onChange: (value: any) => void,
  ) => void;
  onBlurHandler?: (
    event: any,
    newValue: any,
    onChange: (value: any) => void,
  ) => void;
  isOptionEqualToValue?: (option: any, newValue: any) => boolean;
  getOptionLabel?: (option: any) => string;
  groupBy?: (option: any) => string;
  size?: "small" | "medium";
}

export default function SearchableSelectMultiple({
  name,
  label,
  options,
  required = false,
  noOptionsText = "Nothing in the List",
  placeholder,
  limitTags = 1,
  freeSolo = false,
  endAdornment,
  disabled = false,
  className,
  onChangeHandler,
  onBlurHandler,
  isOptionEqualToValue = (option, newValue) => option?._id === newValue?._id,
  getOptionLabel = (option) =>
    typeof option === "string" ? option?.replaceAll?.("_", " ") : option?.label ?? "",
  groupBy,
}: SearchableSelectMultipleProps) {
  const { control } = useFormContext();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  return (
    <Controller
      name={name}
      control={control}
      defaultValue={[]}
      render={({ field: { onChange, value }, fieldState: { error } }) => {
        const selectedValues: any[] = Array.isArray(value) ? value : [];

        const filtered = (options ?? []).filter((option) =>
          String(getOptionLabel(option) ?? "")
            .toLowerCase()
            .includes(query.toLowerCase()),
        );

        const grouped = groupBy
          ? filtered.reduce<Record<string, any[]>>((acc, option) => {
              const key = groupBy(option) ?? "";
              (acc[key] ||= []).push(option);
              return acc;
            }, {})
          : { "": filtered };

        const isSelected = (option: any) =>
          selectedValues.some((v) => isOptionEqualToValue(option, v));

        const toggle = (option: any, e?: any) => {
          const next = isSelected(option)
            ? selectedValues.filter((v) => !isOptionEqualToValue(option, v))
            : [...selectedValues, option];
          onChangeHandler?.(e, next, onChange);
          onChange(next);
        };

        const removeAt = (index: number) => {
          const next = selectedValues.filter((_, i) => i !== index);
          onChange(next);
        };

        return (
          <div className="flex flex-col gap-1.5 w-full" ref={containerRef}>
            {label && (
              <CustomLabel label={label} required={required} error={error} />
            )}
            <div className="relative">
              <div
                className={cn(
                  "flex w-full flex-wrap items-center gap-[0.35rem] rounded-lg border border-divider bg-surface px-3 py-2 transition-colors focus-within:border-primary focus-within:ring-2 focus-within:ring-gold-400",
                  disabled && "opacity-50 pointer-events-none",
                  error &&
                    "border-error focus-within:border-error focus-within:ring-oxblood-300",
                  className,
                )}
              >
                {selectedValues.slice(0, limitTags).map((option, index) => (
                  <span
                    key={option?._id ?? option?.id ?? index}
                    className="inline-flex items-center gap-1"
                  >
                    <ChipStatus
                      label={getOptionLabel(option)}
                      shape="rounded"
                      type="inherit"
                      size="small"
                    />
                    <button
                      type="button"
                      aria-label="remove"
                      onClick={() => removeAt(index)}
                      className="text-muted transition-colors hover:text-error"
                    >
                      &times;
                    </button>
                  </span>
                ))}
                {selectedValues.length > limitTags && (
                  <ChipStatus
                    label={`+${selectedValues.length - limitTags}`}
                    shape="rounded"
                    type="inherit"
                    size="small"
                  />
                )}
                <input
                  id={name}
                  type="text"
                  disabled={disabled}
                  placeholder={selectedValues.length === 0 ? placeholder : ""}
                  value={query}
                  onFocus={() => setOpen(true)}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setOpen(true);
                  }}
                  onBlur={(e) => onBlurHandler?.(e, selectedValues, onChange)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && freeSolo && query) {
                      e.preventDefault();
                      toggle(query, e);
                      setQuery("");
                    }
                  }}
                  className="min-w-[6rem] flex-1 bg-transparent text-[1.4rem] text-foreground placeholder:text-ink-200 focus:outline-none"
                />
                <span className="pointer-events-none ml-auto flex items-center text-muted">
                  {endAdornment ?? (
                    <ChevronDownIcon className="h-[1.8rem] w-[1.8rem]" />
                  )}
                </span>
              </div>
              {open && (
                <div className="absolute z-50 mt-1 w-full rounded-lg border border-divider bg-surface shadow-lg max-h-60 overflow-auto">
                  {filtered.length === 0 ? (
                    <p className="px-3 py-2 text-[1.3rem] text-muted">
                      {noOptionsText}
                    </p>
                  ) : (
                    Object.entries(grouped).map(([groupKey, groupOptions]) => (
                      <div key={groupKey || "default"}>
                        {groupKey && (
                          <p className="px-3 pt-2 pb-1 text-[1.1rem] font-semibold uppercase text-muted">
                            {groupKey}
                          </p>
                        )}
                        {groupOptions.map((option, index) => {
                          const selected = isSelected(option);
                          return (
                            <button
                              type="button"
                              key={option?._id ?? option?.id ?? index}
                              onClick={(e) => toggle(option, e)}
                              className={cn(
                                "flex w-full items-center gap-2 px-3 py-2 text-left text-[1.4rem] text-foreground transition-colors hover:bg-[var(--action-hover)]",
                                selected && "bg-[var(--action-selected)]",
                              )}
                            >
                              <input
                                type="checkbox"
                                readOnly
                                checked={selected}
                                className="accent-primary h-4 w-4"
                              />
                              {getOptionLabel(option)}
                            </button>
                          );
                        })}
                      </div>
                    ))
                  )}
                </div>
              )}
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
