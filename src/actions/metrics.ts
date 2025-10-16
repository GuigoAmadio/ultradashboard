"use server";

import { serverGet } from "@/lib/server-api";
import type { ApiResponse } from "@/types/api";

// ========================================
// 📊 TIPOS PARA MÉTRICAS PROMETHEUS
// ========================================

export interface PrometheusMetric {
  name: string;
  help: string;
  type: "counter" | "gauge" | "histogram" | "summary";
  values: Array<{
    value: number;
    labels: Record<string, string>;
  }>;
  aggregator: string;
}

export interface PrometheusMetricsResponse {
  success: boolean;
  data: PrometheusMetric[];
  message: string | null;
  error: string | null;
}

export interface MetricsData {
  http_requests?: Array<{
    method: string;
    path: string;
    status: string;
    total: number;
  }>;
  http_durations?: Array<{
    method: string;
    path: string;
    duration: number;
  }>;
  cache_metrics?: {
    hit_rate: number;
    hits: number;
    misses: number;
    keys: number;
  };
  business_metrics?: Array<{
    client_id: string;
    users_active: number;
    appointments_today: number;
    revenue_today: number;
  }>;
  database_metrics?: {
    connections: number;
    queries_total: number;
    slow_queries: number;
  };
}

export interface DashboardStats {
  total_requests: number;
  average_response_time: number;
  error_rate: number;
  active_users: number;
  cache_hit_rate: number;
  uptime: number;
  last_updated: string;
}

export interface SystemHealth {
  status: string;
  uptime: number;
  database: {
    status: string;
    connected: boolean;
  };
  redis: {
    status: string;
    connected: boolean;
  };
  memory: {
    used: number;
    total: number;
    percentage: number;
  };
  timestamp: string;
}

// ========================================
// 🔧 FUNÇÕES AUXILIARES PARA PROCESSAR PROMETHEUS
// ========================================

function findMetric(
  metrics: PrometheusMetric[],
  name: string
): PrometheusMetric | undefined {
  return metrics.find((m) => m.name === name);
}

function getMetricValue(metric: PrometheusMetric | undefined): number {
  if (!metric || !metric.values || metric.values.length === 0) return 0;
  return metric.values.reduce((sum, v) => sum + (v.value || 0), 0);
}

function getMetricValueByLabel(
  metric: PrometheusMetric | undefined,
  labelKey: string,
  labelValue: string
): number {
  if (!metric || !metric.values) return 0;
  const found = metric.values.find((v) => v.labels[labelKey] === labelValue);
  return found?.value || 0;
}

/**
 * Processar métricas Prometheus em formato estruturado
 */
function parsePrometheusMetrics(
  prometheusMetrics: PrometheusMetric[]
): MetricsData {
  // Processar requisições HTTP
  const httpRequestsMetric = findMetric(
    prometheusMetrics,
    "http_requests_total"
  );
  const http_requests: Array<{
    method: string;
    path: string;
    status: string;
    total: number;
  }> = [];

  if (httpRequestsMetric?.values) {
    httpRequestsMetric.values.forEach((v) => {
      console.log("🔍 [parsePrometheusMetrics] Processando requisição:", v);
      http_requests.push({
        method: v.labels.method || "GET",
        path: v.labels.path || v.labels.route || "/",
        status: v.labels.status || v.labels.statusCode || "200",
        total: v.value || 0,
      });
    });
  }

  // Ordenar por quantidade de requisições (decrescente)
  http_requests.sort((a, b) => b.total - a.total);

  console.log(
    "✅ [parsePrometheusMetrics] Requisições processadas (ordenadas):",
    http_requests
  );

  // Processar durações HTTP
  const httpDurationMetric = findMetric(
    prometheusMetrics,
    "http_request_duration_seconds"
  );
  const http_durations: Array<{
    method: string;
    path: string;
    duration: number;
  }> = [];

  if (httpDurationMetric?.values) {
    httpDurationMetric.values.forEach((v) => {
      http_durations.push({
        method: v.labels.method || "GET",
        path: v.labels.path || v.labels.route || "/",
        duration: v.value || 0,
      });
    });
  }

  // Cache metrics
  const cacheHitRate = getMetricValue(
    findMetric(prometheusMetrics, "cache_hit_rate")
  );

  // Business metrics
  const usersActive = getMetricValue(
    findMetric(prometheusMetrics, "users_active")
  );
  const appointmentsCreated = getMetricValue(
    findMetric(prometheusMetrics, "appointments_created_total")
  );

  // Database metrics
  const dbConnections = getMetricValue(
    findMetric(prometheusMetrics, "database_connections_active")
  );

  return {
    http_requests,
    http_durations,
    cache_metrics: {
      hit_rate: cacheHitRate,
      hits: 0,
      misses: 0,
      keys: 0,
    },
    business_metrics: [
      {
        client_id: "default",
        users_active: usersActive,
        appointments_today: appointmentsCreated,
        revenue_today: 0,
      },
    ],
    database_metrics: {
      connections: dbConnections,
      queries_total: 0,
      slow_queries: 0,
    },
  };
}

// ========================================
// 📡 SERVER ACTIONS
// ========================================

/**
 * Buscar métricas gerais do sistema
 */
