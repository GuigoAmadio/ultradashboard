import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getDatabaseStats,
  getTablesInfo,
  getDatabaseHealth,
  getActiveConnections,
  vacuumTable,
  analyzeTable,
  type DatabaseStats,
  type TableInfo,
  type DatabaseHealth,
  type ConnectionInfo,
} from "@/actions/database";

/**
 * Hook para buscar estatísticas do banco de dados
 */
export function useDatabaseStats(clientId?: string) {
  return useQuery({
    queryKey: ["database-stats", clientId],
    queryFn: async (): Promise<DatabaseStats | null> => {
      const response = await getDatabaseStats(clientId);
      return response.success ? response.data : null;
    },
    refetchInterval: 30000, // Atualizar a cada 30 segundos
    staleTime: 10000,
  });
}

/**
 * Hook para buscar informações das tabelas
 */
export function useTablesInfo(clientId?: string) {
  return useQuery({
    queryKey: ["tables-info", clientId],
    queryFn: async (): Promise<TableInfo[] | null> => {
      const response = await getTablesInfo(clientId);
      return response.success ? response.data : null;
    },
    refetchInterval: 60000, // Atualizar a cada 1 minuto
  });
}

/**
 * Hook para buscar saúde do banco de dados
 */
export function useDatabaseHealth(clientId?: string) {
  return useQuery({
    queryKey: ["database-health", clientId],
    queryFn: async (): Promise<DatabaseHealth | null> => {
      const response = await getDatabaseHealth(clientId);
      return response.success ? response.data : null;
    },
    refetchInterval: 15000, // Atualizar a cada 15 segundos
  });
}

/**
 * Hook para buscar conexões ativas
 */
export function useActiveConnections(clientId?: string) {
  return useQuery({
    queryKey: ["active-connections", clientId],
    queryFn: async (): Promise<ConnectionInfo[] | null> => {
      const response = await getActiveConnections(clientId);
      return response.success ? response.data : null;
    },
    refetchInterval: 10000, // Atualizar a cada 10 segundos
  });
}

/**
 * Hook para executar VACUUM em uma tabela
 */
export function useVacuumTable(clientId?: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (tableName: string) => {
      const response = await vacuumTable(tableName, clientId);
      if (!response.success) {
        throw new Error(response.error || "Erro ao executar VACUUM");
      }
      return response.data;
    },
    onSuccess: () => {
      // Invalidar queries relacionadas para atualizar os dados
      queryClient.invalidateQueries({ queryKey: ["tables-info", clientId] });
      queryClient.invalidateQueries({ queryKey: ["database-stats", clientId] });
    },
  });
}

/**
 * Hook para executar ANALYZE em uma tabela
 */
export function useAnalyzeTable(clientId?: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (tableName: string) => {
      const response = await analyzeTable(tableName, clientId);
      if (!response.success) {
        throw new Error(response.error || "Erro ao executar ANALYZE");
      }
      return response.data;
    },
    onSuccess: () => {
      // Invalidar queries relacionadas para atualizar os dados
      queryClient.invalidateQueries({ queryKey: ["tables-info", clientId] });
    },
  });
}
