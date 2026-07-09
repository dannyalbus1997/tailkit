"use client";

import React, { ReactNode, useEffect, useMemo, useRef, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";
import { cn } from "@utils";
import { CustomLabel } from "../custom-label";
import ChevronDownIcon from "../icons/ChevronDownIcon";

interface SearchableSelectProps {
  name: string;
  label?: string;
  options: any[];
  required?: boolean;
  noOptionsText?: string;
  placeholder?: string;
  freeSolo?: boolean;
  endAdornment?: ReactNode;
  startAdornment?: ReactNode;
  disabled?: boolean;
  className?: string;
  onChangeHandler?: (
    event: any,
    newValue: any,
    onChange: (value: any) => void,
  ) => void;
  isOptionEqualToValue?: (option: any, newValue: any) => boolean;
  getOptionLabel?: (option: any) => string;
  groupBy?: (option: any) => string;
  size?: "small" | "medium";
}

export default function SearchableSelect({
  name,
  label,
  options,
  required = false,
  noOptionsText = "Nothing in the List",
  placeholder,
  freeSolo = false,
  endAdornment,
  startAdornment,
  disabled = false,
  className,
  onChangeHandler,
  isOptionEqualToValue = (option, newValue) => option?._id === newValue?._id,
  getOptionLabel = (option) =>
    typeof option === "string"
      ? option?.replaceAll?.("_", " ")
      : option?.label ?? "",
  groupBy,
}: SearchableSelectProps) {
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
      render={({ field: { onChange, value }, fieldState: { error } }) => {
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

        const select = (option: any, e?: any) => {
          onChangeHandler?.(e, option, onChange);
          onChange(option);
          setQuery("");
          setOpen(false);
        };

        const displayValue = open
          ? query
          : value
            ? String(getOptionLabel(value) ?? "")
            : "";

        return (
          <div className="flex flex-col gap-1.5 w-full" ref={containerRef}>
            {label && (
              <CustomLabel label={label} required={required} error={error} />
            )}
            <div className="relative">
              {startAdornment && (
                <span className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 flex items-center text-muted">
                  {startAdornment}
                </span>
              )}
              <input
                id={name}
                type="text"
                disabled={disabled}
                placeholder={placeholder}
                value={displayValue}
                onFocus={() => setOpen(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setOpen(true);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && freeSolo && query) {
                    e.preventDefault();
                    select(query);
                  }
                }}
                className={cn(
                  "w-full rounded-lg border border-divider bg-surface px-3 py-2 text-[1.4rem] text-foreground placeholder:text-ink-200 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-gold-400 disabled:opacity-50 disabled:pointer-events-none",
                  startAdornment && "pl-10",
                  "pr-10",
                  error &&
                    "border-error focus:border-error focus:ring-oxblood-300",
                  className,
                )}
              />
              <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 flex items-center text-muted">
                {endAdornment ?? (
                  <ChevronDownIcon className="h-[1.8rem] w-[1.8rem]" />
                )}
              </span>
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
                          const selected =
                            value && isOptionEqualToValue(option, value);
                          return (
                            <button
                              type="button"
                              key={option?._id ?? option?.id ?? index}
                              onClick={(e) => select(option, e)}
                              className={cn(
                                "flex w-full items-center px-3 py-2 text-left text-[1.4rem] text-foreground transition-colors hover:bg-[var(--action-hover)]",
                                selected && "bg-[var(--action-selected)]",
                              )}
                            >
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
