"use server";

import { serverGet, serverPost, serverPatch, serverDelete } from "@/lib/server-api";

// ===== TYPES =====

export interface Workspace {
  id: string;
  clientId: string;
  name: string;
  description?: string;
  isPublic: boolean;
  createdBy: string;
  createdAt: Date | string;
  updatedAt: Date | string;
}

export interface WorkspaceMember {
  id: string;
  workspaceId: string;
  userId: string;
  role: "OWNER" | "ADMIN" | "MEMBER" | "VIEWER";
  joinedAt: Date | string;
  user: {
    id: string;
    name: string;
    email: string;
  };
}

export interface CreateWorkspaceInput {
  name: string;
  description?: string;
  isPublic?: boolean;
}

export interface UpdateWorkspaceInput {
  name?: string;
  description?: string;
  isPublic?: boolean;
}

export interface AddMemberInput {
  userId: string;
  role?: "ADMIN" | "MEMBER" | "VIEWER";
}

// ===== WORKSPACES =====

export async function getWorkspaces(clientId: string) {
  try {
    return await serverGet<{ success: boolean; data: Workspace[] }>(
      "/v1/finances/workspaces",
      clientId
    );
  } catch (error) {
    console.error("Erro ao buscar workspaces:", error);
    return { success: false, data: [], error: "Erro ao buscar workspaces" };
  }
}

export async function getWorkspaceById(workspaceId: string, clientId: string) {
  try {
    return await serverGet<{ success: boolean; data: Workspace }>(
      `/v1/finances/workspaces/${workspaceId}`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao buscar workspace:", error);
    return { success: false, data: null, error: "Erro ao buscar workspace" };
  }
}

export async function createWorkspace(clientId: string, data: CreateWorkspaceInput) {
  try {
    return await serverPost<{ success: boolean; data: Workspace }>(
      "/v1/finances/workspaces",
      data,
      clientId
    );
  } catch (error) {
    console.error("Erro ao criar workspace:", error);
    return { success: false, data: null, error: "Erro ao criar workspace" };
  }
}

export async function updateWorkspace(
  workspaceId: string,
  data: UpdateWorkspaceInput,
  clientId: string
) {
  try {
    return await serverPatch<{ success: boolean; data: Workspace }>(
      `/v1/finances/workspaces/${workspaceId}`,
      data,
      clientId
    );
  } catch (error) {
    console.error("Erro ao atualizar workspace:", error);
    return { success: false, data: null, error: "Erro ao atualizar workspace" };
  }
}

export async function deleteWorkspace(workspaceId: string, clientId: string) {
  try {
    await serverDelete(`/v1/finances/workspaces/${workspaceId}`, clientId);
    return { success: true };
  } catch (error) {
    console.error("Erro ao deletar workspace:", error);
    return { success: false, error: "Erro ao deletar workspace" };
  }
}

// ===== MEMBERS =====

export async function getWorkspaceMembers(workspaceId: string, clientId: string) {
  try {
    return await serverGet<{ success: boolean; data: WorkspaceMember[] }>(
      `/v1/finances/workspaces/${workspaceId}/members`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao buscar membros:", error);
    return { success: false, data: [], error: "Erro ao buscar membros" };
  }
}

export async function addWorkspaceMember(
  workspaceId: string,
  data: AddMemberInput,
  clientId: string
) {
  try {
    return await serverPost<{ success: boolean; data: WorkspaceMember }>(
      `/v1/finances/workspaces/${workspaceId}/members`,
      data,
      clientId
    );
  } catch (error) {
    console.error("Erro ao adicionar membro:", error);
    return { success: false, data: null, error: "Erro ao adicionar membro" };
  }
}

export async function removeWorkspaceMember(
  workspaceId: string,
  memberId: string,
  clientId: string
) {
  try {
    await serverDelete(
      `/v1/finances/workspaces/${workspaceId}/members/${memberId}`,
      clientId
    );
    return { success: true };
  } catch (error) {
    console.error("Erro ao remover membro:", error);
    return { success: false, error: "Erro ao remover membro" };
  }
}

