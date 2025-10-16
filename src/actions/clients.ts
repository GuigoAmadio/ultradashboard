"use server";

import { serverFetch, serverGet } from "@/lib/server-api";
import type { ApiResponse } from "@/types/api";
import type { Client, CreateClientDto, UpdateClientDto } from "@/types/clients";

export async function getClientsForDashboard(clientId: string): Promise<ApiResponse<Client[]>> {
  return serverGet<Client[]>("/clients/dashboard", clientId);
}

export async function getClientForDashboard(
  clientId: string
): Promise<ApiResponse<Client>> {
  return serverGet<Client>(`/clients/dashboard/${clientId}`, clientId);
}

export async function createClientFromDashboard(
  clientData: CreateClientDto
): Promise<ApiResponse<Client>> {
  return serverFetch<Client>("/clients/dashboard", {
    method: "POST",
    body: JSON.stringify(clientData),
  });
}

export async function updateClientFromDashboard(
  clientId: string,
  clientData: UpdateClientDto
): Promise<ApiResponse<Client>> {
  return serverFetch<Client>(`/clients/dashboard/${clientId}`, {
    method: "PATCH",
    body: JSON.stringify(clientData),
  });
}

export async function deleteClientFromDashboard(
  clientId: string
): Promise<ApiResponse<{ message: string }>> {
  return serverFetch<{ message: string }>(`/clients/dashboard/${clientId}`, {
    method: "DELETE",
  });
}
