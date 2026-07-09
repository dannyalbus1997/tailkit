"use client";

import React, { useState, useMemo, useEffect, type ChangeEvent } from "react";
import { cn } from "@utils";
import SearchIcon from "../../icons/SearchIcon";

interface TableHeaderProps {
  onSearch: (value: string) => void;
  position?: "start" | "end";
}

/** Minimal debounce replacing lodash's `debounce`. */
function debounce<A extends unknown[]>(fn: (...args: A) => void, wait: number) {
  let timer: ReturnType<typeof setTimeout> | undefined;
  const debounced = (...args: A) => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
  debounced.cancel = () => {
    if (timer) clearTimeout(timer);
  };
  return debounced;
}

const TableHeader: React.FC<TableHeaderProps> = ({
  onSearch,
  position = "start",
}) => {
  const [inputValue, setInputValue] = useState("");

  const debouncedSearch = useMemo(
    () => debounce((value: string) => onSearch(value), 300),
    [onSearch],
  );

  useEffect(() => () => debouncedSearch.cancel(), [debouncedSearch]);

  const handleInputChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { value } = event.target;
    setInputValue(value);
    debouncedSearch(value);
  };

  return (
    <div
      className={cn(
        "mb-6 flex h-[30px] w-full max-w-full items-center gap-4 pt-2 sm:max-w-[280px]",
        position === "start" ? "justify-start" : "justify-end",
      )}
    >
      <div className="flex h-10 w-full min-w-[240px] items-center gap-2 rounded-[6px] border border-primary bg-transparent px-3">
        {position === "start" && (
          <SearchIcon className="h-[2rem] w-[2rem] text-muted" />
        )}
        <input
          type="text"
          value={inputValue}
          onChange={handleInputChange}
          placeholder="Search"
          autoComplete="off"
          className="h-full w-full bg-transparent text-[1.6rem] text-foreground outline-none placeholder:text-[1.6rem] placeholder:text-muted"
        />
        {position === "end" && (
          <SearchIcon className="h-[2rem] w-[2rem] text-muted" />
        )}
      </div>
    </div>
  );
};

export default TableHeader;
