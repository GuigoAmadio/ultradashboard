"use client";

import {
  useDatabaseStats,
  useTablesInfo,
  useDatabaseHealth,
  useActiveConnections,
  useVacuumTable,
  useAnalyzeTable,
} from "@/hooks/use-database";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Database,
  Activity,
  HardDrive,
  Users,
  CheckCircle,
  XCircle,
  Loader2,
  AlertTriangle,
  RefreshCw,
  Zap,
  Filter,
} from "lucide-react";
import { useState, useEffect } from "react";
import { getClientsForDashboard } from "@/actions/clients";
import type { Client } from "@/types/clients";

export function DatabaseDashboard() {
  const [selectedClientId, setSelectedClientId] = useState<string | null>(null);
  const [clients, setClients] = useState<Client[]>([]);
  const [loadingClients, setLoadingClients] = useState(true);

  // Carregar lista de clientes
  useEffect(() => {
    async function loadClients() {
      try {
        const response = await getClientsForDashboard("");
        if (response.success && response.data) {
          setClients(response.data);
        }
      } catch (error) {
        console.error("Erro ao carregar clientes:", error);
      } finally {
        setLoadingClients(false);
      }
    }
    loadClients();
  }, []);

  const {
    data: stats,
    isLoading: statsLoading,
    error: statsError,
  } = useDatabaseStats(selectedClientId || undefined);
  const {
    data: tables,
    isLoading: tablesLoading,
    error: tablesError,
  } = useTablesInfo(selectedClientId || undefined);
  const {
    data: health,
    isLoading: healthLoading,
    error: healthError,
  } = useDatabaseHealth(selectedClientId || undefined);
  const {
    data: connections,
    isLoading: connectionsLoading,
    error: connectionsError,
  } = useActiveConnections(selectedClientId || undefined);

  const vacuumMutation = useVacuumTable();
  const analyzeMutation = useAnalyzeTable();

  const [selectedTable, setSelectedTable] = useState<string | null>(null);

  const isLoading =
    statsLoading || tablesLoading || healthLoading || connectionsLoading;
  const hasError = statsError || tablesError || healthError || connectionsError;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-12">
        <Loader2 className="w-12 h-12 animate-spin text-blue-600" />
        <span className="ml-3 text-lg">Carregando dados do banco...</span>
      </div>
    );
  }

  if (hasError) {
    return (
      <div className="text-center p-12">
        <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-red-600 mb-2">
          Erro ao carregar dados do banco
        </h3>
        <p className="text-red-500">
          {statsError?.toString() ||
            tablesError?.toString() ||
            healthError?.toString() ||
            connectionsError?.toString() ||
            "Erro desconhecido"}
        </p>
      </div>
    );
  }

  const handleVacuum = async (tableName: string) => {
    if (
      confirm(
        `Deseja executar VACUUM na tabela ${tableName}? Isso pode demorar alguns minutos.`
      )
    ) {
      try {
        await vacuumMutation.mutateAsync(tableName);
        alert(`VACUUM executado com sucesso na tabela ${tableName}`);
      } catch (error) {
        alert(`Erro ao executar VACUUM: ${error}`);
      }
    }
  };

  const handleAnalyze = async (tableName: string) => {
    try {
      await analyzeMutation.mutateAsync(tableName);
      alert(`ANALYZE executado com sucesso na tabela ${tableName}`);
    } catch (error) {
      alert(`Erro ao executar ANALYZE: ${error}`);
    }
  };

  return (
    <div className="space-y-6">
      {/* Filtro de Clientes */}
      <Card className="border-blue-200 bg-blue-50/50">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2 text-blue-900">
            <Filter className="w-5 h-5" />
            <span>Filtrar por Cliente</span>
          </CardTitle>
          <CardDescription>
            Selecione um cliente para visualizar dados específicos ou deixe em
            branco para ver todos
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loadingClients ? (
            <div className="flex items-center space-x-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span className="text-sm">Carregando clientes...</span>
            </div>
          ) : (
            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setSelectedClientId(null)}
                className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                  selectedClientId === null
                    ? "bg-blue-600 text-white shadow-md"
                    : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-100"
                }`}
              >
                Todos os Clientes
              </button>
              {clients.map((client) => (
                <button
                  key={client.id}
                  onClick={() => setSelectedClientId(client.id)}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedClientId === client.id
                      ? "bg-blue-600 text-white shadow-md"
                      : "bg-white text-gray-700 border border-gray-300 hover:bg-gray-100"
                  }`}
                >
                  {client.name}
                </button>
              ))}
            </div>
          )}
          {selectedClientId && (
            <div className="mt-4 p-3 bg-blue-100 border border-blue-300 rounded-lg">
              <p className="text-sm text-blue-800">
                <strong>Filtro Ativo:</strong> Os dados exibidos abaixo são
                apenas do cliente selecionado.
              </p>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Status de Saúde */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            {health?.connected ? (
              <CheckCircle className="w-5 h-5 text-green-500" />
            ) : (
              <XCircle className="w-5 h-5 text-red-500" />
            )}
            <span>Status do Banco de Dados</span>
          </CardTitle>
          <CardDescription>Estado atual da conexão PostgreSQL</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <span className="text-sm text-gray-600">Status:</span>
              <p className="text-lg font-bold text-green-600">
                {health?.status || "Desconhecido"}
              </p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Versão:</span>
              <p className="text-lg font-bold">{health?.pg_version || "N/A"}</p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Database:</span>
              <p className="text-lg font-bold">
                {health?.current_database || "N/A"}
              </p>
            </div>
            <div>
              <span className="text-sm text-gray-600">Tempo de Resposta:</span>
              <p className="text-lg font-bold">
                {health?.response_time ? `${health.response_time}ms` : "N/A"}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Estatísticas Principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Conexões Totais
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stats?.total_connections || 0}
            </div>
            <p className="text-xs text-muted-foreground">
              Máximo: {stats?.max_connections || 0}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Conexões Ativas
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {stats?.active_connections || 0}
            </div>
            <p className="text-xs text-muted-foreground">
              Idle: {stats?.idle_connections || 0}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Tamanho do Banco
            </CardTitle>
            <HardDrive className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stats?.database_size || "N/A"}
            </div>
            <p className="text-xs text-muted-foreground">
              Total: {stats?.total_size || "N/A"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total de Tabelas
            </CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats?.tables_count || 0}</div>
            <p className="text-xs text-muted-foreground">
              Uptime:{" "}
              {stats?.uptime ? `${Math.round(stats.uptime / 3600)}h` : "N/A"}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              {stats?.filtered_by_client
                ? "Registros do Cliente"
                : "Total de Registros"}
            </CardTitle>
            <Database className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {stats?.total_records?.toLocaleString() || 0}
            </div>
            <p className="text-xs text-muted-foreground">
              {stats?.filtered_by_client ? "Filtrado" : "Todos os clientes"}
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabelas do Banco */}
      <Card>
        <CardHeader>
          <CardTitle>Tabelas do Banco de Dados</CardTitle>
          <CardDescription>
            Informações sobre tamanho e quantidade de registros
          </CardDescription>
        </CardHeader>
        <CardContent>
          {tablesLoading ? (
            <div className="flex items-center justify-center p-8">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
          ) : tables && tables.length > 0 ? (
            <div className="space-y-3">
              {tables.map((table, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 border rounded-lg hover:bg-gray-50 transition-colors"
                >
                  <div className="flex-1">
                    <div className="flex items-center space-x-2">
                      <Database className="w-4 h-4 text-gray-500" />
                      <span className="font-medium">{table.table_name}</span>
                      <Badge variant="secondary">{table.schema}</Badge>
                    </div>
                    <div className="mt-2 grid grid-cols-3 gap-4 text-sm text-gray-600">
                      <div>
                        <span className="text-xs">Registros:</span>
                        <p className="font-semibold">
                          {table.row_count?.toLocaleString() || 0}
                        </p>
                      </div>
                      <div>
                        <span className="text-xs">Tamanho:</span>
                        <p className="font-semibold">{table.total_size}</p>
                      </div>
                      <div>
                        <span className="text-xs">Índices:</span>
                        <p className="font-semibold">{table.indexes_size}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleAnalyze(table.table_name)}
                      disabled={analyzeMutation.isPending}
                      className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors disabled:opacity-50"
                      title="Analisar tabela"
                    >
                      <Zap className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => handleVacuum(table.table_name)}
                      disabled={vacuumMutation.isPending}
                      className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition-colors disabled:opacity-50"
                      title="Executar VACUUM"
                    >
                      <RefreshCw className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-8">
              Nenhuma tabela encontrada
            </p>
          )}
        </CardContent>
      </Card>

      {/* Conexões Ativas */}
      <Card>
        <CardHeader>
          <CardTitle>Conexões Ativas</CardTitle>
          <CardDescription>
            Conexões atualmente abertas no banco de dados
          </CardDescription>
        </CardHeader>
        <CardContent>
          {connectionsLoading ? (
            <div className="flex items-center justify-center p-8">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>
          ) : connections && connections.length > 0 ? (
            <div className="space-y-3">
              {connections.slice(0, 10).map((conn, index) => (
                <div key={index} className="p-4 border rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <Badge
                        variant={
                          conn.state === "active" ? "secondary" : "outline"
                        }
                      >
                        {conn.state}
                      </Badge>
                      <span className="text-sm font-medium">
                        {conn.application_name || "N/A"}
                      </span>
                    </div>
                    <span className="text-xs text-gray-500">
                      {conn.database}
                    </span>
                  </div>
                  {conn.query && conn.query !== "<IDLE>" && (
                    <div className="mt-2 p-2 bg-gray-50 rounded text-xs font-mono overflow-x-auto">
                      {conn.query.substring(0, 100)}
                      {conn.query.length > 100 && "..."}
                    </div>
                  )}
                </div>
              ))}
              {connections.length > 10 && (
                <p className="text-center text-sm text-gray-500">
                  ... e mais {connections.length - 10} conexões
                </p>
              )}
            </div>
          ) : (
            <p className="text-center text-gray-500 py-8">
              Nenhuma conexão ativa
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
