// Tipos para Finanças (reaproveitados do bemmecare)

export interface Transaction {
  id: string;
  title: string;
  description?: string;
  amount: number;
  type: TransactionType;
  category: TransactionCategory;
  status: TransactionStatus;
  date: string;
  isRecurring: boolean;
  tags: string[];
  recurringPattern?: unknown;
  clientId: string;
  userId: string;
  workspaceId?: string;
  categoryId?: string;
  createdAt: string;
  updatedAt: string;
  categoryInfo?: {
    id: string;
    name: string;
    type: string;
  };
  user?: {
    id: string;
    name: string;
    email: string;
  };
}

export enum TransactionType {
  INCOME = "INCOME",
  EXPENSE = "EXPENSE",
}

export enum TransactionStatus {
  PENDING = "PENDING",
  CONFIRMED = "CONFIRMED",
  CANCELLED = "CANCELLED",
}

export enum TransactionCategory {
  SALARY = "SALARY",
  BONUS = "BONUS",
  COMMISSION = "COMMISSION",
  INVESTMENT = "INVESTMENT",
  RENT = "RENT",
  UTILITIES = "UTILITIES",
  FOOD = "FOOD",
  TRANSPORT = "TRANSPORT",
  HEALTH = "HEALTH",
  ENTERTAINMENT = "ENTERTAINMENT",
  EDUCATION = "EDUCATION",
  SHOPPING = "SHOPPING",
  BILLS = "BILLS",
  HOME = "HOME",
  CAR = "CAR",
  TRAVEL = "TRAVEL",
  FREELANCE = "FREELANCE",
  BUSINESS = "BUSINESS",
  GIFT = "GIFT",
  OTHER_INCOME = "OTHER_INCOME",
  OTHER_EXPENSE = "OTHER_EXPENSE",
  OTHER = "OTHER",
}

export interface CreateTransactionInput {
  title: string;
  description?: string;
  amount: number;
  type: TransactionType;
  category: TransactionCategory;
  status?: TransactionStatus;
  date: string;
  isRecurring?: boolean;
  tags?: string[];
  recurringPattern?: unknown;
  workspaceId?: string;
}

export interface UpdateTransactionInput {
  title?: string;
  description?: string;
  amount?: number;
  type?: TransactionType;
  category?: TransactionCategory;
  status?: TransactionStatus;
  date?: string;
  isRecurring?: boolean;
  tags?: string[];
  recurringPattern?: unknown;
  workspaceId?: string;
}

export interface FinanceSummary {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
  monthlyIncome: number;
  monthlyExpenses: number;
  monthlyBalance: number;
  transactionCount: number;
  categoryBreakdown: {
    category: string;
    amount: number;
    percentage: number;
    transactionCount: number;
  }[];
  monthlyTrend: {
    month: string;
    income: number;
    expenses: number;
    balance: number;
  }[];
}

export interface FinanceFilters {
  page?: number;
  limit?: number;
  type?: TransactionType;
  status?: TransactionStatus;
  category?: TransactionCategory;
  startDate?: string;
  endDate?: string;
  minAmount?: number;
  maxAmount?: number;
  search?: string;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
  workspaceId?: string;
}

// Funções auxiliares (reaproveitadas do bemmecare)
export function getTransactionTypeLabel(type: TransactionType): string {
  const labels = {
    [TransactionType.INCOME]: "Receita",
    [TransactionType.EXPENSE]: "Despesa",
  };
  return labels[type] || type;
}

export function getTransactionCategoryLabel(
  category: TransactionCategory
): string {
  const labels = {
    [TransactionCategory.SALARY]: "Salário",
    [TransactionCategory.BONUS]: "Bônus",
    [TransactionCategory.COMMISSION]: "Comissão",
    [TransactionCategory.INVESTMENT]: "Investimento",
    [TransactionCategory.RENT]: "Aluguel",
    [TransactionCategory.UTILITIES]: "Utilidades",
    [TransactionCategory.FOOD]: "Alimentação",
    [TransactionCategory.TRANSPORT]: "Transporte",
    [TransactionCategory.HEALTH]: "Saúde",
    [TransactionCategory.ENTERTAINMENT]: "Entretenimento",
    [TransactionCategory.EDUCATION]: "Educação",
    [TransactionCategory.SHOPPING]: "Compras",
    [TransactionCategory.BILLS]: "Contas",
    [TransactionCategory.HOME]: "Casa",
    [TransactionCategory.CAR]: "Carro",
    [TransactionCategory.TRAVEL]: "Viagem",
    [TransactionCategory.FREELANCE]: "Freelance",
    [TransactionCategory.BUSINESS]: "Negócios",
    [TransactionCategory.GIFT]: "Presente",
    [TransactionCategory.OTHER_INCOME]: "Outras Receitas",
    [TransactionCategory.OTHER_EXPENSE]: "Outras Despesas",
    [TransactionCategory.OTHER]: "Outros",
  };
  return labels[category] || category;
}

