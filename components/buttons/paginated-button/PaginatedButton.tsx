"use client";

import { useCallback } from "react";
import { Button } from "../custom-button";

export interface PaginatedButtonProps {
  page: number;
  setPage: (updater: number | ((prev: unknown) => unknown)) => void;
  totalPages: number;
  limit?: number;
  pageKeyName?: string;
}

export const PaginatedButton = ({
  page = 1,
  setPage,
  totalPages,
  limit = 1,
  pageKeyName = "page",
}: PaginatedButtonProps) => {
  const handlePageChange = useCallback(
    (e: React.MouseEvent<HTMLButtonElement>) => {
      const current = Number(e.currentTarget.dataset.id);
      if (current === totalPages) return;
      const nextPage = current < totalPages ? current + 1 : totalPages;
      const newPage = (nextPage - 1) * limit;
      setPage((prev: unknown) =>
        typeof prev !== "object" || prev === null
          ? newPage
          : {
              ...(prev as Record<string, unknown>),
              [pageKeyName]: newPage,
            },
      );
    },
    [limit, setPage, pageKeyName, totalPages],
  );

  return (
    <div className="mt-8 text-center">
      <Button variant="contained" data-id={page} onClick={handlePageChange}>
        Load More
      </Button>
    </div>
  );
};

export default PaginatedButton;
