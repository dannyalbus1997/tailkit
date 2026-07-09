import type { AccessorFn } from "@tanstack/react-table";

interface Column {
  accessorFn?: AccessorFn<Record<string, unknown>>;
  id: string;
  cell: (info: unknown) => unknown;
  header: unknown;
  isSortable?: boolean;
}

export interface CustomTableProps {
  columns: Column[];
  data: unknown[];
  isLoading?: boolean;
  isError?: boolean;
  isSuccess?: boolean;
  isFetching?: boolean;
  isPagination?: boolean;
  totalPages?: number;
  maxHeight?: number;
  minHeight?: number;
  currentPage?: number;
  onPageChange?: (page: number) => void;
  onSortByChange?: (sort: { id: string; sortOrder: number }) => void;
  showSerialNo?: boolean;
  serialNoTitle?: string;
  className?: string;
  containerClassName?: string;
  onSelected?: (rows: unknown) => void;
  onRowClick?: (rowData: unknown) => void;
  noContentFoundProps?: Record<string, unknown>;
  apiErrorStateProps?: Record<string, unknown>;
  setPage?: (value: number) => void;
  paginationPageKeyName?: string;
  paginationLimit?: number;
}
