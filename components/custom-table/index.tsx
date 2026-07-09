"use client";

import {
  forwardRef,
  useImperativeHandle,
  useState,
  useRef,
  type JSX,
} from "react";
import {
  flexRender,
  getCoreRowModel,
  useReactTable,
  getSortedRowModel,
  type SortingState,
  type ColumnDef,
} from "@tanstack/react-table";
import { cn } from "@utils";
import type { CustomTableProps } from "./custom-table.types";
import ChevronDownIcon from "../icons/ChevronDownIcon";
import { IsFetching, NoContentFound } from "../table-components";
import { ApiErrorState } from "../api-error-state";
import { CustomPagination } from "../custom-pagination";
import { CustomTableSkeleton } from "../skeletons";

const EMPTY_ARRAY: [] = [];
const DEFAULT_LIMIT = 10;

type Row = Record<string, unknown>;

export const CustomTable = forwardRef(function CustomTable(
  {
    columns,
    data,
    isFetching = false,
    isLoading = false,
    isError = false,
    isSuccess = false,
    totalPages = 1,
    currentPage = 1,
    onPageChange,
    onSortByChange,
    isPagination = true,
    className,
    containerClassName,
    showSerialNo = false,
    serialNoTitle = "SR",
    onSelected = () => null,
    onRowClick,
    noContentFoundProps,
    apiErrorStateProps,
    setPage,
    paginationPageKeyName = "offset",
    paginationLimit = DEFAULT_LIMIT,
  }: CustomTableProps,
  ref,
): JSX.Element {
  const [rowSelection, setRowSelection] = useState({});
  const [sorting, setSorting] = useState<SortingState>([]);

  const refSortData = (() => {
    const map: Record<string, number> = {};
    for (const col of columns) if (col?.isSortable) map[col.id] = 0;
    return map;
  })();
  const sortRef = useRef(refSortData);

  const handleSortBy = (colId: string) => {
    sortRef.current[colId] = (sortRef.current[colId] ?? 0) + 1;
    if (sortRef.current[colId] % 2 === 1) {
      setSorting([{ id: colId, desc: false }]);
      onSortByChange?.({ id: colId, sortOrder: 1 });
    } else {
      setSorting([{ id: colId, desc: true }]);
      onSortByChange?.({ id: colId, sortOrder: -1 });
    }
  };

  const isActiveSort = (colId: string, direction: number) => {
    const sorted = sorting.find((s) => s.id === colId);
    return sorted ? sorted.desc === (direction === -1) : false;
  };

  let columnsData: CustomTableProps["columns"] = columns;
  if (showSerialNo) {
    const serialCol = {
      accessorFn: (row: Row) => row,
      id: "srNo",
      cell: ({ row, index }: { row: { id: string }; index?: number }) => {
        const recordsPerPage = paginationLimit ?? DEFAULT_LIMIT;
        let rowIndex = Number((index ?? NaN) + 1);
        if (Number.isNaN(rowIndex)) rowIndex = Number(row.id);
        if (Number.isNaN(rowIndex) || Number.isNaN(currentPage)) return "Invalid";
        return (currentPage - 1) * recordsPerPage + rowIndex + 1;
      },
      header: serialNoTitle,
      isSortable: false,
    } as unknown as CustomTableProps["columns"][number];
    columnsData =
      columns[0]?.id === "select"
        ? [columns[0], serialCol, ...columns.slice(1)]
        : [serialCol, ...columns];
  }

  const enableRowSelection = columns.some((c) => c.id === "select");

  const table = useReactTable({
    data: (data as Row[]) ?? EMPTY_ARRAY,
    columns: columnsData as unknown as ColumnDef<Row>[],
    state: { rowSelection, sorting },
    onSortingChange: setSorting,
    onRowSelectionChange: setRowSelection,
    enableRowSelection,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
  });

  onSelected(table.getSelectedRowModel().flatRows);
  useImperativeHandle(
    ref,
    () => ({
      resetRowSelection: () => setRowSelection({}),
      onSelectedRow: () => table.getSelectedRowModel().flatRows,
      table,
    }),
    [table],
  );

  if (isLoading) return <CustomTableSkeleton />;

  const rows = table.getRowModel().rows;

  return (
    <div className={cn("relative w-full", containerClassName)}>
      <IsFetching isFetching={isFetching} />
      <div className="w-full overflow-x-auto">
        <table
          className={cn(
            "w-full border-collapse bg-surface text-left",
            className,
          )}
        >
          <thead>
            {table.getHeaderGroups().map((headerGroup) => (
              <tr key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  const sortable = (
                    header.column.columnDef as { isSortable?: boolean }
                  ).isSortable;
                  return (
                    <th
                      key={header.id}
                      className="h-9 whitespace-nowrap border-b border-divider bg-transparent px-[13.6px] py-[9.6px] text-[1.056rem] font-semibold uppercase tracking-[0.05em] text-neutral-400"
                    >
                      <div
                        onClick={() => sortable && handleSortBy(header.id)}
                        className={cn(
                          "flex h-full w-full items-center gap-1",
                          sortable ? "cursor-pointer" : "cursor-default",
                        )}
                      >
                        {header.isPlaceholder
                          ? null
                          : flexRender(
                              header.column.columnDef.header,
                              header.getContext(),
                            )}
                        {sortable && (
                          <span className="flex flex-col leading-none">
                            <ChevronDownIcon
                              className={cn(
                                "h-3 w-3 rotate-180",
                                isActiveSort(header.id, 1)
                                  ? "text-primary"
                                  : "text-neutral-400",
                              )}
                            />
                            <ChevronDownIcon
                              className={cn(
                                "-mt-1 h-3 w-3",
                                isActiveSort(header.id, -1)
                                  ? "text-primary"
                                  : "text-neutral-400",
                              )}
                            />
                          </span>
                        )}
                      </div>
                    </th>
                  );
                })}
              </tr>
            ))}
          </thead>

          {isSuccess && rows.length > 0 && (
            <tbody>
              {rows.map((row) => (
                <tr
                  key={row.id}
                  onClick={() => onRowClick?.(row.original)}
                  className={cn(
                    "border-b border-divider last:border-b-0",
                    onRowClick && "cursor-pointer hover:bg-[var(--action-hover)]",
                  )}
                >
                  {row.getVisibleCells().map((cell) => (
                    <td
                      key={cell.id}
                      className="whitespace-nowrap px-[13.6px] py-[13px] text-[1.312rem] font-normal text-muted"
                    >
                      {flexRender(cell.column.columnDef.cell, cell.getContext())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          )}
        </table>

        {isError ? (
          <div className="flex items-center justify-center bg-surface">
            <ApiErrorState {...apiErrorStateProps} />
          </div>
        ) : (
          rows.length === 0 && (
            <div className="flex items-center justify-center bg-surface">
              <NoContentFound {...noContentFoundProps} />
            </div>
          )
        )}
      </div>

      {isSuccess && isPagination && (
        <CustomPagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={onPageChange}
          setPage={setPage}
          pageKeyName={paginationPageKeyName}
          limit={paginationLimit}
        />
      )}
    </div>
  );
});

export type { CustomTableProps } from "./custom-table.types";
