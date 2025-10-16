import React from "react";
import { ColumnConfig } from "../DataTable.types";
import {
  TextCell,
  NumberCell,
  CurrencyCell,
  DateCell,
  BadgeCell,
  ImageCell,
  BooleanCell,
  ActionsCell,
} from "../cells";
import { ArrowUpDown, ArrowUp, ArrowDown } from "lucide-react";

interface TableViewProps<T> {
  data: T[];
  columns: ColumnConfig<T>[];
  selectable?: boolean;
  selectedRows?: T[];
  onRowSelect?: (row: T) => void;
  onSelectAll?: (selected: boolean) => void;
  onRowClick?: (row: T) => void;
  onSort?: (key: keyof T) => void;
  sortKey?: keyof T | null;
  sortDirection?: "asc" | "desc" | null;
  getRowId: (row: T) => string;
}

export function TableView<T>({
  data,
  columns,
  selectable,
  selectedRows = [],
  onRowSelect,
  onSelectAll,
  onRowClick,
  onSort,
  sortKey,
  sortDirection,
  getRowId,
}: TableViewProps<T>) {
  const visibleColumns = columns.filter((col) => !col.hidden);

  const isRowSelected = (row: T) => {
    return selectedRows.some(
      (selected) => getRowId(selected) === getRowId(row)
    );
  };

  const allSelected =
    data.length > 0 && data.every((row) => isRowSelected(row));
  const someSelected = selectedRows.length > 0 && !allSelected;

  const renderCell = (column: ColumnConfig<T>, row: T) => {
    const value = (row as any)[column.key];

    // Se tem formato customizado
    if (column.format) {
      return column.format(value, row);
    }

    // Renderizar baseado no tipo
    switch (column.type) {
      case "text":
        return <TextCell value={value} align={column.align} />;

      case "number":
        return <NumberCell value={value} align={column.align} />;

      case "currency":
        return <CurrencyCell value={value} align={column.align} />;

      case "date":
        return <DateCell value={value} align={column.align} />;

      case "datetime":
        return <DateCell value={value} showTime align={column.align} />;

      case "badge":
        if (!column.badgeConfig) return <TextCell value={value} />;
        return (
          <BadgeCell
            value={value}
            badgeConfig={column.badgeConfig}
            align={column.align}
          />
        );

      case "image":
        return <ImageCell value={value} imageConfig={column.imageConfig} />;

      case "boolean":
        return <BooleanCell value={value} align={column.align} />;

      case "actions":
        if (!column.actions) return null;
        return <ActionsCell row={row} actions={column.actions} />;

      default:
        return <TextCell value={value} align={column.align} />;
    }
  };

  const renderSortIcon = (column: ColumnConfig<T>) => {
    if (!column.sortable) return null;

    const isSorted = sortKey === column.key;

    if (!isSorted) {
      return <ArrowUpDown className="w-4 h-4 text-gray-400" />;
    }

    return sortDirection === "asc" ? (
      <ArrowUp className="w-4 h-4 text-blue-600" />
    ) : (
      <ArrowDown className="w-4 h-4 text-blue-600" />
    );
  };

  return (
    <div className="overflow-x-auto">
      <table className="w-full">
        <thead className="bg-gray-50 border-b border-gray-200">
          <tr>
            {selectable && (
              <th className="px-4 py-3 w-12">
                <input
                  type="checkbox"
                  checked={allSelected}
                  ref={(input) => {
                    if (input) input.indeterminate = someSelected;
                  }}
                  onChange={(e) => onSelectAll?.(e.target.checked)}
                  className="w-4 h-4 rounded border-gray-300"
                />
              </th>
            )}
            {visibleColumns.map((column, idx) => (
              <th
                key={idx}
                className={`px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase tracking-wider ${
                  column.sortable ? "cursor-pointer hover:bg-gray-100" : ""
                }`}
                style={{ width: column.width }}
                onClick={() =>
                  column.sortable && onSort?.(column.key as keyof T)
                }
              >
                <div className="flex items-center gap-2">
                  {column.label}
                  {renderSortIcon(column)}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {data.map((row, rowIdx) => {
            const selected = isRowSelected(row);
            return (
              <tr
                key={getRowId(row)}
                className={`
                  ${onRowClick ? "cursor-pointer" : ""}
                  ${selected ? "bg-blue-50" : "hover:bg-gray-50"}
                  transition-colors
                `}
                onClick={() => onRowClick?.(row)}
              >
                {selectable && (
                  <td className="px-4 py-4">
                    <input
                      type="checkbox"
                      checked={selected}
                      onChange={(e) => {
                        e.stopPropagation();
                        onRowSelect?.(row);
                      }}
                      onClick={(e) => e.stopPropagation()}
                      className="w-4 h-4 rounded border-gray-300"
                    />
                  </td>
                )}
                {visibleColumns.map((column, colIdx) => (
                  <td key={colIdx} className="px-4 py-4 whitespace-nowrap">
                    {renderCell(column, row)}
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