export function getTransactionStatusLabel(status: TransactionStatus): string {
  const labels = {
    [TransactionStatus.PENDING]: "Pendente",
    [TransactionStatus.CONFIRMED]: "Confirmado",
    [TransactionStatus.CANCELLED]: "Cancelado",
  };
  return labels[status] || status;
}

export function getCategoryIcon(category: TransactionCategory): string {
  const icons = {
    [TransactionCategory.SALARY]: "💼",
    [TransactionCategory.BONUS]: "🎁",
    [TransactionCategory.COMMISSION]: "💰",
    [TransactionCategory.INVESTMENT]: "📈",
    [TransactionCategory.RENT]: "🏠",
    [TransactionCategory.UTILITIES]: "⚡",
    [TransactionCategory.FOOD]: "🍽️",
    [TransactionCategory.TRANSPORT]: "🚗",
    [TransactionCategory.HEALTH]: "🏥",
    [TransactionCategory.ENTERTAINMENT]: "🎬",
    [TransactionCategory.EDUCATION]: "📚",
    [TransactionCategory.SHOPPING]: "🛍️",
    [TransactionCategory.BILLS]: "📄",
    [TransactionCategory.HOME]: "🏡",
    [TransactionCategory.CAR]: "🚙",
    [TransactionCategory.TRAVEL]: "✈️",
    [TransactionCategory.FREELANCE]: "💻",
    [TransactionCategory.BUSINESS]: "🏢",
    [TransactionCategory.GIFT]: "🎁",
    [TransactionCategory.OTHER_INCOME]: "💰",
    [TransactionCategory.OTHER_EXPENSE]: "💸",
    [TransactionCategory.OTHER]: "📋",
  };
  return icons[category] || "📋";
}

export function getCategoryColor(category: TransactionCategory): string {
  const colors = {
    [TransactionCategory.SALARY]: "bg-green-100 text-green-800",
    [TransactionCategory.BONUS]: "bg-yellow-100 text-yellow-800",
    [TransactionCategory.COMMISSION]: "bg-blue-100 text-blue-800",
    [TransactionCategory.INVESTMENT]: "bg-purple-100 text-purple-800",
    [TransactionCategory.RENT]: "bg-red-100 text-red-800",
    [TransactionCategory.UTILITIES]: "bg-orange-100 text-orange-800",
    [TransactionCategory.FOOD]: "bg-green-100 text-green-800",
    [TransactionCategory.TRANSPORT]: "bg-blue-100 text-blue-800",
    [TransactionCategory.HEALTH]: "bg-pink-100 text-pink-800",
    [TransactionCategory.ENTERTAINMENT]: "bg-purple-100 text-purple-800",
    [TransactionCategory.EDUCATION]: "bg-indigo-100 text-indigo-800",
    [TransactionCategory.SHOPPING]: "bg-yellow-100 text-yellow-800",
    [TransactionCategory.BILLS]: "bg-red-100 text-red-800",
    [TransactionCategory.HOME]: "bg-gray-100 text-gray-800",
    [TransactionCategory.CAR]: "bg-blue-100 text-blue-800",
    [TransactionCategory.TRAVEL]: "bg-cyan-100 text-cyan-800",
    [TransactionCategory.FREELANCE]: "bg-emerald-100 text-emerald-800",
    [TransactionCategory.BUSINESS]: "bg-slate-100 text-slate-800",
    [TransactionCategory.GIFT]: "bg-pink-100 text-pink-800",
    [TransactionCategory.OTHER_INCOME]: "bg-green-100 text-green-800",
    [TransactionCategory.OTHER_EXPENSE]: "bg-red-100 text-red-800",
    [TransactionCategory.OTHER]: "bg-gray-100 text-gray-800",
  };
  return colors[category] || "bg-gray-100 text-gray-800";
}
