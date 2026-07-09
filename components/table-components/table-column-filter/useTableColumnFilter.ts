"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import type { TableColumnFilterPropsI } from "./TableColumnFilter.interface";

export const useTableColumnFilter = (props: TableColumnFilterPropsI) => {
  const {
    columns = [],
    visibleColumns: controlledVisibleColumns,
    onColumnVisibilityChange,
    permanentColumns = [],
  } = props;

  const [open, setOpen] = useState(false);
  const [internalVisibleColumns, setInternalVisibleColumns] = useState<
    string[]
  >(() => {
    const defaultColumns =
      controlledVisibleColumns || columns.map((col) => col.id);
    return [...new Set([...permanentColumns, ...defaultColumns])];
  });

  const visibleColumns = useMemo(() => {
    const baseColumns = controlledVisibleColumns ?? internalVisibleColumns;
    return [...new Set([...permanentColumns, ...baseColumns])];
  }, [controlledVisibleColumns, internalVisibleColumns, permanentColumns]);

  useEffect(() => {
    if (controlledVisibleColumns !== undefined) {
      setInternalVisibleColumns([
        ...new Set([...permanentColumns, ...controlledVisibleColumns]),
      ]);
    }
  }, [controlledVisibleColumns, permanentColumns]);

  const handleColumnToggle = useCallback(
    (columnId: string, checked: boolean) => {
      if (!checked && permanentColumns.includes(columnId)) {
        return;
      }

      const newVisibleColumns = checked
        ? [...visibleColumns, columnId]
        : visibleColumns.filter((id) => id !== columnId);

      const columnsWithPermanent = [
        ...new Set([...permanentColumns, ...newVisibleColumns]),
      ];

      if (!controlledVisibleColumns) {
        setInternalVisibleColumns(columnsWithPermanent);
      }
      onColumnVisibilityChange?.(columnsWithPermanent);
    },
    [
      visibleColumns,
      controlledVisibleColumns,
      onColumnVisibilityChange,
      permanentColumns,
    ],
  );

  const applyAll = useCallback(() => {
    const allColumnIds = columns.map((col) => col.id);
    const columnsWithPermanent = [
      ...new Set([...permanentColumns, ...allColumnIds]),
    ];
    if (!controlledVisibleColumns) {
      setInternalVisibleColumns(columnsWithPermanent);
    }
    onColumnVisibilityChange?.(columnsWithPermanent);
  }, [
    columns,
    controlledVisibleColumns,
    onColumnVisibilityChange,
    permanentColumns,
  ]);

  const handleShowAll = applyAll;
  const handleResetAll = applyAll;

  const allColumnsVisible =
    columns.length > 0 &&
    columns.every((col) => visibleColumns.includes(col.id));
  const noColumnsVisible = visibleColumns.length === 0;

  return {
    open,
    setOpen,
    visibleColumns,
    allColumnsVisible,
    noColumnsVisible,
    handleColumnToggle,
    handleShowAll,
    handleResetAll,
  };
};
