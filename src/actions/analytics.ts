"use server";

import { serverGet, serverPost } from "@/lib/server-api";
import type { ApiResponse } from "@/types/api";

// Tipos para Analytics
export interface AnalyticsMetrics {
  totalUsers: number;
  activeUsers: number;
  totalSessions: number;
  averageSessionDuration: number;
  bounceRate: number;
  conversionRate: number;
  revenue: number;
  orders: number;
  pageViews: number;
  uniqueVisitors: number;
}

export interface AnalyticsTimeSeries {
  date: string;
  users: number;
  sessions: number;
  pageViews: number;
  revenue?: number;
  orders?: number;
}

export interface AnalyticsFilters {
  startDate?: string;
  endDate?: string;
  limit?: string;
  metric?: string;
  groupBy?: "day" | "week" | "month";
  clientId?: string;
}

export interface AnalyticsResponse {
  metrics: AnalyticsMetrics;
  timeSeries: AnalyticsTimeSeries[];
  topPages: Array<{
    page: string;
    views: number;
    uniqueViews: number;
    bounceRate: number;
  }>;
  topSources: Array<{
    source: string;
    visits: number;
    conversions: number;
  }>;
  deviceBreakdown: Array<{
    device: string;
    percentage: number;
    users: number;
  }>;
  locationBreakdown: Array<{
    location: string;
    users: number;
    percentage: number;
  }>;
}

// Actions
export async function getAnalyticsMetrics(
  filters: AnalyticsFilters = {}
): Promise<ApiResponse<AnalyticsResponse>> {
  try {
    const queryParams = new URLSearchParams();

    if (filters.startDate) queryParams.set("startDate", filters.startDate);
    if (filters.endDate) queryParams.set("endDate", filters.endDate);
    if (filters.metric) queryParams.set("metric", filters.metric);
    if (filters.groupBy) queryParams.set("groupBy", filters.groupBy);

    const url = `/analytics/metrics${queryParams.toString() ? `?${queryParams.toString()}` : ""}`;

    return await serverGet<AnalyticsResponse>(url, filters.clientId);
  } catch (error) {
    console.error("❌ Erro ao buscar métricas de analytics:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Erro desconhecido",
      data: null,
    };
  }
}

export async function getAnalyticsTimeSeries(
  filters: AnalyticsFilters = {}
): Promise<ApiResponse<AnalyticsTimeSeries[]>> {
  try {
    const queryParams = new URLSearchParams();

    if (filters.startDate) queryParams.set("startDate", filters.startDate);
    if (filters.endDate) queryParams.set("endDate", filters.endDate);
    if (filters.metric) queryParams.set("metric", filters.metric);
    if (filters.groupBy) queryParams.set("groupBy", filters.groupBy);

    const url = `/analytics/time-series${queryParams.toString() ? `?${queryParams.toString()}` : ""}`;

    return await serverGet<AnalyticsTimeSeries[]>(url, filters.clientId);
  } catch (error) {
    console.error("❌ Erro ao buscar série temporal de analytics:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Erro desconhecido",
      data: null,
    };
  }
}

export async function getAnalyticsTopPages(
  filters: AnalyticsFilters = {}
): Promise<
  ApiResponse<
    Array<{
      page: string;
      views: number;
      uniqueViews: number;
      bounceRate: number;
    }>
  >
> {
  try {
    const queryParams = new URLSearchParams();

    if (filters.startDate) queryParams.set("startDate", filters.startDate);
    if (filters.endDate) queryParams.set("endDate", filters.endDate);
    if (filters.limit) queryParams.set("limit", filters.limit.toString());

    const url = `/analytics/top-pages${queryParams.toString() ? `?${queryParams.toString()}` : ""}`;

    return await serverGet<
      Array<{
        page: string;
        views: number;
        uniqueViews: number;
        bounceRate: number;
      }>
    >(url, filters.clientId);
  } catch (error) {
    console.error("❌ Erro ao buscar páginas mais visitadas:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Erro desconhecido",
      data: null,
    };
  }
}

