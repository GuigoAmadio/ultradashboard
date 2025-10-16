"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  DataTableProps,
  DataTableState,
  ViewType,
  FilterState,
} from "./DataTable.types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { TableView, GridView, ListView } from "./views";
import {
  Search,
  Filter,
  RefreshCw,
  Download,
  Table2,
  Grid3x3,
  List as ListIcon,
  Calendar as CalendarIcon,
  Loader2,
  Plus,
} from "lucide-react";

export function DataTable<T extends Record<string, any>>({
  config,
  data,
  loading = false,
  error = null,
  onRefresh,
  title,
  description,
  createButton,
  headerActions,
  className = "",
  getRowId = (row) => (row as any).id || String(Math.random()),
}: DataTableProps<T>) {
  // Estado
  const [state, setState] = useState<DataTableState<T>>({
    view: config.views.find((v) => v.default)?.type || "table",
    sort: {
      key: config.defaultSort?.key || null,
      direction: config.defaultSort?.direction || null,
    },
    filters: {},
    selectedRows: [],
    currentPage: 1,
    pageSize: config.pagination?.pageSize || 10,
    searchTerm: "",
  });

  // Auto refresh
  useEffect(() => {
    if (!config.autoRefresh || !onRefresh) return;

    const interval = setInterval(() => {
      onRefresh();
    }, config.autoRefresh * 1000);

    return () => clearInterval(interval);
  }, [config.autoRefresh, onRefresh]);

  // Filtrar dados
  const filteredData = useMemo(() => {
    let result = [...data];

    // Busca global
    if (state.searchTerm && config.searchable) {
      const searchLower = state.searchTerm.toLowerCase();
      const searchFields =
        config.searchFields || (Object.keys(data[0] || {}) as (keyof T)[]);

      result = result.filter((row) =>
        searchFields.some((field) => {
          const value = row[field];
          if (value === null || value === undefined) return false;
          return String(value).toLowerCase().includes(searchLower);
        })
      );
    }

    // Filtros específicos
    config.filters?.forEach((filterConfig) => {
      const filterValue = state.filters[String(filterConfig.key)];
      if (!filterValue || filterValue === "all") return;

      if (filterConfig.customFilter) {
        result = filterConfig.customFilter(result, filterValue);
      } else {
        result = result.filter((row) => {
          const rowValue = row[filterConfig.key as keyof T];

          if (
            filterConfig.type === "multiSelect" &&
            Array.isArray(filterValue)
          ) {
            return filterValue.includes(rowValue);
          }

          return rowValue === filterValue;
        });
      }
    });

    return result;
  }, [data, state.searchTerm, state.filters, config]);

  // Ordenar dados
  const sortedData = useMemo(() => {
    if (!state.sort.key || !state.sort.direction) {
      return filteredData;
    }

    return [...filteredData].sort((a, b) => {
      const aVal = a[state.sort.key!];
      const bVal = b[state.sort.key!];

      if (aVal === null || aVal === undefined) return 1;
      if (bVal === null || bVal === undefined) return -1;

      let comparison = 0;

      if (typeof aVal === "number" && typeof bVal === "number") {
        comparison = aVal - bVal;
      } else if (
        typeof aVal === "string" &&
        typeof bVal === "string" &&
        !isNaN(Date.parse(aVal)) &&
        !isNaN(Date.parse(bVal))
      ) {
        // Se são strings de data válidas
        comparison = new Date(aVal).getTime() - new Date(bVal).getTime();
      } else {
        comparison = String(aVal).localeCompare(String(bVal));
      }

      return state.sort.direction === "asc" ? comparison : -comparison;
    });
  }, [filteredData, state.sort]);

  // Paginar dados
  const paginatedData = useMemo(() => {
    if (!config.pagination?.enabled) {
      return sortedData;
    }

    const start = (state.currentPage - 1) * state.pageSize;
    const end = start + state.pageSize;
    return sortedData.slice(start, end);
  }, [sortedData, state.currentPage, state.pageSize, config.pagination]);

  // Handlers
  const handleViewChange = (view: ViewType) => {
    setState((prev) => ({ ...prev, view }));
  };

  const handleSort = (key: keyof T) => {
    setState((prev) => {
      const currentDirection =
        prev.sort.key === key ? prev.sort.direction : null;
      const newDirection =
        currentDirection === "asc"
          ? "desc"
          : currentDirection === "desc"
            ? null
            : "asc";

      return {
        ...prev,
        sort: {
          key: newDirection ? key : null,
          direction: newDirection,
        },
      };
    });
  };

  const handleFilterChange = (key: string, value: any) => {
    setState((prev) => ({
      ...prev,
      filters: {
        ...prev.filters,
        [key]: value,
      },
      currentPage: 1,
    }));
  };

  const handleRowSelect = (row: T) => {
    setState((prev) => {
      const isSelected = prev.selectedRows.some(
        (r) => getRowId(r) === getRowId(row)
      );

      if (config.selectMultiple === false) {
        return {
          ...prev,
          selectedRows: isSelected ? [] : [row],
        };
      }

      return {
        ...prev,
        selectedRows: isSelected
          ? prev.selectedRows.filter((r) => getRowId(r) !== getRowId(row))
          : [...prev.selectedRows, row],
      };
    });
  };

  const handleSelectAll = (selected: boolean) => {
    setState((prev) => ({
      ...prev,
      selectedRows: selected ? [...paginatedData] : [],
    }));
  };

  const handleSearch = (value: string) => {
    setState((prev) => ({
      ...prev,
      searchTerm: value,
      currentPage: 1,
    }));
  };

  // Ícones das views
  const viewIcons: Record<ViewType, React.ReactNode> = {
    table: <Table2 className="w-4 h-4" />,
    grid: <Grid3x3 className="w-4 h-4" />,
    list: <ListIcon className="w-4 h-4" />,
    calendar: <CalendarIcon className="w-4 h-4" />,
  };

  // Renderizar stats
  const renderStats = () => {
    if (!config.stats || config.stats.length === 0) return null;

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {config.stats.map((stat, idx) => {
          const value = stat.value(data);
          const formattedValue = stat.format ? stat.format(value) : value;

          return (
            <Card key={idx}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600">{stat.label}</p>
                    <p className={`text-2xl font-bold ${stat.color || ""}`}>
                      {formattedValue}
                    </p>
                    {stat.description && (
                      <p className="text-xs text-gray-500 mt-1">
                        {stat.description}
                      </p>
                    )}
                  </div>
                  {stat.icon && (
                    <div className="text-gray-400">{stat.icon}</div>
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    );
  };

  // Renderizar view
  const renderView = () => {
    const viewData = config.pagination?.enabled ? paginatedData : sortedData;

    switch (state.view) {
      case "table":
        return (
          <TableView
            data={viewData}
            columns={config.columns}
            selectable={config.selectable}
            selectedRows={state.selectedRows}
            onRowSelect={handleRowSelect}
            onSelectAll={handleSelectAll}
            onRowClick={config.onRowClick}
            onSort={handleSort}
            sortKey={state.sort.key}
            sortDirection={state.sort.direction}
            getRowId={getRowId}
          />
        );

      case "grid":
        return (
          <GridView
            data={viewData}
            columns={config.columns}
            gridConfig={config.gridViewConfig}
            onRowClick={config.onRowClick}
            getRowId={getRowId}
          />
        );

      case "list":
        return (
          <ListView
            data={viewData}
            columns={config.columns}
            onRowClick={config.onRowClick}
            getRowId={getRowId}
          />
        );

      case "calendar":
        // TODO: Implementar CalendarView
        return <div>Calendar view - To be implemented</div>;

      default:
        return null;
    }
  };

  // Empty state
  if (
    !loading &&
    data.length === 0 &&
    !state.searchTerm &&
    Object.keys(state.filters).length === 0
  ) {
    const emptyConfig = config.emptyState || {};
    return (
      <Card className={className}>
        <CardContent className="py-16 text-center">
          {emptyConfig.icon || (
            <div className="w-16 h-16 bg-gray-100 rounded-full mx-auto mb-4" />
          )}
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            {emptyConfig.title || "Nenhum item encontrado"}
          </h3>
          <p className="text-gray-600 mb-4">
            {emptyConfig.description || "Adicione o primeiro item para começar"}
          </p>
          {emptyConfig.action && (
            <Button onClick={emptyConfig.action.onClick}>
              {emptyConfig.action.label}
            </Button>
          )}
        </CardContent>
      </Card>
    );
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Stats */}
      {renderStats()}

      {/* Main Card */}
      <Card>
        {/* Header */}
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              {title && <CardTitle>{title}</CardTitle>}
              {description && (
                <p className="text-sm text-gray-600 mt-1">{description}</p>
              )}
            </div>
            <div className="flex items-center gap-2">
              {/* Create Button */}
              {createButton && (
                <Button onClick={createButton.onClick}>
                  {createButton.icon || <Plus className="w-4 h-4 mr-2" />}
                  {createButton.label}
                </Button>
              )}

              {/* Refresh */}
              {config.refreshable && onRefresh && (
                <Button
                  variant="outline"
                  size="sm"
                  onClick={onRefresh}
                  disabled={loading}
                >
                  <RefreshCw
                    className={`w-4 h-4 ${loading ? "animate-spin" : ""}`}
                  />
                </Button>
              )}

              {/* Custom Header Actions */}
              {headerActions}
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {/* Filters Bar */}
          <div className="flex items-center gap-4 mb-6">
            {/* Search */}
            {config.searchable && (
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <Input
                    placeholder="Buscar..."
                    value={state.searchTerm}
                    onChange={(e) => handleSearch(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>
            )}

            {/* Custom Filters */}
            {config.filters?.map((filter, idx) => (
              <div key={idx} className="min-w-[200px]">
                {filter.type === "select" && (
                  <select
                    value={state.filters[String(filter.key)] || "all"}
                    onChange={(e) =>
                      handleFilterChange(String(filter.key), e.target.value)
                    }
                    className="w-full px-3 py-2 border rounded-lg text-sm"
                  >
                    <option value="all">Todos</option>
                    {filter.options?.map((opt, optIdx) => (
                      <option key={optIdx} value={String(opt.value)}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                )}
              </div>
            ))}

            {/* View Switcher */}
            {config.views.length > 1 && (
              <div className="flex items-center gap-1 bg-gray-100 rounded-lg p-1">
                {config.views.map((view, idx) => (
                  <Button
                    key={idx}
                    variant={state.view === view.type ? "default" : "ghost"}
                    size="sm"
                    onClick={() => handleViewChange(view.type)}
                    title={view.label}
                  >
                    {viewIcons[view.type]}
                  </Button>
                ))}
              </div>
            )}
          </div>

          {/* Selected count and bulk actions */}
          {state.selectedRows.length > 0 && config.bulkActions && (
            <div className="mb-4 p-3 bg-blue-50 rounded-lg flex items-center justify-between">
              <span className="text-sm text-blue-900">
                {state.selectedRows.length}{" "}
                {state.selectedRows.length === 1
                  ? "item selecionado"
                  : "itens selecionados"}
              </span>
              <div className="flex gap-2">
                {config.bulkActions.map((action, idx) => (
                  <Button
                    key={idx}
                    variant={action.variant || "outline"}
                    size="sm"
                    onClick={() => action.onClick(state.selectedRows)}
                  >
                    {action.icon}
                    <span className="ml-2">{action.label}</span>
                  </Button>
                ))}
              </div>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-lg text-red-600">
              {error}
            </div>
          )}

          {/* Loading */}
          {loading ? (
            <div className="flex items-center justify-center py-16">
              <Loader2 className="w-8 h-8 animate-spin text-blue-600" />
              {config.loadingState?.message && (
                <span className="ml-3 text-gray-600">
                  {config.loadingState.message}
                </span>
              )}
            </div>
          ) : (
            <>
              {/* View */}
              {renderView()}

              {/* No results */}
              {filteredData.length === 0 && (
                <div className="text-center py-16">
                  <p className="text-gray-500">Nenhum resultado encontrado</p>
                </div>
              )}
            </>
          )}

          {/* Pagination */}
          {config.pagination?.enabled && filteredData.length > 0 && (
            <div className="mt-6 flex items-center justify-between">
              <div className="text-sm text-gray-600">
                Mostrando {(state.currentPage - 1) * state.pageSize + 1} a{" "}
                {Math.min(
                  state.currentPage * state.pageSize,
                  sortedData.length
                )}{" "}
                de {sortedData.length} resultados
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  disabled={state.currentPage === 1}
                  onClick={() =>
                    setState((prev) => ({
                      ...prev,
                      currentPage: prev.currentPage - 1,
                    }))
                  }
                >
                  Anterior
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  disabled={
                    state.currentPage * state.pageSize >= sortedData.length
                  }
                  onClick={() =>
                    setState((prev) => ({
                      ...prev,
                      currentPage: prev.currentPage + 1,
                    }))
                  }
                >
                  Próxima
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
