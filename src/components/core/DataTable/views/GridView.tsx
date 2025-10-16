import React from "react";
import { ColumnConfig, GridViewConfig } from "../DataTable.types";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ActionsCell } from "../cells";

interface GridViewProps<T> {
  data: T[];
  columns: ColumnConfig<T>[];
  gridConfig?: GridViewConfig<T>;
  onRowClick?: (row: T) => void;
  getRowId: (row: T) => string;
}

export function GridView<T>({
  data,
  columns,
  gridConfig,
  onRowClick,
  getRowId,
}: GridViewProps<T>) {
  const gridColumns = gridConfig?.columns || 3;
  const actionColumn = columns.find((col) => col.type === "actions");

  // Se tem renderização customizada
  if (gridConfig?.cardRenderer) {
    const cardRenderer = gridConfig.cardRenderer;
    return (
      <div
        className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-${gridColumns} gap-4`}
      >
        {data.map((item) => (
          <div key={getRowId(item)}>{cardRenderer(item)}</div>
        ))}
      </div>
    );
  }

  // Renderização padrão
  return (
    <div
      className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-${gridColumns} gap-4`}
    >
      {data.map((item) => {
        const imageUrl = gridConfig?.imageField
          ? (item as any)[gridConfig.imageField]
          : null;

        const title = gridConfig?.titleField
          ? (item as any)[gridConfig.titleField]
          : null;

        const subtitle = gridConfig?.subtitleField
          ? (item as any)[gridConfig.subtitleField]
          : null;

        const description = gridConfig?.descriptionField
          ? (item as any)[gridConfig.descriptionField]
          : null;

        const badgeValue = gridConfig?.badgeField
          ? (item as any)[gridConfig.badgeField]
          : null;

        return (
          <Card
            key={getRowId(item)}
            className={`hover:shadow-lg transition-shadow ${onRowClick ? "cursor-pointer" : ""}`}
            onClick={() => onRowClick?.(item)}
          >
            {/* Imagem */}
            {imageUrl && (
              <div className="aspect-video w-full bg-gray-100 overflow-hidden">
                {Array.isArray(imageUrl) && imageUrl.length > 0 ? (
                  <img
                    src={imageUrl[0]}
                    alt={title || "Image"}
                    className="w-full h-full object-cover"
                  />
                ) : typeof imageUrl === "string" ? (
                  <img
                    src={imageUrl}
                    alt={title || "Image"}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center">
                    <span className="text-gray-400">Sem imagem</span>
                  </div>
                )}
              </div>
            )}

            <CardContent className="p-4">
              <div className="space-y-3">
                {/* Título e Badge */}
                <div className="flex items-start justify-between gap-2">
                  {title && (
                    <h3 className="font-semibold text-lg line-clamp-2 flex-1">
                      {title}
                    </h3>
                  )}
                  {badgeValue && gridConfig?.badgeConfig && (
                    <Badge
                      className={
                        gridConfig.badgeConfig.colorMap[String(badgeValue)] ||
                        "bg-gray-100"
                      }
                    >
                      {gridConfig.badgeConfig.textMap?.[String(badgeValue)] ||
                        badgeValue}
                    </Badge>
                  )}
                </div>

                {/* Subtítulo */}
                {subtitle && (
                  <p className="text-sm text-gray-600">{subtitle}</p>
                )}

                {/* Descrição */}
                {description && (
                  <p className="text-sm text-gray-500 line-clamp-3">
                    {description}
                  </p>
                )}

                {/* Outros campos */}
                <div className="space-y-2 pt-2 border-t">
                  {columns
                    .filter(
                      (col) =>
                        !col.hidden &&
                        col.type !== "actions" &&
                        col.key !== gridConfig?.imageField &&
                        col.key !== gridConfig?.titleField &&
                        col.key !== gridConfig?.subtitleField &&
                        col.key !== gridConfig?.descriptionField &&
                        col.key !== gridConfig?.badgeField
                    )
                    .slice(0, 3) // Mostrar apenas os 3 primeiros campos extras
                    .map((col, idx) => {
                      const value = (item as any)[col.key];
                      if (!value) return null;

                      return (
                        <div key={idx} className="flex justify-between text-sm">
                          <span className="text-gray-600">{col.label}:</span>
                          <span className="font-medium">
                            {col.format
                              ? col.format(value, item)
                              : String(value)}
                          </span>
                        </div>
                      );
                    })}
                </div>

                {/* Ações */}
                {actionColumn && actionColumn.actions && (
                  <div
                    className="pt-3 border-t"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <ActionsCell row={item} actions={actionColumn.actions} />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
