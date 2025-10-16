"use client";

import { useState, useEffect } from "react";
import { MetricsDisplay } from "@/components/metrics-display";
import { MetricsCharts } from "@/components/metrics-charts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Activity,
  Clock,
  Database,
  TrendingUp,
  RefreshCw,
  Loader2,
  HardDrive,
  Zap,
  AlertTriangle,
} from "lucide-react";

interface DetailedMetrics {
  routes: Array<{
    method: string;
    route: string;
    totalRequests: number;
    statusCodes: Record<string, number>;
  }>;
  duration: Array<{
    method: string;
    route: string;
    avgDuration: number;
    count: number;
  }>;
  size: Array<{
    method: string;
    route: string;
    avgSize: number;
    totalSize: number;
    count: number;
  }>;
  summary: {
    totalRequests: number;
    avgResponseTime: number;
    totalDataTransferred: number;
  };
}

export default function MetricsPage() {
  const [detailedMetrics, setDetailedMetrics] = useState<DetailedMetrics | null>(null);
  const [loading, setLoading] = useState(true);
  const [lastUpdate, setLastUpdate] = useState<Date>(new Date());

  const loadDetailedMetrics = async () => {
    try {
      setLoading(true);
      const response = await fetch("/api/v1/metrics/detailed");
      const data = await response.json();
      
      if (data.success && data.data) {
        setDetailedMetrics(data.data);
      }
      setLastUpdate(new Date());
    } catch (error) {
      console.error("Erro ao carregar métricas detalhadas:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDetailedMetrics();

    // Auto-refresh a cada 30 segundos
    const interval = setInterval(loadDetailedMetrics, 30000);
    return () => clearInterval(interval);
  }, []);

  const formatBytes = (bytes: number) => {
    if (bytes === 0) return "0 B";
    const k = 1024;
    const sizes = ["B", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + " " + sizes[i];
  };

  const formatDuration = (seconds: number) => {
    if (seconds < 1) return `${Math.round(seconds * 1000)} ms`;
    return `${seconds.toFixed(2)} s`;
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Métricas do Sistema</h1>
          <p className="text-gray-600 mt-1">
            Monitoramento em tempo real do desempenho e saúde do sistema
          </p>
        </div>
        <div className="flex items-center space-x-4">
          <span className="text-sm text-gray-500">
            Última atualização: {lastUpdate.toLocaleTimeString()}
          </span>
          <Button
            variant="outline"
            size="sm"
            onClick={loadDetailedMetrics}
            disabled={loading}
          >
            {loading ? (
              <Loader2 className="w-4 h-4 mr-2 animate-spin" />
            ) : (
              <RefreshCw className="w-4 h-4 mr-2" />
            )}
            Atualizar
          </Button>
        </div>
      </div>

      <MetricsDisplay />

      {/* Summary Cards */}
      {detailedMetrics && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Total de Requisições
              </CardTitle>
              <Activity className="w-4 h-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {detailedMetrics.summary.totalRequests.toLocaleString()}
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Desde o início do serviço
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Tempo de Resposta Médio
              </CardTitle>
              <Clock className="w-4 h-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {formatDuration(detailedMetrics.summary.avgResponseTime)}
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Média de todas as rotas
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">
                Dados Transferidos
              </CardTitle>
              <HardDrive className="w-4 h-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">
                {formatBytes(detailedMetrics.summary.totalDataTransferred)}
              </div>
              <p className="text-xs text-gray-500 mt-2">
                Total acumulado
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">Análise Detalhada</h2>
        <MetricsCharts />
      </div>

      {/* Route Performance Table */}
      {detailedMetrics && (
        <>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Zap className="w-5 h-5 mr-2 text-yellow-600" />
                Rotas Mais Lentas
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-semibold">Método</th>
                      <th className="text-left py-3 px-4 font-semibold">Rota</th>
                      <th className="text-right py-3 px-4 font-semibold">
                        Tempo Médio
                      </th>
                      <th className="text-right py-3 px-4 font-semibold">
                        Requisições
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...detailedMetrics.duration]
                      .sort((a, b) => b.avgDuration - a.avgDuration)
                      .slice(0, 10)
                      .map((route, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <Badge variant="outline">{route.method}</Badge>
                          </td>
                          <td className="py-3 px-4 font-mono text-sm">
                            {route.route}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <span
                              className={
                                route.avgDuration > 1
                                  ? "text-red-600 font-semibold"
                                  : route.avgDuration > 0.5
                                  ? "text-yellow-600 font-semibold"
                                  : "text-green-600"
                              }
                            >
                              {formatDuration(route.avgDuration)}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right text-gray-600">
                            {route.count}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <Database className="w-5 h-5 mr-2 text-blue-600" />
                Rotas com Maiores Payloads
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b">
                      <th className="text-left py-3 px-4 font-semibold">Método</th>
                      <th className="text-left py-3 px-4 font-semibold">Rota</th>
                      <th className="text-right py-3 px-4 font-semibold">
                        Tamanho Médio
                      </th>
                      <th className="text-right py-3 px-4 font-semibold">
                        Total Transferido
                      </th>
                      <th className="text-right py-3 px-4 font-semibold">
                        Requisições
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {[...detailedMetrics.size]
                      .sort((a, b) => b.avgSize - a.avgSize)
                      .slice(0, 10)
                      .map((route, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50">
                          <td className="py-3 px-4">
                            <Badge variant="outline">{route.method}</Badge>
                          </td>
                          <td className="py-3 px-4 font-mono text-sm">
                            {route.route}
                          </td>
                          <td className="py-3 px-4 text-right">
                            <span
                              className={
                                route.avgSize > 100000
                                  ? "text-red-600 font-semibold"
                                  : route.avgSize > 50000
                                  ? "text-yellow-600 font-semibold"
                                  : "text-green-600"
                              }
                            >
                              {formatBytes(route.avgSize)}
                            </span>
                          </td>
                          <td className="py-3 px-4 text-right text-gray-600">
                            {formatBytes(route.totalSize)}
                          </td>
                          <td className="py-3 px-4 text-right text-gray-600">
                            {route.count}
                          </td>
                        </tr>
                      ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>

          {/* Performance Alerts */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                <AlertTriangle className="w-5 h-5 mr-2 text-orange-600" />
                Alertas de Performance
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {detailedMetrics.duration
                  .filter((r) => r.avgDuration > 1)
                  .slice(0, 5)
                  .map((route, index) => (
                    <div
                      key={index}
                      className="p-4 bg-red-50 border border-red-200 rounded-lg"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-semibold text-red-900">
                            Rota Lenta Detectada
                          </p>
                          <p className="text-sm text-red-700 mt-1">
                            <span className="font-mono">{route.method} {route.route}</span>{" "}
                            está respondendo em {formatDuration(route.avgDuration)} em
                            média
                          </p>
                        </div>
                        <Badge variant="destructive">
                          {formatDuration(route.avgDuration)}
                        </Badge>
                      </div>
                    </div>
                  ))}

                {detailedMetrics.size
                  .filter((r) => r.avgSize > 100000)
                  .slice(0, 5)
                  .map((route, index) => (
                    <div
                      key={index}
                      className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg"
                    >
                      <div className="flex items-start justify-between">
                        <div>
                          <p className="font-semibold text-yellow-900">
                            Payload Grande Detectado
                          </p>
                          <p className="text-sm text-yellow-700 mt-1">
                            <span className="font-mono">{route.method} {route.route}</span>{" "}
                            está retornando {formatBytes(route.avgSize)} em média
                          </p>
                        </div>
                        <Badge variant="outline" className="bg-yellow-100">
                          {formatBytes(route.avgSize)}
                        </Badge>
                      </div>
                    </div>
                  ))}

                {detailedMetrics.duration.filter((r) => r.avgDuration > 1).length === 0 &&
                  detailedMetrics.size.filter((r) => r.avgSize > 100000).length === 0 && (
                    <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <TrendingUp className="w-8 h-8 text-green-600" />
                        <div>
                          <p className="font-semibold text-green-900">
                            Tudo Funcionando Bem!
                          </p>
                          <p className="text-sm text-green-700">
                            Nenhum problema de performance detectado
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
              </div>
            </CardContent>
          </Card>
        </>
      )}
    </div>
  );
}
