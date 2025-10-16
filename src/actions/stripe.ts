"use server";

import { serverPost, serverGet } from "@/lib/server-api";
import type { ApiResponse } from "@/types/api";

// ========================================
// 📊 TIPOS PARA STRIPE
// ========================================

export interface CheckoutSessionData {
  priceId: string;
  customerEmail: string;
  customerName: string;
  companyName?: string;
  billingCycle: "monthly" | "yearly";
  selectedServices?: string[];
}

export interface CheckoutSessionResponse {
  sessionId: string;
  url: string;
}

export interface SubscriptionData {
  id: string;
  status: string;
  plan: string;
  currentPeriodStart: string;
  currentPeriodEnd: string;
  cancelAtPeriodEnd: boolean;
}

export interface PaymentIntentData {
  id: string;
  amount: number;
  currency: string;
  status: string;
  created: string;
}

// ========================================
// 📡 SERVER ACTIONS
// ========================================

/**
 * Criar sessão de checkout do Stripe
 */
export async function createCheckoutSession(
  data: CheckoutSessionData
): Promise<ApiResponse<CheckoutSessionResponse>> {
  try {
    console.log("🔍 [stripe.ts] Criando sessão de checkout:", data);

    const response = await serverPost<CheckoutSessionResponse>(
      "/stripe/create-checkout-session",
      data
    );

    if (response.success) {
      console.log("✅ [stripe.ts] Sessão criada com sucesso:", response.data);
    } else {
      console.error("❌ [stripe.ts] Erro ao criar sessão:", response.error);
    }

    return response;
  } catch (error) {
    console.error("Erro ao criar sessão de checkout:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao criar sessão de checkout",
    };
  }
}

/**
 * Buscar informações da assinatura atual
 */
export async function getSubscription(
  clientId?: string
): Promise<ApiResponse<SubscriptionData>> {
  try {
    console.log("🔍 [stripe.ts] Buscando assinatura");
    return await serverGet<SubscriptionData>("/stripe/subscription", clientId);
  } catch (error) {
    console.error("Erro ao buscar assinatura:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar assinatura",
    };
  }
}

/**
 * Cancelar assinatura
 */
export async function cancelSubscription(
  clientId?: string
): Promise<ApiResponse<{ message: string }>> {
  try {
    console.log("🔍 [stripe.ts] Cancelando assinatura");
    return await serverPost<{ message: string }>(
      "/stripe/cancel-subscription",
      {},
      clientId
    );
  } catch (error) {
    console.error("Erro ao cancelar assinatura:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao cancelar assinatura",
    };
  }
}

/**
 * Reativar assinatura
 */
export async function reactivateSubscription(
  clientId?: string
): Promise<ApiResponse<{ message: string }>> {
  try {
    console.log("🔍 [stripe.ts] Reativando assinatura");
    return await serverPost<{ message: string }>(
      "/stripe/reactivate-subscription",
      {},
      clientId
    );
  } catch (error) {
    console.error("Erro ao reativar assinatura:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao reativar assinatura",
    };
  }
}

/**
 * Buscar portal de gerenciamento de assinatura
 */
export async function getCustomerPortal(
  clientId?: string
): Promise<ApiResponse<{ url: string }>> {
  try {
    console.log("🔍 [stripe.ts] Buscando portal do cliente");
    return await serverPost<{ url: string }>(
      "/stripe/customer-portal",
      {},
      clientId
    );
  } catch (error) {
    console.error("Erro ao buscar portal:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar portal do cliente",
    };
  }
}

/**
 * Buscar histórico de pagamentos
 */
export async function getPaymentHistory(
  clientId?: string
): Promise<ApiResponse<PaymentIntentData[]>> {
  try {
    console.log("🔍 [stripe.ts] Buscando histórico de pagamentos");
    return await serverGet<PaymentIntentData[]>(
      "/stripe/payment-history",
      clientId
    );
  } catch (error) {
    console.error("Erro ao buscar histórico:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar histórico de pagamentos",
    };
  }
}

/**
 * Atualizar método de pagamento
 */
export async function updatePaymentMethod(
  clientId?: string
): Promise<ApiResponse<{ url: string }>> {
  try {
    console.log("🔍 [stripe.ts] Atualizando método de pagamento");
    return await serverPost<{ url: string }>(
      "/stripe/update-payment-method",
      {},
      clientId
    );
  } catch (error) {
    console.error("Erro ao atualizar método de pagamento:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao atualizar método de pagamento",
    };
  }
}
