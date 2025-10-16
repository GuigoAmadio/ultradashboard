// Tipos para Analytics

export interface AnalyticsData {
  clientId: string;
  period: string;
  metrics: {
    totalUsers: number;
    activeUsers: number;
    totalAppointments: number;
    totalTransactions: number;
    totalRevenue: number;
    totalExpenses: number;
    netProfit: number;
    conversionRate: number;
    averageOrderValue: number;
    customerRetentionRate: number;
  };
  trends: {
    users: TimeSeriesData[];
    appointments: TimeSeriesData[];
    revenue: TimeSeriesData[];
    expenses: TimeSeriesData[];
  };
  breakdowns: {
    byService: CategoryBreakdown[];
    byCategory: CategoryBreakdown[];
    byUser: UserBreakdown[];
    byStatus: StatusBreakdown[];
  };
  insights: AnalyticsInsight[];
}

export interface TimeSeriesData {
  date: string;
  value: number;
  label?: string;
}

export interface CategoryBreakdown {
  category: string;
  value: number;
  percentage: number;
  count: number;
  trend: number; // % change from previous period
}

export interface UserBreakdown {
  userId: string;
  userName: string;
  userEmail: string;
  value: number;
  count: number;
  percentage: number;
}

export interface StatusBreakdown {
  status: string;
  count: number;
  percentage: number;
  trend: number;
}

export interface AnalyticsInsight {
  id: string;
  type: InsightType;
  title: string;
  description: string;
  impact: InsightImpact;
  recommendation?: string;
  data: Record<string, unknown>;
  createdAt: string;
}

export enum InsightType {
  PERFORMANCE = "PERFORMANCE",
  TREND = "TREND",
  ANOMALY = "ANOMALY",
  OPPORTUNITY = "OPPORTUNITY",
  WARNING = "WARNING",
}

export enum InsightImpact {
  POSITIVE = "POSITIVE",
  NEGATIVE = "NEGATIVE",
  NEUTRAL = "NEUTRAL",
}

export interface AnalyticsFilters {
  startDate?: string;
  endDate?: string;
  period?: "day" | "week" | "month" | "quarter" | "year";
  serviceId?: string;
  userId?: string;
  category?: string;
  includeInsights?: boolean;
}

export interface AnalyticsReport {
  id: string;
  clientId: string;
  name: string;
  description?: string;
  filters: AnalyticsFilters;
  data: AnalyticsData;
  generatedAt: string;
  generatedBy: string;
}

// Funções auxiliares
export function getInsightTypeLabel(type: InsightType): string {
  const labels = {
    [InsightType.PERFORMANCE]: "Performance",
    [InsightType.TREND]: "Tendência",
    [InsightType.ANOMALY]: "Anomalia",
    [InsightType.OPPORTUNITY]: "Oportunidade",
    [InsightType.WARNING]: "Aviso",
  };
  return labels[type] || type;
}

export function getInsightImpactLabel(impact: InsightImpact): string {
  const labels = {
    [InsightImpact.POSITIVE]: "Positivo",
    [InsightImpact.NEGATIVE]: "Negativo",
    [InsightImpact.NEUTRAL]: "Neutro",
  };
  return labels[impact] || impact;
}

export function getInsightImpactColor(impact: InsightImpact): string {
  const colors = {
    [InsightImpact.POSITIVE]: "text-green-600 bg-green-100",
    [InsightImpact.NEGATIVE]: "text-red-600 bg-red-100",
    [InsightImpact.NEUTRAL]: "text-gray-600 bg-gray-100",
  };
  return colors[impact] || "text-gray-600 bg-gray-100";
}

export function getInsightTypeIcon(type: InsightType): string {
  const icons = {
    [InsightType.PERFORMANCE]: "📊",
    [InsightType.TREND]: "📈",
    [InsightType.ANOMALY]: "⚠️",
    [InsightType.OPPORTUNITY]: "💡",
    [InsightType.WARNING]: "🚨",
  };
  return icons[type] || "📊";
}
