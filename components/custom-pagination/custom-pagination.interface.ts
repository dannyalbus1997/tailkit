export interface CustomPaginationProps {
  currentPage?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  limit?: number;
  setPage?: (value: number) => void;
  pageKeyName?: string;
  className?: string;
  /** Optional class overrides for the sub-parts. */
  styles?: {
    currentPageBox?: string;
    currentPage?: string;
    pagination?: string;
  };
}
