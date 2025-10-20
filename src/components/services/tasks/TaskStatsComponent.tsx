"use client";

import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import type { TaskStats } from "@/actions/tasks";
import { AlertCircle, CheckCircle2, Clock, XCircle, Pause, AlertTriangle } from "lucide-react";

interface TaskStatsComponentProps {
  stats: TaskStats;
}

const statusConfig = {
  TODO: { label: "A Fazer", icon: AlertCircle, color: "text-gray-500", bg: "bg-gray-100" },
  IN_PROGRESS: { label: "Em Progresso", icon: Clock, color: "text-blue-500", bg: "bg-blue-100" },
  IN_REVIEW: { label: "Em Revisão", icon: AlertCircle, color: "text-purple-500", bg: "bg-purple-100" },
  BLOCKED: { label: "Bloqueado", icon: XCircle, color: "text-red-500", bg: "bg-red-100" },
  DONE: { label: "Concluído", icon: CheckCircle2, color: "text-green-500", bg: "bg-green-100" },
  CANCELLED: { label: "Cancelado", icon: XCircle, color: "text-gray-400", bg: "bg-gray-100" },
};

const priorityConfig = {
  LOW: { label: "Baixa", color: "text-gray-500", bg: "bg-gray-100" },
  MEDIUM: { label: "Média", color: "text-blue-500", bg: "bg-blue-100" },
  HIGH: { label: "Alta", color: "text-amber-500", bg: "bg-amber-100" },
  CRITICAL: { label: "Crítica", color: "text-red-500", bg: "bg-red-100" },
  URGENT: { label: "Urgente", color: "text-purple-500", bg: "bg-purple-100" },
};

export function TaskStatsComponent({ stats }: TaskStatsComponentProps) {
  const totalTasks = Object.values(stats.byStatus).reduce((sum, count) => sum + count, 0);
  const totalPriority = Object.values(stats.byPriority).reduce((sum, count) => sum + count, 0);

  return (
    <div className="space-y-8">
      {/* Status Distribution */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-6">Distribuição por Status</h3>
        <div className="space-y-4">
          {Object.entries(stats.byStatus).map(([status, count]) => {
            const config = statusConfig[status as keyof typeof statusConfig];
            if (!config) return null;
            
            const percentage = totalTasks > 0 ? (count / totalTasks) * 100 : 0;
            const Icon = config.icon;

            return (
              <div key={status} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className={`rounded-full p-1.5 ${config.bg}`}>
                      <Icon className={`h-4 w-4 ${config.color}`} />
                    </div>
                    <span className="font-medium">{config.label}</span>
                  </div>
                  <span className="text-muted-foreground">
                    {count} ({percentage.toFixed(0)}%)
                  </span>
                </div>
                <Progress value={percentage} className="h-2" />
              </div>
            );
          })}
        </div>
      </Card>

      {/* Priority Distribution */}
      <Card className="p-6">
        <h3 className="text-lg font-semibold mb-6">Distribuição por Prioridade</h3>
        <div className="space-y-4">
          {Object.entries(stats.byPriority).map(([priority, count]) => {
            const config = priorityConfig[priority as keyof typeof priorityConfig];
            if (!config) return null;
            
            const percentage = totalPriority > 0 ? (count / totalPriority) * 100 : 0;

            return (
              <div key={priority} className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className={`h-3 w-3 rounded-full ${config.bg}`} />
                    <span className="font-medium">{config.label}</span>
                  </div>
                  <span className="text-muted-foreground">
                    {count} ({percentage.toFixed(0)}%)
                  </span>
                </div>
                <Progress value={percentage} className="h-2" />
              </div>
            );
          })}
        </div>
      </Card>

      {/* Summary Cards */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="p-6">
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">Taxa de Conclusão</p>
            <p className="text-4xl font-bold text-green-600">
              {totalTasks > 0 ? ((stats.byStatus.DONE / totalTasks) * 100).toFixed(0) : 0}%
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">Em Progresso</p>
            <p className="text-4xl font-bold text-blue-600">
              {stats.byStatus.IN_PROGRESS || 0}
            </p>
          </div>
        </Card>

        <Card className="p-6">
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">Bloqueadas</p>
            <p className="text-4xl font-bold text-red-600">
              {stats.byStatus.BLOCKED || 0}
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}

