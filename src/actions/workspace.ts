"use server";

import { serverFetch, serverGet, serverPost, serverPatch, serverDelete } from "@/lib/server-api";
import type { ApiResponse } from "@/types/api";

export interface Workspace {
  id: string;
  name: string;
  slug: string;
  clientId: string;
  ownerId: string;
  settings?: Record<string, any>;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  members?: WorkspaceMember[];
}

export interface WorkspaceMember {
  id: string;
  workspaceId: string;
  userId: string;
  role: "OWNER" | "ADMIN" | "MEMBER";
  permissions?: string[];
  joinedAt: string;
  user?: {
    id: string;
    name: string;
    email: string;
  };
}

export interface CreateWorkspaceInput {
  name: string;
  slug: string;
  settings?: Record<string, any>;
}

export interface UpdateWorkspaceInput {
  name?: string;
  slug?: string;
  settings?: Record<string, any>;
  isActive?: boolean;
}

export interface InviteMemberInput {
  userId: string;
  role: "ADMIN" | "MEMBER";
  permissions?: string[];
}

export async function getWorkspacesByClient(
  clientId: string
): Promise<ApiResponse<Workspace[]>> {
  try {
    console.log(`🔍 [workspace.ts] Buscando workspaces do cliente: ${clientId}`);
    return await serverGet<Workspace[]>(
      `/api/v1/workspaces?clientId=${clientId}`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao buscar workspaces:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar workspaces",
    };
  }
}

export async function getWorkspaceById(
  workspaceId: string
): Promise<ApiResponse<Workspace>> {
  try {
    return await serverGet<Workspace>(`/api/v1/workspaces/${workspaceId}`);
  } catch (error) {
    console.error("Erro ao buscar workspace:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar workspace",
    };
  }
}

export async function createWorkspace(
  clientId: string,
  data: CreateWorkspaceInput
): Promise<ApiResponse<Workspace>> {
  try {
    return await serverPost<Workspace>("/api/v1/workspaces", { ...data, clientId }, clientId);
  } catch (error) {
    console.error("Erro ao criar workspace:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao criar workspace",
    };
  }
}

export async function updateWorkspace(
  workspaceId: string,
  data: UpdateWorkspaceInput,
  clientId?: string
): Promise<ApiResponse<Workspace>> {
  try {
    return await serverPatch<Workspace>(`/api/v1/workspaces/${workspaceId}`, data, clientId);
  } catch (error) {
    console.error("Erro ao atualizar workspace:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao atualizar workspace",
    };
  }
}

export async function deleteWorkspace(
  workspaceId: string,
  clientId?: string
): Promise<ApiResponse<{ message: string }>> {
  try {
    return await serverDelete<{ message: string }>(
      `/api/v1/workspaces/${workspaceId}`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao deletar workspace:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao deletar workspace",
    };
  }
}

export async function inviteMemberToWorkspace(
  workspaceId: string,
  data: InviteMemberInput,
  clientId?: string
): Promise<ApiResponse<WorkspaceMember>> {
  try {
    return await serverPost<WorkspaceMember>(
      `/api/v1/workspaces/${workspaceId}/members`,
      data,
      clientId
    );
  } catch (error) {
    console.error("Erro ao convidar membro:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao convidar membro",
    };
  }
}

export async function removeMemberFromWorkspace(
  workspaceId: string,
  memberId: string,
  clientId?: string
): Promise<ApiResponse<{ message: string }>> {
  try {
    return await serverDelete<{ message: string }>(
      `/api/v1/workspaces/${workspaceId}/members/${memberId}`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao remover membro:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao remover membro",
    };
  }
}

export async function updateMemberRole(
  workspaceId: string,
  memberId: string,
  role: "ADMIN" | "MEMBER",
  permissions?: string[],
  clientId?: string
): Promise<ApiResponse<WorkspaceMember>> {
  try {
    return await serverPatch<WorkspaceMember>(
      `/api/v1/workspaces/${workspaceId}/members/${memberId}`,
      { role, permissions },
      clientId
    );
  } catch (error) {
    console.error("Erro ao atualizar papel do membro:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao atualizar papel do membro",
    };
  }
}
