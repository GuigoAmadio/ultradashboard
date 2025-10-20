"use client";

import { useState, useEffect } from "react";
import {
  Plus,
  LayoutGrid,
  ListChecks,
  Zap,
  Users,
  Calendar,
  TrendingUp,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/components/ui/use-toast";
import {
  getTasks,
  getBoards,
  getSprints,
  getActiveSprint,
  getTaskStats,
} from "@/actions/tasks";
import { getWorkspaces } from "@/actions/workspaces";
import type { Task, Board, Sprint, TaskStats } from "@/actions/tasks";
import type { Workspace } from "@/actions/workspaces";
import { TaskBoardView } from "./TaskBoardView";
import { TaskListView } from "./TaskListView";
import { TaskStatsComponent } from "./TaskStatsComponent";
import { CreateTaskModal } from "./CreateTaskModal";
import { CreateBoardModal } from "./CreateBoardModal";
import { CreateSprintModal } from "./CreateSprintModal";
import { WorkspaceSelector } from "./WorkspaceSelector";

interface TasksServiceProps {
  clientId: string;
}

export function TasksService({ clientId }: TasksServiceProps) {
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [selectedWorkspace, setSelectedWorkspace] = useState<Workspace | null>(
    null
  );
  const [tasks, setTasks] = useState<Task[]>([]);
  const [boards, setBoards] = useState<Board[]>([]);
  const [sprints, setSprints] = useState<Sprint[]>([]);
  const [activeSprint, setActiveSprint] = useState<Sprint | null>(null);
  const [stats, setStats] = useState<TaskStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<
    "board" | "list" | "sprint" | "stats"
  >("board");

  const [isCreateTaskOpen, setIsCreateTaskOpen] = useState(false);
  const [isCreateBoardOpen, setIsCreateBoardOpen] = useState(false);
  const [isCreateSprintOpen, setIsCreateSprintOpen] = useState(false);

  const { toast } = useToast();

  // Carregar workspaces
  useEffect(() => {
    loadWorkspaces();
  }, [clientId]);

  // Carregar dados quando workspace for selecionado
  useEffect(() => {
    if (selectedWorkspace) {
      loadWorkspaceData();
    }
  }, [selectedWorkspace]);

  async function loadWorkspaces() {
    const response = await getWorkspaces(clientId);
    if (response.success && response.data) {
      setWorkspaces(response.data);
      if (response.data.length > 0 && !selectedWorkspace) {
        setSelectedWorkspace(response.data[0]);
      }
    }
    setLoading(false);
  }

  async function loadWorkspaceData() {
    if (!selectedWorkspace) return;

    setLoading(true);
    try {
      const [tasksRes, boardsRes, sprintsRes, activeSprintRes, statsRes] =
        await Promise.all([
          getTasks(clientId, selectedWorkspace.id),
          getBoards(selectedWorkspace.id, clientId),
          getSprints(selectedWorkspace.id, undefined, clientId),
          getActiveSprint(selectedWorkspace.id, clientId),
          getTaskStats(selectedWorkspace.id, clientId),
        ]);

      if (tasksRes.success) setTasks(tasksRes.data || []);
      if (boardsRes.success) setBoards(boardsRes.data || []);
      if (sprintsRes.success) setSprints(sprintsRes.data || []);
      if (activeSprintRes.success) setActiveSprint(activeSprintRes.data);
      if (statsRes.success) setStats(statsRes.data);
    } catch (error) {
      console.error("Erro ao carregar dados:", error);
      toast({
        title: "Erro",
        description: "Não foi possível carregar os dados do workspace",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  }

  if (loading && workspaces.length === 0) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600" />
          <p className="text-sm text-muted-foreground">
            Carregando workspaces...
          </p>
        </div>
      </div>
    );
  }

  if (workspaces.length === 0) {
    return (
      <Card className="p-12">
        <div className="flex flex-col items-center gap-6 text-center">
          <div className="rounded-full bg-indigo-100 p-6">
            <LayoutGrid className="h-12 w-12 text-indigo-600" />
          </div>
          <div className="space-y-2">
            <h3 className="text-2xl font-bold">Nenhum workspace encontrado</h3>
            <p className="text-muted-foreground max-w-md">
              Crie um workspace para começar a gerenciar suas tarefas e projetos
              de forma organizada.
            </p>
          </div>
          <Button size="lg" className="bg-indigo-600 hover:bg-indigo-700">
            <Plus className="mr-2 h-5 w-5" />
            Criar Workspace
          </Button>
        </div>
      </Card>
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
      {stats && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card className="p-6 border-l-4 border-l-blue-500 bg-gradient-to-br from-blue-50 to-white dark:from-blue-950/20 dark:to-background">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-blue-100 p-3 dark:bg-blue-900/30">
                <ListChecks className="h-6 w-6 text-blue-600 dark:text-blue-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Total de Tarefas
                </p>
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
                <p className="text-sm font-medium text-muted-foreground">
                  Concluídas
                </p>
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
                <p className="text-sm font-medium text-muted-foreground">
                  Em Progresso
                </p>
                <p className="text-3xl font-bold">
                  {stats.byStatus.IN_PROGRESS || 0}
                </p>
              </div>
            </div>
          </Card>

          <Card className="p-6 border-l-4 border-l-purple-500 bg-gradient-to-br from-purple-50 to-white dark:from-purple-950/20 dark:to-background">
            <div className="flex items-center gap-4">
              <div className="rounded-lg bg-purple-100 p-3 dark:bg-purple-900/30">
                <Calendar className="h-6 w-6 text-purple-600 dark:text-purple-400" />
              </div>
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Sprint Ativo
                </p>
                <p className="text-xl font-bold truncate">
                  {activeSprint?.name || "Nenhum"}
                </p>
              </div>
            </div>
          </Card>
        </div>
      )}

      {/* Main Content */}
      <Card className="overflow-hidden">
        <Tabs
          value={activeTab}
          onValueChange={(v) => setActiveTab(v as any)}
          className="w-full"
        >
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
                  onClick={() => setIsCreateBoardOpen(true)}
                  variant="outline"
                  size="sm"
                >
                  <LayoutGrid className="mr-2 h-4 w-4" />
                  Novo Board
                </Button>
                <Button
                  onClick={() => setIsCreateSprintOpen(true)}
                  variant="outline"
                  size="sm"
                >
                  <Zap className="mr-2 h-4 w-4" />
                  Nova Sprint
                </Button>
                <Button
                  onClick={() => setIsCreateTaskOpen(true)}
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
                tasks={tasks}
                boards={boards}
                clientId={clientId}
                workspaceId={selectedWorkspace?.id || ""}
                onTasksChange={loadWorkspaceData}
              />
            </TabsContent>

            <TabsContent value="list" className="mt-0">
              <TaskListView
                tasks={tasks}
                clientId={clientId}
                workspaceId={selectedWorkspace?.id || ""}
                onTasksChange={loadWorkspaceData}
              />
            </TabsContent>

            <TabsContent value="sprint" className="mt-0">
              <div className="space-y-4">
                <h3 className="text-lg font-semibold">Sprints</h3>
                <p>Sprint management coming soon...</p>
              </div>
            </TabsContent>

            <TabsContent value="stats" className="mt-0">
              {stats && <TaskStatsComponent stats={stats} />}
            </TabsContent>
          </div>
        </Tabs>
      </Card>

      {/* Modals */}
      {selectedWorkspace && (
        <>
          <CreateTaskModal
            isOpen={isCreateTaskOpen}
            onClose={() => setIsCreateTaskOpen(false)}
            workspaceId={selectedWorkspace.id}
            clientId={clientId}
            onSuccess={loadWorkspaceData}
            boards={boards}
            sprints={sprints}
          />

          <CreateBoardModal
            isOpen={isCreateBoardOpen}
            onClose={() => setIsCreateBoardOpen(false)}
            workspaceId={selectedWorkspace.id}
            clientId={clientId}
            onSuccess={loadWorkspaceData}
          />

          <CreateSprintModal
            isOpen={isCreateSprintOpen}
            onClose={() => setIsCreateSprintOpen(false)}
            workspaceId={selectedWorkspace.id}
            clientId={clientId}
            onSuccess={loadWorkspaceData}
          />
        </>
      )}
    </div>
  );
}
