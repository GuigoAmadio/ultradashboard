"use client";

import { useAnalytics, useAnalyticsReports } from "moneymaker-ui";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  BarChart3,
  TrendingUp,
  Users,
  Eye,
  MousePointerClick,
  Clock,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface AnalyticsServiceProps {
  clientId: string;
}

export default function AnalyticsService({ clientId }: AnalyticsServiceProps) {
  // Hooks do SDK
  const {
    events,
    summary,
    loading: loadingEvents,
    error: errorEvents,
    trackEvent,
  } = useAnalytics({
    startDate: new Date(Date.now() - 30 * 24 * 60 * 60 * 1000), // Últimos 30 dias
    endDate: new Date(),
  });

  const {
    reports,
    loading: loadingReports,
    error: errorReports,
    generateReport,
  } = useAnalyticsReports();

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <BarChart3 className="w-8 h-8" />
            Analytics
          </h1>
          <p className="text-muted-foreground">
            Métricas e análises do seu negócio
          </p>
        </div>
      </div>

      {/* Cards de Resumo */}
      {summary && (
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Total de Eventos
              </CardTitle>
              <MousePointerClick className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {summary.totalEvents || 0}
              </div>
              <p className="text-xs text-muted-foreground">Últimos 30 dias</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Usuários Únicos
              </CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {summary.uniqueUsers || 0}
              </div>
              <p className="text-xs text-muted-foreground">Últimos 30 dias</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Visualizações
              </CardTitle>
              <Eye className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{summary.pageViews || 0}</div>
              <p className="text-xs text-muted-foreground">Últimos 30 dias</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Tempo Médio</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">
                {summary.avgSessionDuration
                  ? `${Math.round(summary.avgSessionDuration / 60)}min`
                  : "0min"}
              </div>
              <p className="text-xs text-muted-foreground">Por sessão</p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Tabs */}
      <Tabs defaultValue="events" className="space-y-4">
        <TabsList>
          <TabsTrigger value="events">Eventos</TabsTrigger>
          <TabsTrigger value="reports">Relatórios</TabsTrigger>
        </TabsList>

        <TabsContent value="events">
          <Card>
            <CardHeader>
              <CardTitle>Eventos Recentes</CardTitle>
            </CardHeader>
            <CardContent>
              {loadingEvents ? (
                <p className="text-center py-8 text-muted-foreground">
                  Carregando eventos...
                </p>
              ) : errorEvents ? (
                <p className="text-center py-8 text-red-600">
                  {errorEvents.message}
                </p>
              ) : events.length === 0 ? (
                <p className="text-center py-8 text-muted-foreground">
                  Nenhum evento registrado
                </p>
              ) : (
                <div className="space-y-2">
                  {events.slice(0, 10).map((event: any) => (
                    <div
                      key={event.id}
                      className="flex items-center justify-between border-b pb-2"
                    >
                      <div>
                        <p className="font-medium">{event.eventType}</p>
                        <p className="text-sm text-muted-foreground">
                          {event.userId || "Anônimo"}
                        </p>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {new Date(event.timestamp).toLocaleString("pt-BR")}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="reports">
          <Card>
            <CardHeader>
              <CardTitle>Relatórios Gerados</CardTitle>
            </CardHeader>
            <CardContent>
              {loadingReports ? (
                <p className="text-center py-8 text-muted-foreground">
                  Carregando relatórios...
                </p>
              ) : errorReports ? (
                <p className="text-center py-8 text-red-600">
                  {errorReports.message}
                </p>
              ) : reports.length === 0 ? (
                <p className="text-center py-8 text-muted-foreground">
                  Nenhum relatório gerado
                </p>
              ) : (
                <div className="space-y-2">
                  {reports.map((report: any) => (
                    <div
                      key={report.id}
                      className="flex items-center justify-between border-b pb-2"
                    >
                      <div>
                        <p className="font-medium">{report.reportType}</p>
                        <p className="text-sm text-muted-foreground">
                          {report.status}
                        </p>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {new Date(report.createdAt).toLocaleDateString("pt-BR")}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
