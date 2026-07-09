"use client";

import React, {
  JSX,
  ReactNode,
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { Controller, useFormContext } from "react-hook-form";
import { cn } from "@utils";
import { CustomLabel } from "../custom-label";
import { ChipStatus } from "../chips";
import ChevronDownIcon from "../icons/ChevronDownIcon";

interface SearchableSelectAsyncMultipleProps {
  name: string;
  label?: string;
  apiQuery: any;
  queryKey?: string;
  debounceTime?: number;
  required?: boolean;
  limitTags?: number;
  getOptionLabel?: (option: any) => string;
  placeholder?: string;
  noOptionsText?: string;
  externalParams?: Record<string, any>;
  freeSolo?: boolean;
  endAdornment?: ReactNode;
  onChangeHandler?: (
    event: any,
    newValue: any,
    onChange: (value: any) => void,
  ) => void;
  isOptionEqualToValue?: (option: any, newValue: any) => boolean;
  groupBy?: (option: any) => string;
  renderOption?: (option: any, state: { selected: boolean }) => JSX.Element | ReactNode;
  size?: "small" | "medium";
  transformResponse?: (response: any) => any;
  EndIcon?: ReactNode;
  startIcon?: ReactNode;
  hasCheckbox?: boolean;
  disabled?: boolean;
  className?: string;
}

export default function SearchableSelectAsyncMultiple({
  name,
  label,
  apiQuery,
  queryKey = "search",
  debounceTime = 500,
  required = false,
  limitTags = 3,
  getOptionLabel = (option: any) => option?.name,
  placeholder,
  noOptionsText = "Nothing in the List",
  externalParams = {},
  freeSolo = false,
  endAdornment,
  onChangeHandler,
  isOptionEqualToValue = (option: any, newValue: any) =>
    option?._id === newValue?._id,
  groupBy,
  renderOption,
  transformResponse = (res: any) => (Array.isArray(res) ? res : []),
  EndIcon,
  startIcon,
  hasCheckbox = false,
  disabled = false,
  className,
}: SearchableSelectAsyncMultipleProps) {
  const { control } = useFormContext();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [trigger, { data, isLoading, isFetching }]: any = apiQuery;

  const options = transformResponse(data) ?? [];
  const loading = isLoading || isFetching;

  const triggerWithDebounce = useCallback(
    (newInputValue: string) => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => {
        trigger({ params: { [queryKey]: newInputValue, ...externalParams } });
      }, debounceTime);
    },
    [queryKey, externalParams, debounceTime, trigger],
  );

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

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

        const grouped = groupBy
          ? options.reduce((acc: Record<string, any[]>, option: any) => {
              const key = groupBy(option) ?? "";
              (acc[key] ||= []).push(option);
              return acc;
            }, {})
          : { "": options };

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
          onChange(selectedValues.filter((_, i) => i !== index));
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
                {startIcon && (
                  <span className="flex items-center text-muted">{startIcon}</span>
                )}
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
                  onFocus={() => {
                    setOpen(true);
                    trigger({ params: { ...externalParams } });
                  }}
                  onChange={(e) => {
                    setQuery(e.target.value);
                    setOpen(true);
                    if (e.target.value.trim()) triggerWithDebounce(e.target.value);
                  }}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" && freeSolo && query) {
                      e.preventDefault();
                      toggle(query, e);
                      setQuery("");
                    }
                  }}
                  className="min-w-[6rem] flex-1 bg-transparent text-[1.4rem] text-foreground placeholder:text-ink-200 focus:outline-none"
                />
                <span className="ml-auto flex items-center text-muted">
                  {loading ? (
                    <span className="h-[1.6rem] w-[1.6rem] animate-spin rounded-full border-2 border-neutral-300 border-t-primary" />
                  ) : (
                    EndIcon ??
                    endAdornment ?? (
                      <ChevronDownIcon className="h-[1.8rem] w-[1.8rem]" />
                    )
                  )}
                </span>
              </div>
              {open && (
                <div className="absolute z-50 mt-1 w-full rounded-lg border border-divider bg-surface shadow-lg max-h-60 overflow-auto">
                  {loading ? (
                    <p className="px-3 py-2 text-[1.3rem] text-muted">
                      Loading...
                    </p>
                  ) : options.length === 0 ? (
                    <p className="px-3 py-2 text-[1.3rem] text-muted">
                      {noOptionsText}
                    </p>
                  ) : (
                    Object.entries(
                      grouped as Record<string, any[]>,
                    ).map(([groupKey, groupOptions]) => (
                      <div key={groupKey || "default"}>
                        {groupKey && (
                          <p className="px-3 pt-2 pb-1 text-[1.1rem] font-semibold uppercase text-muted">
                            {groupKey}
                          </p>
                        )}
                        {groupOptions.map((option: any, index: number) => {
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
                              {renderOption ? (
                                renderOption(option, { selected })
                              ) : (
                                <>
                                  {hasCheckbox && (
                                    <input
                                      type="checkbox"
                                      readOnly
                                      checked={selected}
                                      className="accent-primary h-4 w-4"
                                    />
                                  )}
                                  {getOptionLabel(option)}
                                </>
                              )}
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
