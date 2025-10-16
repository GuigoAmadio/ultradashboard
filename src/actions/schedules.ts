"use server";

import {
  serverDelete,
  serverFetch,
  serverGet,
  serverPatch,
  serverPost,
} from "@/lib/server-api";
import type { ApiResponse } from "@/types/api";

export interface Schedule {
  id: string;
  clientId: string;
  userId: string;
  title: string;
  description?: string;
  date: string;
  startTime?: string;
  endTime?: string;
  allDay: boolean;
  status: "PENDING" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED" | "POSTPONED";
  priority: "LOW" | "MEDIUM" | "HIGH";
  category: "WORK" | "PERSONAL" | "HEALTH" | "EDUCATION" | "OTHER";
  color?: string;
  isRecurring: boolean;
  isPublic: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface CreateScheduleInput {
  userId: string;
  title: string;
  description?: string;
  date: string;
  startTime?: string;
  endTime?: string;
  allDay?: boolean;
  status?: "PENDING" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED" | "POSTPONED";
  priority?: "LOW" | "MEDIUM" | "HIGH";
  category?: "WORK" | "PERSONAL" | "HEALTH" | "EDUCATION" | "OTHER";
  color?: string;
  isRecurring?: boolean;
  isPublic?: boolean;
}

export interface UpdateScheduleInput {
  title?: string;
  description?: string;
  date?: string;
  startTime?: string;
  endTime?: string;
  allDay?: boolean;
  status?: "PENDING" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED" | "POSTPONED";
  priority?: "LOW" | "MEDIUM" | "HIGH";
  category?: "WORK" | "PERSONAL" | "HEALTH" | "EDUCATION" | "OTHER";
  color?: string;
  isRecurring?: boolean;
  isPublic?: boolean;
}

export async function getSchedulesByClient(
  clientId: string
): Promise<ApiResponse<Schedule[]>> {
  try {
    console.log(`🔍 [schedules.ts] Buscando schedules do cliente: ${clientId}`);
    return await serverGet<Schedule[]>(`/schedule`, clientId);
  } catch (error) {
    console.error("Erro ao buscar agendas:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar agendas",
    };
  }
}

export async function getScheduleById(
  scheduleId: string,
  clientId: string
): Promise<ApiResponse<Schedule>> {
  try {
    return await serverGet<Schedule>(`/schedule/${scheduleId}`, clientId);
  } catch (error) {
    console.error("Erro ao buscar agenda:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar agenda",
    };
  }
}

export async function createSchedule(
  clientId: string,
  data: CreateScheduleInput
): Promise<ApiResponse<Schedule>> {
  try {
    return await serverPost<Schedule>(
      "/schedule",
      { ...data, clientId },
      clientId
    );
  } catch (error) {
    console.error("Erro ao criar agenda:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao criar agenda",
    };
  }
}

export async function updateSchedule(
  scheduleId: string,
  data: UpdateScheduleInput,
  clientId?: string
): Promise<ApiResponse<Schedule>> {
  try {
    return await serverPatch<Schedule>(
      `/schedule/${scheduleId}`,
      data,
      clientId
    );
  } catch (error) {
    console.error("Erro ao atualizar agenda:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao atualizar agenda",
    };
  }
}

export async function deleteSchedule(
  scheduleId: string,
  clientId?: string
): Promise<ApiResponse<{ message: string }>> {
  try {
    return await serverDelete<{ message: string }>(
      `/schedule/${scheduleId}`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao deletar agenda:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao deletar agenda",
    };
  }
}

export async function updateScheduleStatus(
  scheduleId: string,
  status: "PENDING" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED" | "POSTPONED",
  clientId?: string
): Promise<ApiResponse<Schedule>> {
  try {
    return await serverPatch<Schedule>(
      `/schedule/${scheduleId}`,
      { status },
      clientId
    );
  } catch (error) {
    console.error("Erro ao atualizar status da agenda:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao atualizar status da agenda",
    };
  }
}
