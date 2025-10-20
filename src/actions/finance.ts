"use server";

import {
  serverPost,
  serverGet,
  serverPatch,
  serverDelete,
} from "@/lib/server-api";
import type { ApiResponse } from "@/types/api";

export interface Transaction {
  id: string;
  clientId: string;
  userId: string;
  title: string;
  description?: string;
  amount: number;
  type: "INCOME" | "EXPENSE";
  category:
    | "SALARY"
    | "FREELANCE"
    | "INVESTMENT"
    | "BUSINESS"
    | "GIFT"
    | "FOOD"
    | "TRANSPORT"
    | "HEALTH"
    | "EDUCATION"
    | "ENTERTAINMENT"
    | "SHOPPING"
    | "BILLS"
    | "HOME"
    | "CAR"
    | "TRAVEL"
    | "OTHER_INCOME"
    | "OTHER_EXPENSE";
  status: "PENDING" | "COMPLETED" | "CANCELLED";
  date: string;
  tags?: string[];
  isRecurring: boolean;
  recurringPattern?: {
    frequency: "daily" | "weekly" | "monthly" | "yearly";
    interval: number;
  };
  createdAt: string;
  updatedAt: string;
}

export interface CreateTransactionInput {
  userId: string;
  title: string;
  description?: string;
  amount: number;
  type: "INCOME" | "EXPENSE";
  category:
    | "SALARY"
    | "FREELANCE"
    | "INVESTMENT"
    | "BUSINESS"
    | "GIFT"
    | "FOOD"
    | "TRANSPORT"
    | "HEALTH"
    | "EDUCATION"
    | "ENTERTAINMENT"
    | "SHOPPING"
    | "BILLS"
    | "HOME"
    | "CAR"
    | "TRAVEL"
    | "OTHER_INCOME"
    | "OTHER_EXPENSE";
  date: string;
  tags?: string[];
  isRecurring?: boolean;
  recurringPattern?: {
    frequency: "daily" | "weekly" | "monthly" | "yearly";
    interval: number;
  };
}

export interface UpdateTransactionInput {
  title?: string;
  description?: string;
  amount?: number;
  type?: "INCOME" | "EXPENSE";
  category?: string;
  status?: "PENDING" | "COMPLETED" | "CANCELLED";
  date?: string;
  tags?: string[];
  isRecurring?: boolean;
  recurringPattern?: {
    frequency: "daily" | "weekly" | "monthly" | "yearly";
    interval: number;
  };
}

export interface FinanceSummary {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  monthlyBalance: number;
  transactionCount: number;
}

export interface TransactionsResponse {
  transactions: Transaction[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export async function getTransactionsByClient(
  clientId: string
): Promise<ApiResponse<TransactionsResponse>> {
  try {
    console.log(`🔍 [finance.ts] Buscando transações do cliente: ${clientId}`);
    return await serverGet<TransactionsResponse>(
      `/finances/transactions`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao buscar transações:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar transações",
    };
  }
}

export async function getTransactionById(
  transactionId: string,
  clientId: string
): Promise<ApiResponse<Transaction>> {
  try {
    return await serverGet<Transaction>(
      `/finances/transactions/${transactionId}`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao buscar transação:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar transação",
    };
  }
}

export async function getFinanceSummary(
  clientId: string
): Promise<ApiResponse<FinanceSummary>> {
  try {
    console.log(
      `🔍 [finance.ts] Buscando resumo financeiro do cliente: ${clientId}`
    );
    return await serverGet<FinanceSummary>(`/finances/transactions/summary`, clientId);
  } catch (error) {
    console.error("Erro ao buscar resumo financeiro:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao buscar resumo financeiro",
    };
  }
}

export async function createTransaction(
  clientId: string,
  data: CreateTransactionInput
): Promise<ApiResponse<Transaction>> {
  try {
    return await serverPost<Transaction>(
      "/finances/transactions",
      { ...data, clientId },
      clientId
    );
  } catch (error) {
    console.error("Erro ao criar transação:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao criar transação",
    };
  }
}

export async function updateTransaction(
  transactionId: string,
  data: UpdateTransactionInput,
  clientId?: string
): Promise<ApiResponse<Transaction>> {
  try {
    return await serverPatch<Transaction>(
      `/finances/transactions/${transactionId}`,
      data,
      clientId
    );
  } catch (error) {
    console.error("Erro ao atualizar transação:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao atualizar transação",
    };
  }
}

export async function deleteTransaction(
  transactionId: string,
  clientId?: string
): Promise<ApiResponse<{ message: string }>> {
  try {
    return await serverDelete<{ message: string }>(
      `/finances/transactions/${transactionId}`,
      clientId
    );
  } catch (error) {
    console.error("Erro ao deletar transação:", error);
    return {
      success: false,
      data: null,
      error: "Erro ao deletar transação",
    };
  }
}
