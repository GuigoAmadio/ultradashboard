import { ReactNode } from "react";

// ============================================
// COLUMN TYPES
// ============================================

export type ColumnType =
  | "text"
  | "number"
  | "date"
  | "datetime"
  | "currency"
  | "badge"
  | "image"
  | "actions"
  | "boolean"
  | "custom";

// ============================================
// BADGE CONFIGURATION
// ============================================

export interface BadgeConfig {
  colorMap: Record<string, string>;
  textMap?: Record<string, string>;
  iconMap?: Record<string, ReactNode>;
}

// ============================================
// IMAGE CONFIGURATION
// ============================================

export interface ImageConfig {
  fallbackIcon?: ReactNode;
  className?: string;
  rounded?: boolean;
  multiple?: boolean; // Se é um array de imagens
}

// ============================================
// ACTION BUTTON
// ============================================

export interface ActionButton<T> {
  icon: ReactNode;
  label: string;
  onClick: (row: T) => void | Promise<void>;
  variant?: "default" | "outline" | "ghost" | "destructive";
  color?: string;
  className?: string;
  condition?: (row: T) => boolean; // Mostrar ação condicionalmente
  confirmMessage?: string; // Mensagem de confirmação antes de executar
}

// ============================================
// COLUMN CONFIGURATION
// ============================================

export interface ColumnConfig<T> {
  key: keyof T | string;
  label: string;
  type: ColumnType;

  // Formatação customizada
  format?: (value: any, row: T) => string | ReactNode;

  // Configurações específicas por tipo
  badgeConfig?: BadgeConfig;
  imageConfig?: ImageConfig;
  actions?: ActionButton<T>[];

  // Comportamento da coluna
  hidden?: boolean;
  sortable?: boolean;
  width?: string;
  align?: "left" | "center" | "right";

  // Tooltip
  tooltip?: (row: T) => string;

  // Renderização condicional
  condition?: (row: T) => boolean;
}

// ============================================
// VIEW TYPES
// ============================================

export type ViewType = "table" | "grid" | "list" | "calendar";

export interface ViewConfig {
  type: ViewType;
  default: boolean;
  label?: string;
  icon?: ReactNode;
}

// ============================================
// STATISTICS
// ============================================

export interface StatConfig<T> {
  label: string;
  value: (data: T[]) => number | string;
  color?: string;
  icon?: ReactNode;
  format?: (value: number | string) => string;
  description?: string;
}

// ============================================
// FILTERS
// ============================================

export type FilterType = "search" | "select" | "dateRange" | "multiSelect";

export interface FilterOption {
  value: any;
  label: string;
  icon?: ReactNode;
}

export interface FilterConfig<T> {
  key: keyof T | string;
  label: string;
  type: FilterType;
  placeholder?: string;
  options?: FilterOption[];

  // Para filtros customizados
  customFilter?: (data: T[], filterValue: any) => T[];

  // Para filtros de select
  multiple?: boolean;

  // Para filtros de data
  dateFormat?: string;
}

// ============================================
// BULK ACTIONS
// ============================================

export interface BulkAction<T> {
  label: string;
  icon: ReactNode;
  onClick: (selectedRows: T[]) => void | Promise<void>;
  variant?: "default" | "outline" | "destructive";
  confirmMessage?: string;
  condition?: (selectedRows: T[]) => boolean;
}

// ============================================
// SORTING
// ============================================

export type SortDirection = "asc" | "desc" | null;

export interface SortConfig<T> {
  key: keyof T | null;
  direction: SortDirection;
}

// ============================================
// PAGINATION
// ============================================

export interface PaginationConfig {
  enabled: boolean;
  pageSize?: number;
  pageSizeOptions?: number[];
  showTotal?: boolean;
}

// ============================================
// GRID VIEW CONFIGURATION
// ============================================

export interface GridViewConfig<T> {
  columns?: number; // Número de colunas no grid
  cardRenderer?: (item: T) => ReactNode; // Renderização customizada do card
  imageField?: keyof T; // Campo de imagem principal
  titleField?: keyof T; // Campo de título
  subtitleField?: keyof T; // Campo de subtítulo
  descriptionField?: keyof T; // Campo de descrição
  badgeField?: keyof T; // Campo de badge
  badgeConfig?: BadgeConfig;
}

// ============================================
// CALENDAR VIEW CONFIGURATION
// ============================================

export interface CalendarViewConfig<T> {
  dateField: keyof T;
  startTimeField?: keyof T;
  endTimeField?: keyof T;
  titleField: keyof T;
  descriptionField?: keyof T;
  statusField?: keyof T;
  statusColorMap?: Record<string, string>;
  priorityField?: keyof T;
  priorityColorMap?: Record<string, string>;
  onEventClick?: (event: T) => void;
  onDateClick?: (date: Date) => void;
}

// ============================================
// MAIN DATA TABLE CONFIGURATION
// ============================================

export interface DataTableConfig<T> {
  // Identificação
  entity: string; // Nome da entidade (products, orders, etc)

  // Colunas
  columns: ColumnConfig<T>[];
  excludeFields?: (keyof T)[]; // Campos que nunca devem ser mostrados

  // Visualizações
  views: ViewConfig[];
  gridViewConfig?: GridViewConfig<T>;
  calendarViewConfig?: CalendarViewConfig<T>;

  // Estatísticas
  stats?: StatConfig<T>[];

  // Filtros
  filters?: FilterConfig<T>[];

  // Ordenação
  defaultSort?: {
    key: keyof T;
    direction: "asc" | "desc";
  };

  // Paginação
  pagination?: PaginationConfig;

  // Ações
  bulkActions?: BulkAction<T>[];
  rowActions?: ActionButton<T>[]; // Ações que aparecem em cada linha

  // Seleção
  selectable?: boolean;
  selectMultiple?: boolean;

  // Busca global
  searchable?: boolean;
  searchFields?: (keyof T)[]; // Campos que serão buscados

  // Estados vazios
  emptyState?: {
    icon?: ReactNode;
    title?: string;
    description?: string;
    action?: {
      label: string;
      onClick: () => void;
    };
  };

  // Loading
  loadingState?: {
    rows?: number; // Número de skeleton rows
    message?: string;
  };

  // Refresh
  refreshable?: boolean;
  autoRefresh?: number; // Interval em segundos

  // Callbacks
  onRowClick?: (row: T) => void;
  onSelectionChange?: (selectedRows: T[]) => void;
}

// ============================================
// DATA TABLE PROPS
// ============================================

export interface DataTableProps<T> {
  config: DataTableConfig<T>;
  data: T[];
  loading?: boolean;
  error?: string | null;
  onRefresh?: () => void | Promise<void>;

  // Título e ações
  title?: string;
  description?: string;
  createButton?: {
    label: string;
    onClick: () => void;
    icon?: ReactNode;
  };

  // Extra actions no header
  headerActions?: ReactNode;

  // Classes customizadas
  className?: string;

  // ID único para cada linha
  getRowId?: (row: T) => string;
}

// ============================================
// HELPER TYPES
// ============================================

export interface FilterState<T> {
  [key: string]: any;
}

export interface DataTableState<T> {
  view: ViewType;
  sort: SortConfig<T>;
  filters: FilterState<T>;
  selectedRows: T[];
  currentPage: number;
  pageSize: number;
  searchTerm: string;
}
