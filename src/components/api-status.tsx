"use client";

import { useDashboardStats, useSystemHealth } from "@/hooks/use-metrics";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, Loader2 } from "lucide-react";

export function ApiStatus() {
  const { data: stats, isLoading: statsLoading, error: statsError } = useDashboardStats();
  const { data: health, isLoading: healthLoading, error: healthError } = useSystemHealth();

  return (
    <div className="space-y-4">
      <h2 className="text-2xl font-bold">Status da Conexão com API</h2>
      
      {/* Status das Métricas */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            {statsLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : statsError ? (
              <XCircle className="w-5 h-5 text-red-500" />
            ) : (
              <CheckCircle className="w-5 h-5 text-green-500" />
            )}
            <span>Métricas da API</span>
          </CardTitle>
          <CardDescription>
            Status da conexão com /metrics/json
          </CardDescription>
        </CardHeader>
        <CardContent>
          {statsLoading && (
            <div className="flex items-center space-x-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Carregando métricas...</span>
            </div>
          )}
          
          {statsError && (
            <div className="space-y-2">
              <Badge variant="destructive">Erro na conexão</Badge>
              <p className="text-sm text-red-600">
                {statsError instanceof Error ? statsError.message : 'Erro desconhecido'}
              </p>
            </div>
          )}
          
          {stats && (
            <div className="space-y-2">
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                Conectado com sucesso
              </Badge>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium">Total de Requisições:</span>
                  <p className="text-lg font-bold">{stats.total_requests}</p>
                </div>
                <div>
                  <span className="font-medium">Usuários Ativos:</span>
                  <p className="text-lg font-bold">{stats.active_users}</p>
                </div>
                <div>
                  <span className="font-medium">Taxa de Erro:</span>
                  <p className="text-lg font-bold">{stats.error_rate.toFixed(1)}%</p>
                </div>
                <div>
                  <span className="font-medium">Cache Hit Rate:</span>
                  <p className="text-lg font-bold">{stats.cache_hit_rate.toFixed(1)}%</p>
                </div>
              </div>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Status de Saúde */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            {healthLoading ? (
              <Loader2 className="w-5 h-5 animate-spin" />
            ) : healthError ? (
              <XCircle className="w-5 h-5 text-red-500" />
            ) : (
              <CheckCircle className="w-5 h-5 text-green-500" />
            )}
            <span>Saúde do Sistema</span>
          </CardTitle>
          <CardDescription>
            Status da conexão com /api/v1/health
          </CardDescription>
        </CardHeader>
        <CardContent>
          {healthLoading && (
            <div className="flex items-center space-x-2">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Carregando status de saúde...</span>
            </div>
          )}
          
          {healthError && (
            <div className="space-y-2">
              <Badge variant="destructive">Erro na conexão</Badge>
              <p className="text-sm text-red-600">
                {healthError instanceof Error ? healthError.message : 'Erro desconhecido'}
              </p>
            </div>
          )}
          
          {health && (
            <div className="space-y-2">
              <Badge variant="secondary" className="bg-green-100 text-green-800">
                Sistema saudável
              </Badge>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Status:</span>
                    <p className="text-lg font-bold text-green-600">{health.status || 'OK'}</p>
                  </div>
                  <div>
                    <span className="font-medium">Uptime:</span>
                    <p className="text-lg font-bold">{Math.round((health.uptime || 0) / 3600)}h</p>
                  </div>
                </div>
                
                {/* Detalhes dos serviços */}
                <div className="space-y-2">
                  <span className="font-medium text-sm">Serviços:</span>
                  <div className="grid grid-cols-2 gap-2">
                    {health.database && (
                      <div className="flex items-center space-x-2">
                        {health.database.status === 'up' ? (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-500" />
                        )}
                        <span className="text-sm">
                          Database: {health.database.status}
                        </span>
                      </div>
                    )}
                    {health.redis && (
                      <div className="flex items-center space-x-2">
                        {health.redis.status === 'up' ? (
                          <CheckCircle className="w-4 h-4 text-green-500" />
                        ) : (
                          <XCircle className="w-4 h-4 text-red-500" />
                        )}
                        <span className="text-sm">
                          Redis: {health.redis.status}
                        </span>
                      </div>
                    )}
                  </div>
                </div>
                
                {health.memory && (
                  <div className="space-y-1">
                    <span className="font-medium text-sm">Memória:</span>
                    <div className="text-xs text-gray-600">
                      <p>Usado: {health.memory.used} MB</p>
                      <p>Total: {health.memory.total} MB</p>
                      <p>Percentual: {health.memory.percentage}%</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
