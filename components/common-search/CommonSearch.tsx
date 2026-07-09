"use client";

import React, { useCallback, useRef } from "react";
import { cn } from "@utils";
import type { SearchPropsI } from "./interface";
import SearchIcon from "../icons/SearchIcon";

type CombinedProps = SearchPropsI &
  Omit<
    React.InputHTMLAttributes<HTMLInputElement>,
    "size" | "value" | "onChange"
  >;

const CommonSearch = ({
  label = "Search",
  width,
  setSearchBy = () => {},
  size,
  endIconPosition = "end",
  startIconPosition = "start",
  backgroundColor,
  startAdornment = false,
  endAdornment = false,
  minWidth = 240,
  value,
  onChange,
  placeholder,
  className,
  debounceMs = 1000,
  ...rest
}: CombinedProps) => {
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const debouncedSearch = useCallback(
    (val: string) => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      timeoutRef.current = setTimeout(() => {
        setSearchBy(val);
      }, debounceMs);
    },
    [setSearchBy, debounceMs],
  );

  const handleChangeSearch = (event: React.ChangeEvent<HTMLInputElement>) => {
    onChange?.(event);
    debouncedSearch(event.target.value);
  };

  return (
    <div
      className={cn(
        "inline-flex w-full items-center gap-2 rounded-lg border border-neutral-300 bg-background px-3 sm:w-auto",
        size === "medium" ? "h-[42px]" : "h-[40px]",
        className,
      )}
      style={{ width, minWidth, backgroundColor }}
    >
      {startAdornment && (
        <SearchIcon
          className="h-[20px] w-[20px] shrink-0 text-muted"
          aria-hidden
        />
      )}
      <input
        type="text"
        placeholder={placeholder ?? label}
        autoComplete="off"
        value={value}
        onChange={handleChangeSearch}
        className="h-full w-full min-w-0 border-none bg-transparent text-[1.6rem] text-foreground outline-none placeholder:text-[1.6rem] placeholder:text-muted"
        {...rest}
      />
      {endAdornment && (
        <SearchIcon
          className="h-[20px] w-[20px] shrink-0 text-muted"
          aria-hidden
        />
      )}
    </div>
  );
};

export default CommonSearch;