export async function getAnalyticsTopSources(
  filters: AnalyticsFilters = {}
): Promise<
  ApiResponse<Array<{ source: string; visits: number; conversions: number }>>
> {
  try {
    const queryParams = new URLSearchParams();

    if (filters.startDate) queryParams.set("startDate", filters.startDate);
    if (filters.endDate) queryParams.set("endDate", filters.endDate);
    if (filters.limit) queryParams.set("limit", filters.limit.toString());

    const url = `/analytics/top-sources${queryParams.toString() ? `?${queryParams.toString()}` : ""}`;

    return await serverGet<
      Array<{ source: string; visits: number; conversions: number }>
    >(url, filters.clientId);
  } catch (error) {
    console.error("❌ Erro ao buscar principais fontes de tráfego:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Erro desconhecido",
      data: null,
    };
  }
}

export async function getAnalyticsDeviceBreakdown(
  filters: AnalyticsFilters = {}
): Promise<
  ApiResponse<Array<{ device: string; percentage: number; users: number }>>
> {
  try {
    const queryParams = new URLSearchParams();

    if (filters.startDate) queryParams.set("startDate", filters.startDate);
    if (filters.endDate) queryParams.set("endDate", filters.endDate);

    const url = `/analytics/device-breakdown${queryParams.toString() ? `?${queryParams.toString()}` : ""}`;

    return await serverGet<
      Array<{ device: string; percentage: number; users: number }>
    >(url, filters.clientId);
  } catch (error) {
    console.error("❌ Erro ao buscar breakdown de dispositivos:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Erro desconhecido",
      data: null,
    };
  }
}

export async function getAnalyticsLocationBreakdown(
  filters: AnalyticsFilters = {}
): Promise<
  ApiResponse<Array<{ location: string; users: number; percentage: number }>>
> {
  try {
    const queryParams = new URLSearchParams();

    if (filters.startDate) queryParams.set("startDate", filters.startDate);
    if (filters.endDate) queryParams.set("endDate", filters.endDate);
    if (filters.limit) queryParams.set("limit", filters.limit.toString());

    const url = `/analytics/location-breakdown${queryParams.toString() ? `?${queryParams.toString()}` : ""}`;

    return await serverGet<
      Array<{ location: string; users: number; percentage: number }>
    >(url, filters.clientId);
  } catch (error) {
    console.error("❌ Erro ao buscar breakdown de localização:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Erro desconhecido",
      data: null,
    };
  }
}

export async function exportAnalyticsData(
  filters: AnalyticsFilters = {},
  format: "csv" | "json" = "csv"
): Promise<ApiResponse<{ downloadUrl: string }>> {
  try {
    const data = {
      ...filters,
      format,
    };

    return await serverPost<{ downloadUrl: string }>(
      "/analytics/export",
      data,
      filters.clientId
    );
  } catch (error) {
    console.error("❌ Erro ao exportar dados de analytics:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Erro desconhecido",
      data: null,
    };
  }
}

export async function trackEvent(
  eventName: string,
  eventData: Record<string, any> = {},
  clientId?: string
): Promise<ApiResponse<void>> {
  try {
    const data = {
      eventName,
      eventData,
      timestamp: new Date().toISOString(),
    };

    return await serverPost<void>("/analytics/track", data, clientId);
  } catch (error) {
    console.error("❌ Erro ao rastrear evento:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Erro desconhecido",
      data: null,
    };
  }
}

export interface Report {
  id: string;
  title: string;
  description?: string;
  reportType: string;
  period: string;
  status: "pending" | "generating" | "completed" | "failed";
  fileUrl?: string;
  createdAt: string;
  generatedAt?: string;
}

export async function getReportsByClient(
  clientId: string
): Promise<ApiResponse<Report[]>> {
  try {
    return await serverGet<Report[]>(
      `/analytics/reports?clientId=${clientId}`,
      clientId
    );
  } catch (error) {
    console.error("❌ Erro ao buscar relatórios:", error);
    return {
      success: false,
      error: error instanceof Error ? error.message : "Erro desconhecido",
      data: null,
    };
  }
}