export async function getMetrics(
  clientId?: string
): Promise<ApiResponse<MetricsData>> {
  try {
    console.log("🔍 [metrics.ts] Buscando métricas do sistema");
    const response = await serverGet<any>("/metrics/json", clientId);

    console.log(
      "🔍 [metrics.ts] Resposta do backend:",
      JSON.stringify(response, null, 2)
    );

    if (!response.success || !response.data) {
      return {
        success: false,
        data: null,
        error: "Erro ao buscar métricas",
      };
    }

    // O backend pode retornar de duas formas:
    // 1. { success: true, data: [array de métricas] }
    // 2. { success: true, data: { data: [array de métricas] } }
    let metricsArray: PrometheusMetric[];

    if (Array.isArray(response.data)) {
      // Formato direto: data é o array
      metricsArray = response.data;
    } else if (response.data.data && Array.isArray(response.data.data)) {
      // Formato aninhado: data.data é o array
      metricsArray = response.data.data;
    } else {
      console.error(
        "❌ [metrics.ts] Formato de resposta inválido:",
        response.data
      );
      return {
        success: false,
        data: null,
        error: "Formato de resposta inválido",
      };
    }

    console.log(
      "✅ [metrics.ts] Array de métricas:",
      metricsArray.length,
      "métricas encontradas"
    );

    // Processar métricas Prometheus
    const parsedMetrics = parsePrometheusMetrics(metricsArray);

    return {
      success: true,
      data: parsedMetrics,
      error: null,
    };
  } catch (error) {
    console.error("Erro ao buscar métricas:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar métricas",
    };
  }
}

/**
 * Buscar estatísticas do dashboard
 */
export async function getDashboardStats(
  clientId?: string
): Promise<ApiResponse<DashboardStats>> {
  try {
    console.log("🔍 [metrics.ts] Buscando estatísticas do dashboard");

    const [metricsResponse, healthResponse] = await Promise.all([
      getMetrics(clientId),
      serverGet<SystemHealth>("/health", clientId),
    ]);

    if (!metricsResponse.success || !healthResponse.success) {
      return {
        success: false,
        data: null,
        error: "Erro ao buscar estatísticas",
      };
    }

    const metrics = metricsResponse.data;
    const health = healthResponse.data;

    if (!metrics || !health) {
      return {
        success: false,
        data: null,
        error: "Dados de métricas ou saúde não disponíveis",
      };
    }

    // Calcular estatísticas do dashboard
    const totalRequests =
      metrics.http_requests?.reduce((sum, req) => sum + req.total, 0) || 0;

    const averageResponseTime =
      (metrics.http_durations?.reduce((sum, dur) => sum + dur.duration, 0) ||
        0) / (metrics.http_durations?.length || 1);

    const errorRequests =
      metrics.http_requests
        ?.filter(
          (req) => req.status.startsWith("4") || req.status.startsWith("5")
        )
        .reduce((sum, req) => sum + req.total, 0) || 0;

    const errorRate =
      totalRequests > 0 ? (errorRequests / totalRequests) * 100 : 0;

    const activeUsers =
      metrics.business_metrics?.reduce(
        (sum, metric) => sum + metric.users_active,
        0
      ) || 0;

    const cacheHitRate = metrics.cache_metrics?.hit_rate || 0;
    const uptime = health.uptime || 0;

    return {
      success: true,
      data: {
        total_requests: totalRequests,
        average_response_time: averageResponseTime,
        error_rate: errorRate,
        active_users: activeUsers,
        cache_hit_rate: cacheHitRate,
        uptime: uptime,
        last_updated: new Date().toISOString(),
      },
      error: null,
    };
  } catch (error) {
    console.error("Erro ao buscar estatísticas do dashboard:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar estatísticas do dashboard",
    };
  }
}

/**
 * Buscar requisições HTTP
 */
export async function getHttpRequests(
  clientId?: string
): Promise<ApiResponse<MetricsData["http_requests"]>> {
  try {
    console.log("🔍 [metrics.ts] Buscando requisições HTTP");
    const response = await getMetrics(clientId);

    if (!response.success) {
      return {
        success: false,
        data: null,
        error: response.error,
      };
    }

    return {
      success: true,
      data: response.data?.http_requests || [],
      error: null,
    };
  } catch (error) {
    console.error("Erro ao buscar requisições HTTP:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar requisições HTTP",
    };
  }
}

/**
 * Buscar métricas de cache
 */
export async function getCacheMetrics(
  clientId?: string
): Promise<ApiResponse<MetricsData["cache_metrics"]>> {
  try {
    console.log("🔍 [metrics.ts] Buscando métricas de cache");
    const response = await getMetrics(clientId);

    if (!response.success) {
      return {
        success: false,
        data: null,
        error: response.error,
      };
    }

    return {
      success: true,
      data: response.data?.cache_metrics || {
        hit_rate: 0,
        hits: 0,
        misses: 0,
        keys: 0,
      },
      error: null,
    };
  } catch (error) {
    console.error("Erro ao buscar métricas de cache:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar métricas de cache",
    };
  }
}

/**
 * Buscar saúde do sistema
 */
export async function getSystemHealth(
  clientId?: string
): Promise<ApiResponse<SystemHealth>> {
  try {
    console.log("🔍 [metrics.ts] Buscando saúde do sistema");
    return await serverGet<SystemHealth>("/health", clientId);
  } catch (error) {
    console.error("Erro ao buscar saúde do sistema:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar saúde do sistema",
    };
  }
}
