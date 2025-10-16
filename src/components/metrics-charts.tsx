"use client";

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import { useMetrics } from "@/hooks/use-metrics";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#8884D8"];

export function MetricsCharts() {
  const { data: metrics, isLoading } = useMetrics();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center p-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!metrics) {
    return (
      <div className="text-center p-8">
        <p className="text-gray-500">Nenhum dado de métricas disponível</p>
      </div>
    );
  }

  // Preparar dados para gráficos
  const responseTimeData =
    metrics.http_durations?.map((dur, index) => ({
      time: `Req ${index + 1}`,
      duration: dur.duration * 1000, // Converter para ms
    })) || [];

  const requestsByStatus =
    metrics.http_requests?.map((req) => ({
      status: req.status,
      count: req.total,
    })) || [];

  const pieData = requestsByStatus.map((item, index) => ({
    name: `Status ${item.status}`,
    value: item.count,
    color: COLORS[index % COLORS.length],
  }));

  return (
    <div className="space-y-6">
      {/* Gráfico de Tempo de Resposta */}
      <Card>
        <CardHeader>
          <CardTitle>Tempo de Resposta HTTP</CardTitle>
          <CardDescription>
            Duração das requisições ao longo do tempo
          </CardDescription>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={responseTimeData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip
                formatter={(value) => [`${value}ms`, "Duração"]}
                labelFormatter={(label) => `Requisição: ${label}`}
              />
              <Line
                type="monotone"
                dataKey="duration"
                stroke="#8884d8"
                strokeWidth={2}
                dot={{ fill: "#8884d8", strokeWidth: 2, r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      {/* Gráfico de Requisições por Status */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Requisições por Status</CardTitle>
            <CardDescription>
              Distribuição das requisições por código de status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={requestsByStatus}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="status" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="count" fill="#8884d8" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Distribuição de Status</CardTitle>
            <CardDescription>
              Percentual de requisições por status
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={(props: any) => {
                    const { name, percent } = props as {
                      name: string;
                      percent: number;
                    };
                    return `${name}: ${((percent || 0) * 100).toFixed(0)}%`;
                  }}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Métricas de Cache */}
      {metrics.cache_metrics && (
        <Card>
          <CardHeader>
            <CardTitle>Performance do Cache</CardTitle>
            <CardDescription>
              Estatísticas de hit/miss do cache Redis
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-green-600">
                  {metrics.cache_metrics.hit_rate?.toFixed(1)}%
                </div>
                <p className="text-sm text-gray-600">Hit Rate</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">
                  {metrics.cache_metrics.hits + metrics.cache_metrics.misses ||
                    0}
                </div>
                <p className="text-sm text-gray-600">Total Requests</p>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-orange-600">
                  {(
                    (metrics.cache_metrics.misses /
                      (metrics.cache_metrics.hits +
                        metrics.cache_metrics.misses)) *
                    100
                  ).toFixed(1)}
                  %
                </div>
                <p className="text-sm text-gray-600">Miss Rate</p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Métricas de Negócio */}
      {metrics.business_metrics && metrics.business_metrics.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Métricas de Negócio</CardTitle>
            <CardDescription>
              Dados específicos do negócio (usuários, agendamentos, etc.)
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              {metrics.business_metrics.map((metric, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl font-bold text-purple-600">
                    {metric.users_active || 0}
                  </div>
                  <p className="text-sm text-gray-600">Usuários Ativos</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
