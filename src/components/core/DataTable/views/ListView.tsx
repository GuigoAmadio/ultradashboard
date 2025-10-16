import React from "react";
import { ColumnConfig } from "../DataTable.types";
import { Card, CardContent } from "@/components/ui/card";
import { ActionsCell } from "../cells";

interface ListViewProps<T> {
  data: T[];
  columns: ColumnConfig<T>[];
  onRowClick?: (row: T) => void;
  getRowId: (row: T) => string;
}

export function ListView<T>({
  data,
  columns,
  onRowClick,
  getRowId,
}: ListViewProps<T>) {
  const actionColumn = columns.find((col) => col.type === "actions");
  const displayColumns = columns.filter(
    (col) => !col.hidden && col.type !== "actions"
  );

  return (
    <div className="space-y-3">
      {data.map((item) => (
        <Card
          key={getRowId(item)}
          className={`hover:shadow-md transition-shadow ${onRowClick ? "cursor-pointer" : ""}`}
          onClick={() => onRowClick?.(item)}
        >
          <CardContent className="p-4">
            <div className="flex items-start justify-between gap-4">
              {/* Conteúdo principal */}
              <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {displayColumns.map((col, idx) => {
                  const value = (item as any)[col.key];

                  // Pular se não tem valor e não é importante
                  if (!value && col.type !== "boolean") return null;

                  return (
                    <div key={idx} className="space-y-1">
                      <div className="text-xs text-gray-500 uppercase tracking-wide">
                        {col.label}
                      </div>
                      <div className="text-sm font-medium">
                        {col.format
                          ? col.format(value, item)
                          : col.type === "currency"
                            ? `R$ ${Number(value).toLocaleString("pt-BR", { minimumFractionDigits: 2 })}`
                            : col.type === "date"
                              ? new Date(value).toLocaleDateString("pt-BR")
                              : col.type === "boolean"
                                ? value
                                  ? "Sim"
                                  : "Não"
                                : String(value || "-")}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Ações */}
              {actionColumn && actionColumn.actions && (
                <div
                  className="flex-shrink-0"
                  onClick={(e) => e.stopPropagation()}
                >
                  <ActionsCell row={item} actions={actionColumn.actions} />
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
