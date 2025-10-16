"use client";

import { useMetrics, useDashboardStats } from "@/hooks/use-metrics";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Activity,
  Users,
  Clock,
  AlertTriangle,
  Database,
  Zap,
  TrendingUp,
  TrendingDown,
  Loader2,
} from "lucide-react";

export function MetricsDisplay() {
  const {
    data: metrics,
    isLoading: metricsLoading,
    error: metricsError,
  } = useMetrics();
  const {
    data: stats,
    isLoading: statsLoading,
    error: statsError,
  } = useDashboardStats();

  // 🔍 Debug: Verificar dados recebidos
  console.log("📊 [MetricsDisplay] Dados recebidos:", {
    metrics,
    stats,
    metricsLoading,
    statsLoading,
    metricsError,
    statsError,
  });

  if (metricsLoading || statsLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <Loader2 className="w-8 h-8 animate-spin" />
        <span className="ml-2">Carregando métricas...</span>
      </div>
    );
  }

  if (metricsError || statsError) {
    return (
      <div className="text-center p-8">
        <AlertTriangle className="w-12 h-12 text-red-500 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-red-600 mb-2">
          Erro ao carregar métricas
        </h3>
        <p className="text-red-500">
          {metricsError?.message || statsError?.message || "Erro desconhecido"}
        </p>
      </div>
    );
  }

  if (!metrics || !stats) {
    return (
      <div className="text-center p-8">
        <AlertTriangle className="w-12 h-12 text-yellow-500 mx-auto mb-4" />
        <h3 className="text-lg font-semibold text-yellow-600 mb-2">
          Nenhum dado disponível
        </h3>
        <p className="text-yellow-600">
          Não foi possível obter métricas do sistema.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Cards principais */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total de Requisições
            </CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stats.total_requests.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              Requisições HTTP totais
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Usuários Ativos
            </CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.active_users}</div>
            <p className="text-xs text-muted-foreground">Usuários conectados</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Tempo de Resposta
            </CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stats.average_response_time.toFixed(0)}ms
            </div>
            <p className="text-xs text-muted-foreground">
              Tempo médio de resposta
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Taxa de Erro</CardTitle>
            <AlertTriangle className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {stats.error_rate < 5 ? (
                <span className="text-green-600">
                  {stats.error_rate.toFixed(1)}%
                </span>
              ) : stats.error_rate < 10 ? (
                <span className="text-yellow-600">
                  {stats.error_rate.toFixed(1)}%
                </span>
              ) : (
                <span className="text-red-600">
                  {stats.error_rate.toFixed(1)}%
                </span>
              )}
            </div>
            <p className="text-xs text-muted-foreground">
              Requisições com erro
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Métricas secundárias */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Database className="w-5 h-5" />
              <span>Cache Performance</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Hit Rate:</span>
                <Badge
                  variant={
                    stats.cache_hit_rate > 80 ? "secondary" : "destructive"
                  }
                >
                  {stats.cache_hit_rate.toFixed(1)}%
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Status:</span>
                <Badge
                  variant={
                    stats.cache_hit_rate > 80 ? "secondary" : "destructive"
                  }
                >
                  {stats.cache_hit_rate > 80 ? "Excelente" : "Atenção"}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Zap className="w-5 h-5" />
              <span>Uptime</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="text-2xl font-bold">
                {Math.round(stats.uptime / 3600)}h
              </div>
              <p className="text-xs text-muted-foreground">Tempo online</p>
              <Badge
                variant="secondary"
                className="bg-green-100 text-green-800"
              >
                Sistema estável
              </Badge>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TrendingUp className="w-5 h-5" />
              <span>Performance</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-sm">Status Geral:</span>
                <Badge
                  variant="secondary"
                  className="bg-green-100 text-green-800"
                >
                  Ótimo
                </Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-sm">Última atualização:</span>
                <span className="text-xs text-muted-foreground">
                  {new Date(stats.last_updated).toLocaleTimeString()}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Detalhes das requisições HTTP */}
      {metrics.http_requests && metrics.http_requests.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Requisições HTTP por Status</CardTitle>
            <CardDescription>
              Distribuição das requisições por código de status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {metrics.http_requests.map((req: any, index: number) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 border rounded-lg"
                >
                  <div className="flex items-center space-x-3">
                    <Badge
                      variant={
                        req.status.startsWith("2")
                          ? "secondary"
                          : req.status.startsWith("4")
                            ? "destructive"
                            : req.status.startsWith("5")
                              ? "destructive"
                              : "secondary"
                      }
                    >
                      {req.status}
                    </Badge>
                    <span className="text-sm font-medium">
                      {req.method || "GET"} {req.path || "/"}
                    </span>
                  </div>
                  <div className="text-sm font-bold">
                    {req.total} requisições
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
