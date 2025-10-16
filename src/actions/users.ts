"use server";

import {
  serverDelete,
  serverFetch,
  serverGet,
  serverPatch,
  serverPost,
} from "@/lib/server-api";
import type { ApiResponse } from "@/types/api";

export interface User {
  id: string;
  email: string;
  name: string;
  role: "SUPER_ADMIN" | "ADMIN" | "EMPLOYEE" | "CLIENT";
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  lastLogin?: string;
  clientId: string;
}

export interface CreateUserInput {
  email: string;
  name: string;
  password: string;
  role: "ADMIN" | "EMPLOYEE" | "CLIENT";
  isActive?: boolean;
}

export interface UpdateUserInput {
  email?: string;
  name?: string;
  role?: "ADMIN" | "EMPLOYEE" | "CLIENT";
  isActive?: boolean;
  password?: string;
}

export async function getUsersByClient(
  clientId: string
): Promise<ApiResponse<{ data: User[]; meta: any }>> {
  try {
    return await serverGet<{ data: User[]; meta: any }>(`/users`, clientId);
  } catch (error) {
    console.error("Erro ao buscar usuários:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar usuários",
    };
  }
}

export async function getUserById(userId: string): Promise<ApiResponse<User>> {
  try {
    return await serverGet<User>(`/api/v1/users/${userId}`);
  } catch (error) {
    console.error("Erro ao buscar usuário:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar usuário",
    };
  }
}

export async function createUser(
  clientId: string,
  data: CreateUserInput
): Promise<ApiResponse<User>> {
  try {
    return await serverPost<User>(
      "/api/v1/users",
      { ...data, clientId },
      clientId
    );
  } catch (error) {
    console.error("Erro ao criar usuário:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao criar usuário",
    };
  }
}

export async function updateUser(
  userId: string,
  data: UpdateUserInput,
  clientId?: string
): Promise<ApiResponse<User>> {
  try {
    return await serverPatch<User>(`/api/v1/users/${userId}`, data, clientId);
  } catch (error) {
    console.error("Erro ao atualizar usuário:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao atualizar usuário",
    };
  }
}

export async function deleteUser(
  userId: string,
  clientId?: string
): Promise<ApiResponse<{ message: string }>> {
  try {
    return await serverDelete<{ message: string }>(
      `/api/v1/users/${userId}`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao deletar usuário:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao deletar usuário",
    };
  }
}

export async function toggleUserStatus(
  userId: string,
  isActive: boolean,
  clientId?: string
): Promise<ApiResponse<User>> {
  try {
    return await serverPatch<User>(
      `/api/v1/users/${userId}`,
      { isActive },
      clientId
    );
  } catch (error) {
    console.error("Erro ao alterar status do usuário:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao alterar status do usuário",
    };
  }
}
