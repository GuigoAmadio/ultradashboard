"use server";

import {
  serverDelete,
  serverGet,
  serverPatch,
  serverPost,
} from "@/lib/server-api";
import type { ApiResponse } from "@/types/api";

export interface Product {
  id: string;
  clientId: string;
  name: string;
  description?: string;
  price: number;
  stock: number;
  sku?: string;
  categoryId?: string;
  images?: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  category?: {
    id: string;
    name: string;
  };
}

export interface CreateProductInput {
  name: string;
  description?: string;
  price: number;
  stock: number;
  sku?: string;
  categoryId?: string;
  images?: string[];
  isActive?: boolean;
}

export interface UpdateProductInput {
  name?: string;
  description?: string;
  price?: number;
  stock?: number;
  sku?: string;
  categoryId?: string;
  images?: string[];
  isActive?: boolean;
}

export async function getProductsByClient(
  clientId: string
): Promise<ApiResponse<Product[]>> {
  try {
    console.log(`🔍 [products.ts] Buscando produtos do cliente: ${clientId}`);
    return await serverGet<Product[]>(`/products?isActive=true`, clientId);
  } catch (error) {
    console.error("Erro ao buscar produtos:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar produtos",
    };
  }
}

export async function getProductById(
  productId: string,
  clientId?: string
): Promise<ApiResponse<Product>> {
  try {
    return await serverGet<Product>(`/products/${productId}`, clientId);
  } catch (error) {
    console.error("Erro ao buscar produto:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar produto",
    };
  }
}

export async function createProduct(
  clientId: string,
  data: CreateProductInput
): Promise<ApiResponse<Product>> {
  try {
    return await serverPost<Product>(
      "/products",
      { ...data, clientId },
      clientId
    );
  } catch (error) {
    console.error("Erro ao criar produto:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao criar produto",
    };
  }
}

export async function updateProduct(
  productId: string,
  data: UpdateProductInput,
  clientId?: string
): Promise<ApiResponse<Product>> {
  try {
    return await serverPatch<Product>(`/products/${productId}`, data, clientId);
  } catch (error) {
    console.error("Erro ao atualizar produto:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao atualizar produto",
    };
  }
}

export async function deleteProduct(
  productId: string,
  clientId?: string
): Promise<ApiResponse<{ message: string }>> {
  try {
    return await serverDelete<{ message: string }>(
      `/products/${productId}`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao deletar produto:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao deletar produto",
    };
  }
}

export async function toggleProductStatus(
  productId: string,
  isActive: boolean,
  clientId?: string
): Promise<ApiResponse<Product>> {
  try {
    return await serverPatch<Product>(
      `/products/${productId}`,
      { isActive },
      clientId
    );
  } catch (error) {
    console.error("Erro ao alterar status do produto:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao alterar status do produto",
    };
  }
}
