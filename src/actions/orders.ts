"use server";

import {
  serverGet,
  serverPost,
  serverPatch,
  serverDelete,
} from "@/lib/server-api";
import type { ApiResponse } from "@/types/api";

export interface Order {
  id: string;
  orderNumber: string;
  clientId: string;
  userId: string;
  status: "PENDING" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED";
  total: number;
  subtotal: number;
  tax?: number;
  shipping?: number;
  discount?: number;
  paymentMethod?: string;
  shippingAddress?: string;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  user?: {
    id: string;
    name: string;
    email: string;
  };
  items?: OrderItem[];
}

export interface OrderItem {
  id: string;
  orderId: string;
  productId: string;
  quantity: number;
  price: number;
  subtotal: number;
  product?: {
    id: string;
    name: string;
    images?: string[];
  };
}

export interface CreateOrderInput {
  userId: string;
  items: {
    productId: string;
    quantity: number;
    price: number;
  }[];
  paymentMethod?: string;
  shippingAddress?: string;
  notes?: string;
}

export interface UpdateOrderInput {
  status?: "PENDING" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED";
  paymentMethod?: string;
  shippingAddress?: string;
  notes?: string;
}

export async function getOrdersByClient(
  clientId: string
): Promise<ApiResponse<Order[]>> {
  try {
    console.log(`🔍 [orders.ts] Buscando pedidos do cliente: ${clientId}`);
    return await serverGet<Order[]>(`/orders`, clientId);
  } catch (error) {
    console.error("Erro ao buscar pedidos:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar pedidos",
    };
  }
}

export async function getOrderById(
  orderId: string
): Promise<ApiResponse<Order>> {
  try {
    return await serverGet<Order>(`/orders/${orderId}`);
  } catch (error) {
    console.error("Erro ao buscar pedido:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar pedido",
    };
  }
}

export async function createOrder(
  clientId: string,
  data: CreateOrderInput
): Promise<ApiResponse<Order>> {
  try {
    return await serverPost<Order>("/orders", { ...data, clientId }, clientId);
  } catch (error) {
    console.error("Erro ao criar pedido:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao criar pedido",
    };
  }
}

export async function updateOrder(
  orderId: string,
  data: UpdateOrderInput,
  clientId?: string
): Promise<ApiResponse<Order>> {
  try {
    return await serverPatch<Order>(`/orders/${orderId}`, data, clientId);
  } catch (error) {
    console.error("Erro ao atualizar pedido:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao atualizar pedido",
    };
  }
}

export async function deleteOrder(
  orderId: string,
  clientId?: string
): Promise<ApiResponse<{ message: string }>> {
  try {
    return await serverDelete<{ message: string }>(
      `/orders/${orderId}`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao deletar pedido:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao deletar pedido",
    };
  }
}

export async function updateOrderStatus(
  orderId: string,
  status: "PENDING" | "PROCESSING" | "SHIPPED" | "DELIVERED" | "CANCELLED",
  clientId?: string
): Promise<ApiResponse<Order>> {
  try {
    return await serverPatch<Order>(`/orders/${orderId}`, { status }, clientId);
  } catch (error) {
    console.error("Erro ao atualizar status do pedido:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao atualizar status do pedido",
    };
  }
}
