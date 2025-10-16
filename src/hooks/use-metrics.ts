import { useQuery } from "@tanstack/react-query";
import {
  getMetrics,
  getDashboardStats,
  getHttpRequests,
  getCacheMetrics,
  getSystemHealth,
  type MetricsData,
  type DashboardStats,
} from "@/actions/metrics";

/**
 * ✅ REFATORADO: Agora usa Server Actions com autenticação via cookies
 *
 * Benefícios:
 * - Acesso aos cookies HTTP-only (auth_token, client_id)
 * - Autenticação automática via server-api.ts
 * - Suporte a impersonation para SUPER_ADMIN
 * - Não expõe tokens no client-side
 */

export function useMetrics(clientId?: string) {
  return useQuery({
    queryKey: ["metrics", clientId],
    queryFn: async (): Promise<MetricsData | null> => {
      const response = await getMetrics(clientId);
      return response.success ? response.data : null;
    },
    refetchInterval: 30000, // Atualizar a cada 30 segundos
    staleTime: 10000, // Considerar dados obsoletos após 10 segundos
  });
}

export function useDashboardStats(clientId?: string) {
  return useQuery({
    queryKey: ["dashboard-stats", clientId],
    queryFn: async (): Promise<DashboardStats | null> => {
      const response = await getDashboardStats(clientId);
      return response.success ? response.data : null;
    },
    refetchInterval: 30000,
    staleTime: 10000,
  });
}

export function useHttpRequests(clientId?: string) {
  return useQuery({
    queryKey: ["http-requests", clientId],
    queryFn: async () => {
      const response = await getHttpRequests(clientId);
      return response.success ? response.data : [];
    },
    refetchInterval: 30000,
  });
}

export function useCacheMetrics(clientId?: string) {
  return useQuery({
    queryKey: ["cache-metrics", clientId],
    queryFn: async () => {
      const response = await getCacheMetrics(clientId);
      return response.success
        ? response.data
        : {
            hit_rate: 0,
            hits: 0,
            misses: 0,
            keys: 0,
          };
    },
    refetchInterval: 30000,
  });
}

export function useSystemHealth(clientId?: string) {
  return useQuery({
    queryKey: ["system-health", clientId],
    queryFn: async () => {
      const response = await getSystemHealth(clientId);
      return response.success ? response.data : null;
    },
    refetchInterval: 30000,
  });
}
