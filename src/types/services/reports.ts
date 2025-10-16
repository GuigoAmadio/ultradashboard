// Tipos para Reports

export interface Report {
  id: string;
  clientId: string;
  name: string;
  description?: string;
  type: ReportType;
  status: ReportStatus;
  format: ReportFormat;
  filters: ReportFilters;
  data: ReportData;
  generatedAt: string;
  generatedBy: string;
  expiresAt?: string;
  downloadUrl?: string;
  fileSize?: number;
  createdAt: string;
  updatedAt: string;
}

export enum ReportType {
  FINANCIAL = "FINANCIAL",
  APPOINTMENTS = "APPOINTMENTS",
  USERS = "USERS",
  ANALYTICS = "ANALYTICS",
  CUSTOM = "CUSTOM",
}

export enum ReportStatus {
  PENDING = "PENDING",
  GENERATING = "GENERATING",
  COMPLETED = "COMPLETED",
  FAILED = "FAILED",
  EXPIRED = "EXPIRED",
}

export enum ReportFormat {
  PDF = "PDF",
  EXCEL = "EXCEL",
  CSV = "CSV",
  JSON = "JSON",
}

export interface ReportFilters {
  startDate?: string;
  endDate?: string;
  period?: "day" | "week" | "month" | "quarter" | "year";
  serviceId?: string;
  userId?: string;
  employeeId?: string;
  category?: string;
  status?: string;
  includeCharts?: boolean;
  includeDetails?: boolean;
  groupBy?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

export interface ReportData {
  summary: Record<string, unknown>;
  details: unknown[];
  charts?: ReportChart[];
  metadata: {
    totalRecords: number;
    generatedAt: string;
    filters: ReportFilters;
  };
}

export interface ReportChart {
  id: string;
  type: ChartType;
  title: string;
  data: unknown;
  config?: Record<string, unknown>;
}

export enum ChartType {
  LINE = "LINE",
  BAR = "BAR",
  PIE = "PIE",
  DOUGHNUT = "DOUGHNUT",
  AREA = "AREA",
  SCATTER = "SCATTER",
}

export interface CreateReportInput {
  name: string;
  description?: string;
  type: ReportType;
  format: ReportFormat;
  filters: ReportFilters;
  includeCharts?: boolean;
  includeDetails?: boolean;
}

export interface ReportTemplate {
  id: string;
  clientId: string;
  name: string;
  description?: string;
  type: ReportType;
  format: ReportFormat;
  defaultFilters: ReportFilters;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

// Funções auxiliares
export function getReportTypeLabel(type: ReportType): string {
  const labels = {
    [ReportType.FINANCIAL]: "Financeiro",
    [ReportType.APPOINTMENTS]: "Agendamentos",
    [ReportType.USERS]: "Usuários",
    [ReportType.ANALYTICS]: "Analytics",
    [ReportType.CUSTOM]: "Personalizado",
  };
  return labels[type] || type;
}

export function getReportStatusLabel(status: ReportStatus): string {
  const labels = {
    [ReportStatus.PENDING]: "Pendente",
    [ReportStatus.GENERATING]: "Gerando",
    [ReportStatus.COMPLETED]: "Concluído",
    [ReportStatus.FAILED]: "Falhou",
    [ReportStatus.EXPIRED]: "Expirado",
  };
  return labels[status] || status;
}

export function getReportFormatLabel(format: ReportFormat): string {
  const labels = {
    [ReportFormat.PDF]: "PDF",
    [ReportFormat.EXCEL]: "Excel",
    [ReportFormat.CSV]: "CSV",
    [ReportFormat.JSON]: "JSON",
  };
  return labels[format] || format;
}

export function getReportStatusColor(status: ReportStatus): string {
  const colors = {
    [ReportStatus.PENDING]: "bg-yellow-100 text-yellow-800",
    [ReportStatus.GENERATING]: "bg-blue-100 text-blue-800",
    [ReportStatus.COMPLETED]: "bg-green-100 text-green-800",
    [ReportStatus.FAILED]: "bg-red-100 text-red-800",
    [ReportStatus.EXPIRED]: "bg-gray-100 text-gray-800",
  };
  return colors[status] || "bg-gray-100 text-gray-800";
}

export function getReportTypeIcon(type: ReportType): string {
  const icons = {
    [ReportType.FINANCIAL]: "💰",
    [ReportType.APPOINTMENTS]: "📅",
    [ReportType.USERS]: "👥",
    [ReportType.ANALYTICS]: "📊",
    [ReportType.CUSTOM]: "📋",
  };
  return icons[type] || "📋";
}

export function getReportFormatIcon(format: ReportFormat): string {
  const icons = {
    [ReportFormat.PDF]: "📄",
    [ReportFormat.EXCEL]: "📊",
    [ReportFormat.CSV]: "📋",
    [ReportFormat.JSON]: "🔧",
  };
  return icons[format] || "📄";
}
