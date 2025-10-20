"use server";

import {
  serverGet,
  serverPost,
  serverPatch,
  serverDelete,
} from "@/lib/server-api";

// ===== TYPES =====

export interface Task {
  id: string;
  workspaceId: string;
  boardId?: string;
  columnId?: string;
  sprintId?: string;
  title: string;
  description?: string;
  type: "TASK" | "BUG" | "FEATURE" | "EPIC" | "STORY" | "IMPROVEMENT";
  status:
    | "TODO"
    | "IN_PROGRESS"
    | "IN_REVIEW"
    | "BLOCKED"
    | "DONE"
    | "CANCELLED";
  priority: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL" | "URGENT";
  estimatedHours?: number;
  dueDate?: Date | string;
  startDate?: Date | string;
  completedAt?: Date | string;
  tags: string[];
  labels: string[];
  order: number;
  parentTaskId?: string;
  createdById: string;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface Board {
  id: string;
  workspaceId: string;
  name: string;
  description?: string;
  color?: string;
  icon?: string;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface BoardColumn {
  id: string;
  boardId: string;
  name: string;
  color?: string;
  order: number;
  wipLimit?: number;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface Sprint {
  id: string;
  workspaceId: string;
  name: string;
  goal?: string;
  startDate: Date | string;
  endDate: Date | string;
  status: "PLANNED" | "ACTIVE" | "COMPLETED" | "CANCELLED";
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface CreateTaskInput {
  workspaceId: string;
  boardId?: string;
  columnId?: string;
  sprintId?: string;
  title: string;
  description?: string;
  type?: Task["type"];
  status?: Task["status"];
  priority?: Task["priority"];
  estimatedHours?: number;
  dueDate?: string;
  startDate?: string;
  tags?: string[];
  labels?: string[];
  parentTaskId?: string;
}

export interface UpdateTaskInput {
  title?: string;
  description?: string;
  type?: Task["type"];
  status?: Task["status"];
  priority?: Task["priority"];
  estimatedHours?: number;
  dueDate?: string;
  startDate?: string;
  tags?: string[];
  labels?: string[];
}

export interface CreateBoardInput {
  workspaceId: string;
  name: string;
  description?: string;
  color?: string;
  icon?: string;
}

export interface CreateSprintInput {
  workspaceId: string;
  name: string;
  goal?: string;
  startDate: string;
  endDate: string;
}

export interface TasksResponse {
  success: boolean;
  data: Task[];
  meta?: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
  error?: string;
}

export interface TaskStats {
  byStatus: Record<string, number>;
  byPriority: Record<string, number>;
}

export interface SprintStats {
  totalTasks: number;
  completedTasks: number;
  completionRate: number;
}

// ===== TASKS =====

export async function getTasks(
  clientId: string,
  workspaceId: string,
  filters?: {
    boardId?: string;
    columnId?: string;
    sprintId?: string;
    status?: string;
    priority?: string;
    type?: string;
    assigneeId?: string;
    search?: string;
    tag?: string;
    label?: string;
    page?: number;
    limit?: number;
  }
): Promise<TasksResponse> {
  try {
    const params = new URLSearchParams({ workspaceId });
    if (filters) {
      Object.entries(filters).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          params.append(key, String(value));
        }
      });
    }

    const response = await serverGet<Task[]>(
      `/api/v1/tasks?${params}`,
      clientId
    );

    if (!response.success || !response.data) {
      return { success: false, data: [], error: response.error ?? undefined };
    }

    return {
      success: true,
      data: response.data,
      meta: undefined,
    };
  } catch (error) {
    console.error("Erro ao buscar tarefas:", error);
    return { success: false, data: [], error: "Erro ao buscar tarefas" };
  }
}

export async function getTaskById(taskId: string, clientId: string) {
  try {
    return await serverGet<{ success: boolean; data: Task }>(
      `/api/v1/tasks/${taskId}`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao buscar tarefa:", error);
    return { success: false, data: null, error: "Erro ao buscar tarefa" };
  }
}

export async function createTask(clientId: string, data: CreateTaskInput) {
  try {
    return await serverPost<{ success: boolean; data: Task }>(
      "/api/v1/tasks",
      data,
      clientId
    );
  } catch (error) {
    console.error("Erro ao criar tarefa:", error);
    return { success: false, data: null, error: "Erro ao criar tarefa" };
  }
}

export async function updateTask(
  taskId: string,
  data: UpdateTaskInput,
  clientId: string
) {
  try {
    return await serverPatch<{ success: boolean; data: Task }>(
      `/api/v1/tasks/${taskId}`,
      data,
      clientId
    );
  } catch (error) {
    console.error("Erro ao atualizar tarefa:", error);
    return { success: false, data: null, error: "Erro ao atualizar tarefa" };
  }
}

export async function deleteTask(taskId: string, clientId: string) {
  try {
    await serverDelete(`/api/v1/tasks/${taskId}`, clientId);
    return { success: true };
  } catch (error) {
    console.error("Erro ao deletar tarefa:", error);
    return { success: false, error: "Erro ao deletar tarefa" };
  }
}

export async function assignTask(
  taskId: string,
  userIds: string[],
  clientId: string
) {
  try {
    return await serverPost<{ success: boolean; message: string }>(
      `/api/v1/tasks/${taskId}/assign`,
      { userIds },
      clientId
    );
  } catch (error) {
    console.error("Erro ao atribuir tarefa:", error);
    return { success: false, error: "Erro ao atribuir tarefa" };
  }
}

export async function moveTask(
  taskId: string,
  columnId: string,
  order: number,
  clientId: string
) {
  try {
    return await serverPost<{ success: boolean; data: Task }>(
      `/api/v1/tasks/${taskId}/move`,
      { columnId, order },
      clientId
    );
  } catch (error) {
    console.error("Erro ao mover tarefa:", error);
    return { success: false, data: null, error: "Erro ao mover tarefa" };
  }
}

export async function getSubtasks(taskId: string, clientId: string) {
  try {
    return await serverGet<{ success: boolean; data: Task[] }>(
      `/api/v1/tasks/${taskId}/subtasks`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao buscar subtarefas:", error);
    return { success: false, data: [], error: "Erro ao buscar subtarefas" };
  }
}

export async function getTaskStats(workspaceId: string, clientId: string) {
  try {
    return await serverGet<{ success: boolean; data: TaskStats }>(
      `/api/v1/tasks/workspace/${workspaceId}/stats`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao buscar estatísticas:", error);
    return { success: false, data: null, error: "Erro ao buscar estatísticas" };
  }
}

// ===== BOARDS =====

export async function getBoards(workspaceId: string, clientId: string) {
  try {
    return await serverGet<{ success: boolean; data: Board[] }>(
      `/api/v1/boards?workspaceId=${workspaceId}`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao buscar boards:", error);
    return { success: false, data: [], error: "Erro ao buscar boards" };
  }
}

export async function getBoardById(boardId: string, clientId: string) {
  try {
    return await serverGet<{ success: boolean; data: Board }>(
      `/api/v1/boards/${boardId}`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao buscar board:", error);
    return { success: false, data: null, error: "Erro ao buscar board" };
  }
}

export async function createBoard(clientId: string, data: CreateBoardInput) {
  try {
    return await serverPost<{ success: boolean; data: Board }>(
      "/api/v1/boards",
      data,
      clientId
    );
  } catch (error) {
    console.error("Erro ao criar board:", error);
    return { success: false, data: null, error: "Erro ao criar board" };
  }
}

export async function updateBoard(
  boardId: string,
  data: Partial<CreateBoardInput>,
  clientId: string
) {
  try {
    return await serverPatch<{ success: boolean; data: Board }>(
      `/api/v1/boards/${boardId}`,
      data,
      clientId
    );
  } catch (error) {
    console.error("Erro ao atualizar board:", error);
    return { success: false, data: null, error: "Erro ao atualizar board" };
  }
}

export async function deleteBoard(boardId: string, clientId: string) {
  try {
    await serverDelete(`/api/v1/boards/${boardId}`, clientId);
    return { success: true };
  } catch (error) {
    console.error("Erro ao deletar board:", error);
    return { success: false, error: "Erro ao deletar board" };
  }
}

export async function getBoardColumns(boardId: string, clientId: string) {
  try {
    return await serverGet<{ success: boolean; data: BoardColumn[] }>(
      `/api/v1/boards/${boardId}/columns`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao buscar colunas:", error);
    return { success: false, data: [], error: "Erro ao buscar colunas" };
  }
}

// ===== SPRINTS =====

export async function getSprints(
  workspaceId: string,
  status: string | undefined,
  clientId: string
) {
  try {
    const params = new URLSearchParams({ workspaceId });
    if (status) params.append("status", status);

    return await serverGet<{ success: boolean; data: Sprint[] }>(
      `/api/v1/sprints?${params}`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao buscar sprints:", error);
    return { success: false, data: [], error: "Erro ao buscar sprints" };
  }
}

export async function getActiveSprint(workspaceId: string, clientId: string) {
  try {
    return await serverGet<{ success: boolean; data: Sprint | null }>(
      `/api/v1/sprints/active?workspaceId=${workspaceId}`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao buscar sprint ativo:", error);
    return { success: false, data: null, error: "Erro ao buscar sprint ativo" };
  }
}

export async function getSprintById(sprintId: string, clientId: string) {
  try {
    return await serverGet<{ success: boolean; data: Sprint }>(
      `/api/v1/sprints/${sprintId}`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao buscar sprint:", error);
    return { success: false, data: null, error: "Erro ao buscar sprint" };
  }
}

export async function createSprint(clientId: string, data: CreateSprintInput) {
  try {
    return await serverPost<{ success: boolean; data: Sprint }>(
      "/api/v1/sprints",
      data,
      clientId
    );
  } catch (error) {
    console.error("Erro ao criar sprint:", error);
    return { success: false, data: null, error: "Erro ao criar sprint" };
  }
}

export async function updateSprint(
  sprintId: string,
  data: Partial<CreateSprintInput>,
  clientId: string
) {
  try {
    return await serverPatch<{ success: boolean; data: Sprint }>(
      `/api/v1/sprints/${sprintId}`,
      data,
      clientId
    );
  } catch (error) {
    console.error("Erro ao atualizar sprint:", error);
    return { success: false, data: null, error: "Erro ao atualizar sprint" };
  }
}

export async function deleteSprint(sprintId: string, clientId: string) {
  try {
    await serverDelete(`/api/v1/sprints/${sprintId}`, clientId);
    return { success: true };
  } catch (error) {
    console.error("Erro ao deletar sprint:", error);
    return { success: false, error: "Erro ao deletar sprint" };
  }
}

export async function startSprint(sprintId: string, clientId: string) {
  try {
    return await serverPost<{ success: boolean; data: Sprint }>(
      `/api/v1/sprints/${sprintId}/start`,
      {},
      clientId
    );
  } catch (error) {
    console.error("Erro ao iniciar sprint:", error);
    return { success: false, data: null, error: "Erro ao iniciar sprint" };
  }
}

export async function completeSprint(sprintId: string, clientId: string) {
  try {
    return await serverPost<{ success: boolean; data: Sprint }>(
      `/api/v1/sprints/${sprintId}/complete`,
      {},
      clientId
    );
  } catch (error) {
    console.error("Erro ao completar sprint:", error);
    return { success: false, data: null, error: "Erro ao completar sprint" };
  }
}

export async function getSprintStats(sprintId: string, clientId: string) {
  try {
    return await serverGet<{ success: boolean; data: SprintStats }>(
      `/api/v1/sprints/${sprintId}/stats`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao buscar estatísticas do sprint:", error);
    return { success: false, data: null, error: "Erro ao buscar estatísticas" };
  }
}
