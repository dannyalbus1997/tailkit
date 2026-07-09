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
import ChevronDownIcon from "../icons/ChevronDownIcon";

interface SearchableSelectAsyncProps {
  name: string;
  label?: string;
  apiQuery: any;
  queryKey?: string;
  debounceTime?: number;
  required?: boolean;
  getOptionLabel?: (option: any) => string;
  transformOptions?: (options: any[]) => any[];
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
  renderOption?: (option: any) => JSX.Element | ReactNode;
  size?: "small" | "medium";
  customOnChangeHandler?: any;
  disabled?: boolean;
  getOptionDisabled?: (option: any) => boolean;
  triggerOnOpen?: boolean;
  className?: string;
}

export default function SearchableSelectAsync({
  name,
  label,
  apiQuery,
  queryKey = "search",
  debounceTime = 500,
  required = false,
  getOptionLabel = (option: any) => option?.name,
  transformOptions,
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
  customOnChangeHandler = undefined,
  disabled = false,
  getOptionDisabled,
  triggerOnOpen = true,
  className,
}: SearchableSelectAsyncProps) {
  const { control } = useFormContext();
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const [trigger, { data, isLoading, isFetching }]: any = apiQuery;

  const getOptionsArray = (responseData: any): any[] => {
    if (Array.isArray(responseData)) return responseData;
    if (
      responseData?.data?.records &&
      Array.isArray(responseData.data.records)
    ) {
      return responseData.data.records;
    }
    if (responseData?.records && Array.isArray(responseData.records)) {
      return responseData.records;
    }
    return [];
  };

  const optionsArray = getOptionsArray(data);
  const options = transformOptions
    ? transformOptions(optionsArray)
    : optionsArray;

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
      render={({ field: { onChange, value }, fieldState: { error } }) => {
        const grouped = groupBy
          ? options.reduce<Record<string, any[]>>((acc, option) => {
              const key = groupBy(option) ?? "";
              (acc[key] ||= []).push(option);
              return acc;
            }, {})
          : { "": options };

        const select = (option: any, e?: any) => {
          if (customOnChangeHandler) {
            customOnChangeHandler(e, option, onChange);
          } else {
            onChangeHandler?.(e, option, onChange);
            onChange(option);
          }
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
              <input
                id={name}
                type="text"
                disabled={disabled}
                placeholder={placeholder}
                value={displayValue}
                onFocus={() => {
                  setOpen(true);
                  if (triggerOnOpen) trigger({ params: { ...externalParams } });
                }}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setOpen(true);
                  triggerWithDebounce(e.target.value);
                }}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && freeSolo && query) {
                    e.preventDefault();
                    select(query);
                  }
                }}
                className={cn(
                  "w-full rounded-lg border border-divider bg-surface px-3 py-2 pr-10 text-[1.4rem] text-foreground placeholder:text-ink-200 transition-colors focus:border-primary focus:outline-none focus:ring-2 focus:ring-gold-400 disabled:opacity-50 disabled:pointer-events-none",
                  error &&
                    "border-error focus:border-error focus:ring-oxblood-300",
                  className,
                )}
              />
              <span className="absolute right-3 top-1/2 -translate-y-1/2 flex items-center text-muted">
                {loading ? (
                  <span className="h-[1.6rem] w-[1.6rem] animate-spin rounded-full border-2 border-neutral-300 border-t-primary" />
                ) : (
                  endAdornment ?? (
                    <ChevronDownIcon className="h-[1.8rem] w-[1.8rem]" />
                  )
                )}
              </span>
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
                          const optionDisabled = getOptionDisabled?.(option);
                          return (
                            <button
                              type="button"
                              key={option?._id ?? option?.id ?? index}
                              disabled={optionDisabled}
                              onClick={(e) => select(option, e)}
                              className={cn(
                                "flex w-full items-center px-3 py-2 text-left text-[1.4rem] text-foreground transition-colors hover:bg-[var(--action-hover)] disabled:opacity-50 disabled:pointer-events-none",
                                selected && "bg-[var(--action-selected)]",
                              )}
                            >
                              {renderOption
                                ? renderOption(option)
                                : getOptionLabel(option)}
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
