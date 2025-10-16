"use server";

import {
  serverDelete,
  serverFetch,
  serverGet,
  serverPatch,
  serverPost,
} from "@/lib/server-api";
import type { ApiResponse } from "@/types/api";

export interface Appointment {
  id: string;
  clientId: string;
  userId: string;
  employeeId: string;
  serviceId?: string;
  date: string;
  startTime: string;
  endTime: string;
  status: "PENDING" | "CONFIRMED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";
  notes?: string;
  createdAt: string;
  updatedAt: string;
  user?: {
    id: string;
    name: string;
    email: string;
  };
  employee?: {
    id: string;
    name: string;
    email: string;
  };
}

export interface CreateAppointmentInput {
  userId: string;
  employeeId: string;
  serviceId?: string;
  date: string;
  startTime: string;
  endTime: string;
  notes?: string;
}

export interface UpdateAppointmentInput {
  userId?: string;
  employeeId?: string;
  serviceId?: string;
  date?: string;
  startTime?: string;
  endTime?: string;
  status?: "PENDING" | "CONFIRMED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED";
  notes?: string;
}

export async function getAppointmentsByClient(
  clientId: string
): Promise<ApiResponse<Appointment[]>> {
  try {
    console.log(
      `🔍 [appointments.ts] Buscando agendamentos do cliente: ${clientId}`
    );
    return await serverGet<Appointment[]>(`/appointments`, clientId);
  } catch (error) {
    console.error("Erro ao buscar agendamentos:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar agendamentos",
    };
  }
}

export async function getAppointmentById(
  appointmentId: string
): Promise<ApiResponse<Appointment>> {
  try {
    return await serverGet<Appointment>(`/appointments/${appointmentId}`);
  } catch (error) {
    console.error("Erro ao buscar agendamento:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar agendamento",
    };
  }
}

export async function createAppointment(
  clientId: string,
  data: CreateAppointmentInput
): Promise<ApiResponse<Appointment>> {
  try {
    return await serverPost<Appointment>(
      "/appointments",
      { ...data, clientId },
      clientId
    );
  } catch (error) {
    console.error("Erro ao criar agendamento:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao criar agendamento",
    };
  }
}

export async function updateAppointment(
  appointmentId: string,
  data: UpdateAppointmentInput,
  clientId?: string
): Promise<ApiResponse<Appointment>> {
  try {
    return await serverPatch<Appointment>(
      `/appointments/${appointmentId}`,
      data,
      clientId
    );
  } catch (error) {
    console.error("Erro ao atualizar agendamento:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao atualizar agendamento",
    };
  }
}

export async function deleteAppointment(
  appointmentId: string,
  clientId?: string
): Promise<ApiResponse<{ message: string }>> {
  try {
    return await serverDelete<{ message: string }>(
      `/appointments/${appointmentId}`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao deletar agendamento:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao deletar agendamento",
    };
  }
}

export async function updateAppointmentStatus(
  appointmentId: string,
  status: "PENDING" | "CONFIRMED" | "IN_PROGRESS" | "COMPLETED" | "CANCELLED",
  clientId?: string
): Promise<ApiResponse<Appointment>> {
  try {
    return await serverPatch<Appointment>(
      `/appointments/${appointmentId}`,
      { status },
      clientId
    );
  } catch (error) {
    console.error("Erro ao atualizar status do agendamento:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao atualizar status do agendamento",
    };
  }
}
