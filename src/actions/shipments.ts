"use server";

import {
  serverDelete,
  serverGet,
  serverPatch,
  serverPost,
} from "@/lib/server-api";
import type { ApiResponse } from "@/types/api";

export interface Shipment {
  id: string;
  orderId: string;
  clientId: string;
  trackingNumber?: string;
  carrier?: string;
  status:
    | "PENDING"
    | "IN_TRANSIT"
    | "OUT_FOR_DELIVERY"
    | "DELIVERED"
    | "FAILED";
  shippingAddress: string;
  estimatedDelivery?: string;
  actualDelivery?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  order?: {
    id: string;
    orderNumber: string;
    total: number;
    user?: {
      id: string;
      name: string;
      email: string;
    };
  };
}

export interface CreateShipmentInput {
  orderId: string;
  trackingNumber?: string;
  carrier?: string;
  shippingAddress: string;
  estimatedDelivery?: string;
  notes?: string;
}

export interface UpdateShipmentInput {
  trackingNumber?: string;
  carrier?: string;
  status?:
    | "PENDING"
    | "IN_TRANSIT"
    | "OUT_FOR_DELIVERY"
    | "DELIVERED"
    | "FAILED";
  shippingAddress?: string;
  estimatedDelivery?: string;
  actualDelivery?: string;
  notes?: string;
}

export async function getShipmentsByClient(
  clientId: string
): Promise<ApiResponse<Shipment[]>> {
  try {
    console.log(`🔍 [shipments.ts] Buscando envios do cliente: ${clientId}`);
    return await serverGet<Shipment[]>(
      `/shipments`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao buscar envios:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar envios",
    };
  }
}

export async function getShipmentById(
  shipmentId: string,
  clientId?: string
): Promise<ApiResponse<Shipment>> {
  try {
    return await serverGet<Shipment>(
      `/shipments/${shipmentId}`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao buscar envio:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar envio",
    };
  }
}

export async function createShipment(
  clientId: string,
  data: CreateShipmentInput
): Promise<ApiResponse<Shipment>> {
  try {
    return await serverPost<Shipment>(
      "/shipments",
      { ...data, clientId },
      clientId
    );
  } catch (error) {
    console.error("Erro ao criar envio:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao criar envio",
    };
  }
}

export async function updateShipment(
  shipmentId: string,
  data: UpdateShipmentInput,
  clientId?: string
): Promise<ApiResponse<Shipment>> {
  try {
    return await serverPatch<Shipment>(
      `/shipments/${shipmentId}`,
      data,
      clientId
    );
  } catch (error) {
    console.error("Erro ao atualizar envio:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao atualizar envio",
    };
  }
}

export async function deleteShipment(
  shipmentId: string,
  clientId?: string
): Promise<ApiResponse<{ message: string }>> {
  try {
    return await serverDelete<{ message: string }>(
      `/shipments/${shipmentId}`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao deletar envio:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao deletar envio",
    };
  }
}

export async function updateShipmentStatus(
  shipmentId: string,
  status:
    | "PENDING"
    | "IN_TRANSIT"
    | "OUT_FOR_DELIVERY"
    | "DELIVERED"
    | "FAILED",
  clientId?: string
): Promise<ApiResponse<Shipment>> {
  try {
    return await serverPatch<Shipment>(
      `/shipments/${shipmentId}`,
      { status },
      clientId
    );
  } catch (error) {
    console.error("Erro ao atualizar status do envio:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao atualizar status do envio",
    };
  }
}
