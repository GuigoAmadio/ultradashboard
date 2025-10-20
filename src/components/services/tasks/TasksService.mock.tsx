"use client";

import { useState, useEffect } from "react";
import { Plus, LayoutGrid, ListChecks, Zap, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/components/ui/use-toast";
import type { Task, Board, Sprint, TaskStats } from "@/actions/tasks";
import type { Workspace } from "@/actions/workspaces";
import { TaskBoardView } from "./TaskBoardView";
import { TaskListView } from "./TaskListView";
import { TaskStatsComponent } from "./TaskStatsComponent";
import { WorkspaceSelector } from "./WorkspaceSelector";

// Import mock data
import {
  mockWorkspaces,
  mockTasks,
  mockBoards,
  mockSprints,
  mockTaskStats,
} from "@/lib/mock-data/tasks-mock";

interface TasksServiceMockProps {
  clientId: string;
}

export function TasksServiceMock({ clientId }: TasksServiceMockProps) {
  const [workspaces] = useState<Workspace[]>(mockWorkspaces);
  const [selectedWorkspace, setSelectedWorkspace] = useState<Workspace | null>(mockWorkspaces[0]);
  const [tasks] = useState<Task[]>(mockTasks);
  const [boards] = useState<Board[]>(mockBoards);
  const [sprints] = useState<Sprint[]>(mockSprints);
  const [stats] = useState<TaskStats>(mockTaskStats);
  const [loading] = useState(false);
  const [activeTab, setActiveTab] = useState<"board" | "list" | "sprint" | "stats">("board");

  const { toast } = useToast();

  // Simular sprint ativo
  const activeSprint = sprints.find((s) => s.status === "ACTIVE");

  // Filtrar tarefas do workspace selecionado
  const filteredTasks = tasks.filter((t) => t.workspaceId === selectedWorkspace?.id);
  const filteredBoards = boards.filter((b) => b.workspaceId === selectedWorkspace?.id);
  const filteredSprints = sprints.filter((s) => s.workspaceId === selectedWorkspace?.id);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600" />
          <p className="text-sm text-muted-foreground">Carregando workspaces...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
            Gerenciamento de Tarefas
          </h2>
          <p className="text-muted-foreground">
            Organize seus projetos e acompanhe o progresso da equipe
          </p>
        </div>

        <WorkspaceSelector
          workspaces={workspaces}
          selectedWorkspace={selectedWorkspace}
          onSelectWorkspace={setSelectedWorkspace}
        />
      </div>

      {/* Quick Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card className="p-6 border-l-4 border-l-blue-500 bg-gradient-to-br from-blue-50 to-white dark:from-blue-950/20 dark:to-background">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-blue-100 p-3 dark:bg-blue-900/30">
              <ListChecks className="h-6 w-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Total de Tarefas</p>
              <p className="text-3xl font-bold">
                {Object.values(stats.byStatus).reduce((a, b) => a + b, 0)}
              </p>
            </div>
          </div>
        </Card>

        <Card className="p-6 border-l-4 border-l-emerald-500 bg-gradient-to-br from-emerald-50 to-white dark:from-emerald-950/20 dark:to-background">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-emerald-100 p-3 dark:bg-emerald-900/30">
              <TrendingUp className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Concluídas</p>
              <p className="text-3xl font-bold">{stats.byStatus.DONE || 0}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 border-l-4 border-l-amber-500 bg-gradient-to-br from-amber-50 to-white dark:from-amber-950/20 dark:to-background">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-amber-100 p-3 dark:bg-amber-900/30">
              <Zap className="h-6 w-6 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Em Progresso</p>
              <p className="text-3xl font-bold">{stats.byStatus.IN_PROGRESS || 0}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6 border-l-4 border-l-purple-500 bg-gradient-to-br from-purple-50 to-white dark:from-purple-950/20 dark:to-background">
          <div className="flex items-center gap-4">
            <div className="rounded-lg bg-purple-100 p-3 dark:bg-purple-900/30">
              <Zap className="h-6 w-6 text-purple-600 dark:text-purple-400" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground">Sprint Ativo</p>
              <p className="text-xl font-bold truncate">{activeSprint?.name || "Nenhum"}</p>
            </div>
          </div>
        </Card>
      </div>

      {/* Main Content */}
      <Card className="overflow-hidden">
        <Tabs value={activeTab} onValueChange={(v) => setActiveTab(v as any)} className="w-full">
          <div className="border-b bg-muted/50 px-6 py-4">
            <div className="flex items-center justify-between">
              <TabsList className="bg-background">
                <TabsTrigger value="board" className="gap-2">
                  <LayoutGrid className="h-4 w-4" />
                  <span className="hidden sm:inline">Quadro</span>
                </TabsTrigger>
                <TabsTrigger value="list" className="gap-2">
                  <ListChecks className="h-4 w-4" />
                  <span className="hidden sm:inline">Lista</span>
                </TabsTrigger>
                <TabsTrigger value="sprint" className="gap-2">
                  <Zap className="h-4 w-4" />
                  <span className="hidden sm:inline">Sprints</span>
                </TabsTrigger>
                <TabsTrigger value="stats" className="gap-2">
                  <TrendingUp className="h-4 w-4" />
                  <span className="hidden sm:inline">Estatísticas</span>
                </TabsTrigger>
              </TabsList>

              <div className="flex gap-2">
                <Button
                  onClick={() =>
                    toast({
                      title: "Modo Demo",
                      description: "Funcionalidade disponível em breve!",
                    })
                  }
                  variant="outline"
                  size="sm"
                >
                  <LayoutGrid className="mr-2 h-4 w-4" />
                  Novo Board
                </Button>
                <Button
                  onClick={() =>
                    toast({
                      title: "Modo Demo",
                      description: "Funcionalidade disponível em breve!",
                    })
                  }
                  variant="outline"
                  size="sm"
                >
                  <Zap className="mr-2 h-4 w-4" />
                  Nova Sprint
                </Button>
                <Button
                  onClick={() =>
                    toast({
                      title: "Modo Demo",
                      description: "Funcionalidade disponível em breve!",
                    })
                  }
                  size="sm"
                  className="bg-indigo-600 hover:bg-indigo-700"
                >
                  <Plus className="mr-2 h-4 w-4" />
                  Nova Tarefa
                </Button>
              </div>
            </div>
          </div>

          <div className="p-6">
            <TabsContent value="board" className="mt-0">
              <TaskBoardView
                tasks={filteredTasks}
                boards={filteredBoards}
                clientId={clientId}
                workspaceId={selectedWorkspace?.id || ""}
                onTasksChange={() => {}}
              />
            </TabsContent>

            <TabsContent value="list" className="mt-0">
              <TaskListView
                tasks={filteredTasks}
                clientId={clientId}
                workspaceId={selectedWorkspace?.id || ""}
                onTasksChange={() => {}}
              />
            </TabsContent>

            <TabsContent value="sprint" className="mt-0">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Sprints</h3>
                <div className="grid gap-4">
                  {filteredSprints.map((sprint) => (
                    <Card key={sprint.id} className="p-6">
                      <div className="flex items-start justify-between">
                        <div>
                          <h4 className="text-xl font-bold mb-2">{sprint.name}</h4>
                          {sprint.goal && (
                            <p className="text-muted-foreground mb-4">{sprint.goal}</p>
                          )}
                          <div className="flex gap-4 text-sm">
                            <span>
                              Início: {new Date(sprint.startDate).toLocaleDateString("pt-BR")}
                            </span>
                            <span>
                              Fim: {new Date(sprint.endDate).toLocaleDateString("pt-BR")}
                            </span>
                          </div>
                        </div>
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-medium ${
                            sprint.status === "ACTIVE"
                              ? "bg-green-100 text-green-700"
                              : sprint.status === "COMPLETED"
                              ? "bg-blue-100 text-blue-700"
                              : "bg-gray-100 text-gray-700"
                          }`}
                        >
                          {sprint.status}
                        </span>
                      </div>
                    </Card>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="stats" className="mt-0">
              <TaskStatsComponent stats={stats} />
            </TabsContent>
          </div>
        </Tabs>
      </Card>
    </div>
  );
}

