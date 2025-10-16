"use server";

import { serverGet } from "@/lib/server-api";
import type { ApiResponse } from "@/types/api";

// ========================================
// 📊 TIPOS PARA INFORMAÇÕES DO BANCO
// ========================================

export interface DatabaseStats {
  total_connections: number;
  active_connections: number;
  idle_connections: number;
  max_connections: number;
  database_size: string;
  tables_count: number;
  total_size: string;
  uptime: number;
  total_records?: number;
  filtered_by_client?: boolean;
}

export interface TableInfo {
  table_name: string;
  row_count: number;
  total_size: string;
  indexes_size: string;
  table_size: string;
  schema: string;
}

export interface DatabaseHealth {
  status: string;
  connected: boolean;
  response_time: number;
  version: string;
  current_database: string;
  current_user: string;
  pg_version: string;
}

export interface ConnectionInfo {
  database: string;
  user: string;
  application_name: string;
  client_addr: string;
  state: string;
  query: string;
  query_start: string;
  state_change: string;
}

// ========================================
// 📡 SERVER ACTIONS
// ========================================

/**
 * Buscar estatísticas gerais do banco de dados
 */
export async function getDatabaseStats(
  clientId?: string
): Promise<ApiResponse<DatabaseStats>> {
  try {
    console.log(
      "🔍 [database.ts] Buscando estatísticas do banco de dados: ",
      clientId
    );
    return await serverGet<DatabaseStats>("/database/stats", clientId);
  } catch (error) {
    console.error("Erro ao buscar estatísticas do banco:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar estatísticas do banco de dados",
    };
  }
}

/**
 * Buscar informações sobre as tabelas
 */
export async function getTablesInfo(
  clientId?: string
): Promise<ApiResponse<TableInfo[]>> {
  try {
    console.log(
      "🔍 [database.ts] Buscando informações das tabelas: ",
      clientId
    );
    return await serverGet<TableInfo[]>("/database/tables", clientId);
  } catch (error) {
    console.error("Erro ao buscar informações das tabelas:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar informações das tabelas",
    };
  }
}

/**
 * Buscar saúde do banco de dados
 */
export async function getDatabaseHealth(
  clientId?: string
): Promise<ApiResponse<DatabaseHealth>> {
  try {
    console.log(
      "🔍 [database.ts] Verificando saúde do banco de dados: ",
      clientId
    );
    return await serverGet<DatabaseHealth>("/database/health", clientId);
  } catch (error) {
    console.error("Erro ao verificar saúde do banco:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao verificar saúde do banco de dados",
    };
  }
}

/**
 * Buscar conexões ativas
 */
export async function getActiveConnections(
  clientId?: string
): Promise<ApiResponse<ConnectionInfo[]>> {
  try {
    console.log("🔍 [database.ts] Buscando conexões ativas: ", clientId);
    return await serverGet<ConnectionInfo[]>("/database/connections", clientId);
  } catch (error) {
    console.error("Erro ao buscar conexões ativas:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar conexões ativas",
    };
  }
}

/**
 * Executar VACUUM em uma tabela
 */
export async function vacuumTable(
  tableName: string,
  clientId?: string
): Promise<ApiResponse<{ message: string }>> {
  try {
    console.log(
      `🔍 [database.ts] Executando VACUUM na tabela: ${tableName} - ${clientId}`
    );
    return await serverGet<{ message: string }>(
      `/database/vacuum/${tableName}`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao executar VACUUM:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao executar VACUUM",
    };
  }
}

/**
 * Analisar uma tabela
 */
export async function analyzeTable(
  tableName: string,
  clientId?: string
): Promise<ApiResponse<{ message: string }>> {
  try {
    console.log(
      `🔍 [database.ts] Executando ANALYZE na tabela: ${tableName} - ${clientId}`
    );
    return await serverGet<{ message: string }>(
      `/database/analyze/${tableName}`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao executar ANALYZE:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao executar ANALYZE",
    };
  }
}
