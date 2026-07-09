"use client";

import React, { useCallback, useMemo } from "react";
import { cn } from "@utils";
import { IconButton } from "../buttons";
import ChevronLeftIcon from "../icons/ChevronLeftIcon";
import ChevronRightIcon from "../icons/ChevronRightIcon";
import { styles } from "./custom-pagination.styles";
import type { CustomPaginationProps } from "./custom-pagination.interface";

const PAGINATION = { CURRENT_PAGE: 1, PAGE_COUNT: 1, PAGE_LIMIT: 10 };

/** Builds a page list with `-1` markers standing in for ellipses. */
const buildPageItems = (current: number, total: number): number[] => {
  if (total <= 7) {
    return Array.from({ length: total }, (_, i) => i + 1);
  }
  const items: number[] = [1];
  const start = Math.max(2, current - 1);
  const end = Math.min(total - 1, current + 1);
  if (start > 2) items.push(-1);
  for (let p = start; p <= end; p++) items.push(p);
  if (end < total - 1) items.push(-1);
  items.push(total);
  return items;
};

const CustomPagination: React.FC<CustomPaginationProps> = (
  props: CustomPaginationProps,
) => {
  const {
    currentPage = PAGINATION.CURRENT_PAGE,
    totalPages = PAGINATION.PAGE_COUNT,
    onPageChange,
    limit = PAGINATION.PAGE_LIMIT,
    setPage,
    className,
    styles: styleOverrides,
  } = props;

  const handlePageChange = useCallback(
    (page: number) => {
      if (page < 1 || page > totalPages || page === currentPage) return;
      if (onPageChange) {
        onPageChange(page);
        return;
      }
      setPage?.((page - 1) * limit);
    },
    [onPageChange, limit, setPage, totalPages, currentPage],
  );

  const pageItems = useMemo(
    () => buildPageItems(currentPage, totalPages),
    [currentPage, totalPages],
  );

  return (
    <div className={cn(styles.currentPageBox, styleOverrides?.currentPageBox, className)}>
      <p className={cn(styles.currentPage, styleOverrides?.currentPage)}>
        Showing {currentPage} of {totalPages}
      </p>

      <div className={cn("ml-auto", styles.pagination, styleOverrides?.pagination)}>
        <IconButton
          size="small"
          aria-label="Previous page"
          disabled={currentPage <= 1}
          onClick={() => handlePageChange(currentPage - 1)}
          icon={<ChevronLeftIcon className="h-[1.6rem] w-[1.6rem]" />}
        />

        {pageItems.map((page, index) =>
          page === -1 ? (
            <span
              key={`ellipsis-${index}`}
              className="px-1 text-[1.3rem] text-muted"
            >
              …
            </span>
          ) : (
            <button
              key={page}
              type="button"
              aria-current={page === currentPage ? "page" : undefined}
              onClick={() => handlePageChange(page)}
              className={cn(
                styles.pageButton,
                page === currentPage && styles.pageButtonActive,
              )}
            >
              {page}
            </button>
          ),
        )}

        <IconButton
          size="small"
          aria-label="Next page"
          disabled={currentPage >= totalPages}
          onClick={() => handlePageChange(currentPage + 1)}
          icon={<ChevronRightIcon className="h-[1.6rem] w-[1.6rem]" />}
        />
      </div>
    </div>
  );
};

export default CustomPagination;
