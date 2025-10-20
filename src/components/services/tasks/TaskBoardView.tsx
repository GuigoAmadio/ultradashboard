"use client";

import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreVertical, Calendar, AlertCircle, Flag } from "lucide-react";
import type { Task, Board } from "@/actions/tasks";

interface TaskBoardViewProps {
  tasks: Task[];
  boards: Board[];
  clientId: string;
  workspaceId: string;
  onTasksChange: () => void;
}

const priorityColors = {
  LOW: "bg-gray-100 text-gray-700",
  MEDIUM: "bg-blue-100 text-blue-700",
  HIGH: "bg-amber-100 text-amber-700",
  CRITICAL: "bg-red-100 text-red-700",
  URGENT: "bg-purple-100 text-purple-700",
};

const typeColors = {
  TASK: "bg-blue-50 text-blue-700 border-blue-200",
  BUG: "bg-red-50 text-red-700 border-red-200",
  FEATURE: "bg-green-50 text-green-700 border-green-200",
  EPIC: "bg-purple-50 text-purple-700 border-purple-200",
  STORY: "bg-indigo-50 text-indigo-700 border-indigo-200",
  IMPROVEMENT: "bg-amber-50 text-amber-700 border-amber-200",
};

export function TaskBoardView({ tasks, boards, workspaceId, onTasksChange }: TaskBoardViewProps) {
  const columns = [
    { id: "TODO", name: "A Fazer", color: "border-t-gray-500" },
    { id: "IN_PROGRESS", name: "Em Progresso", color: "border-t-blue-500" },
    { id: "IN_REVIEW", name: "Em Revisão", color: "border-t-purple-500" },
    { id: "DONE", name: "Concluído", color: "border-t-green-500" },
  ];

  const getTasksByStatus = (status: string) => {
    return tasks.filter((task) => task.status === status);
  };

  const formatDate = (date: Date | string | undefined) => {
    if (!date) return null;
    return new Date(date).toLocaleDateString("pt-BR", {
      day: "2-digit",
      month: "short",
    });
  };

  if (boards.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <div className="rounded-full bg-muted p-6 mb-4">
          <AlertCircle className="h-12 w-12 text-muted-foreground" />
        </div>
        <h3 className="text-xl font-semibold mb-2">Nenhum board encontrado</h3>
        <p className="text-muted-foreground max-w-md mb-6">
          Crie um board para organizar suas tarefas em colunas e visualizar o progresso do seu projeto.
        </p>
        <Button>Criar Primeiro Board</Button>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4 overflow-x-auto pb-2">
        {boards.map((board) => (
          <Button
            key={board.id}
            variant="outline"
            className="shrink-0"
            style={{ borderLeftColor: board.color || "#6366f1", borderLeftWidth: "4px" }}
          >
            {board.icon && <span className="mr-2">{board.icon}</span>}
            {board.name}
          </Button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {columns.map((column) => {
          const columnTasks = getTasksByStatus(column.id);
          
          return (
            <div key={column.id} className="flex flex-col gap-3">
              <Card className={`border-t-4 ${column.color} p-4`}>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold">{column.name}</h3>
                  <Badge variant="secondary" className="rounded-full">
                    {columnTasks.length}
                  </Badge>
                </div>

                <div className="space-y-3 max-h-[600px] overflow-y-auto">
                  {columnTasks.map((task) => (
                    <Card
                      key={task.id}
                      className={`p-4 cursor-pointer hover:shadow-md transition-all border ${
                        typeColors[task.type]
                      }`}
                    >
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <div className="flex-1 min-w-0">
                          <h4 className="font-medium text-sm line-clamp-2 mb-1">{task.title}</h4>
                          <Badge variant="outline" className="text-xs">
                            {task.type}
                          </Badge>
                        </div>
                        <Button variant="ghost" size="icon" className="h-6 w-6 shrink-0">
                          <MoreVertical className="h-3.5 w-3.5" />
                        </Button>
                      </div>

                      {task.description && (
                        <p className="text-xs text-muted-foreground line-clamp-2 mb-3">
                          {task.description}
                        </p>
                      )}

                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <Flag className={`h-3.5 w-3.5 ${
                            task.priority === "HIGH" || task.priority === "CRITICAL" || task.priority === "URGENT"
                              ? "text-red-500"
                              : "text-muted-foreground"
                          }`} />
                          {task.dueDate && (
                            <div className="flex items-center gap-1 text-xs text-muted-foreground">
                              <Calendar className="h-3 w-3" />
                              {formatDate(task.dueDate)}
                            </div>
                          )}
                        </div>
                        
                        {task.tags.length > 0 && (
                          <div className="flex gap-1">
                            {task.tags.slice(0, 2).map((tag, i) => (
                              <Badge key={i} variant="secondary" className="text-xs px-1.5 py-0">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        )}
                      </div>
                    </Card>
                  ))}

                  {columnTasks.length === 0 && (
                    <div className="text-center py-8 text-sm text-muted-foreground">
                      Nenhuma tarefa
                    </div>
                  )}
                </div>
              </Card>
            </div>
          );
        })}
      </div>
    </div>
  );
}

