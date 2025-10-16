"use client";

import { useState, useEffect } from "react";
import {
  DollarSign,
  Plus,
  TrendingUp,
  TrendingDown,
  Filter,
  Search,
  Calendar,
  PieChart,
  BarChart3,
  List,
  Eye,
  Building2,
  Banknote,
} from "lucide-react";

// Importar actions e tipos
import {
  Transaction,
  CreateTransactionInput,
  UpdateTransactionInput,
  FinanceSummary,
  TransactionsResponse,
  getTransactionsByClient,
  getFinanceSummary,
  createTransaction as createTransactionAction,
  updateTransaction as updateTransactionAction,
  deleteTransaction as deleteTransactionAction,
} from "@/actions/finance";

// Importar funções auxiliares
import {
  getTransactionTypeLabel,
  getTransactionCategoryLabel,
  getTransactionStatusLabel,
  getCategoryIcon,
  getCategoryColor,
} from "@/types/services/finance";

// Importar modais do bemmecare (adaptados)
import CreateTransactionModal from "./CreateTransactionModal";
import EditTransactionModal from "./EditTransactionModal";
import MyWorkspaceModal from "./MyWorkspaceModal";
import ItauIntegrationModal from "./ItauIntegrationModal";

interface FinanceServiceProps {
  clientId: string;
}

interface FinanceFilters {
  startDate: string;
  endDate: string;
  search: string;
}

export default function FinanceService({ clientId }: FinanceServiceProps) {
  // Estados principais
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [summary, setSummary] = useState<FinanceSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Estados de visualização
  const [viewMode, setViewMode] = useState<"list" | "chart" | "stats">("list");
  const [selectedPeriod, setSelectedPeriod] = useState<
    "week" | "month" | "year"
  >("month");

  // Estados de modais
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isWorkspaceModalOpen, setIsWorkspaceModalOpen] = useState(false);
  const [selectedTransaction, setSelectedTransaction] =
    useState<Transaction | null>(null);

  // Estados de filtros
  const [filters, setFilters] = useState<FinanceFilters>({
    startDate: new Date(new Date().getFullYear(), new Date().getMonth(), 1)
      .toISOString()
      .split("T")[0],
    endDate: new Date().toISOString().split("T")[0],
    search: "",
  });

  // Estados de loading
  const [isCreating, setIsCreating] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  // Estados de filtros por categoria
  const [selectedIncomeCategory, setSelectedIncomeCategory] = useState<
    string | null
  >(null);
  const [selectedExpenseCategory, setSelectedExpenseCategory] = useState<
    string | null
  >(null);

  // Novo estado para modal de integração
  const [isItauModalOpen, setIsItauModalOpen] = useState(false);

  // Carregar dados do cliente
  useEffect(() => {
    const loadFinanceData = async () => {
      try {
        setLoading(true);
        setError(null);

        // Buscar dados reais do backend
        const [transactionsResponse, summaryResponse] = await Promise.all([
          getTransactionsByClient(clientId),
          getFinanceSummary(clientId),
        ]);

        if (transactionsResponse.success && transactionsResponse.data) {
          // O backend retorna { transactions: [], pagination: {} }
          setTransactions(transactionsResponse.data.transactions);
        } else {
          console.warn("Nenhuma transação encontrada, usando array vazio");
          setTransactions([]);
        }

        if (summaryResponse.success && summaryResponse.data) {
          setSummary(summaryResponse.data);
        } else {
          console.warn("Resumo não encontrado, usando valores padrão");
          setSummary({
            totalIncome: 0,
            totalExpenses: 0,
            balance: 0,
            monthlyIncome: 0,
            monthlyExpenses: 0,
            monthlyBalance: 0,
            transactionCount: 0,
          });
        }
      } catch (err) {
        console.error("Erro ao carregar dados financeiros:", err);
        setError("Erro ao carregar dados financeiros");
        setTransactions([]);
        setSummary(null);
      } finally {
        setLoading(false);
      }
    };

    loadFinanceData();
  }, [clientId, filters]);

  const handleCreateTransaction = async (data: CreateTransactionInput) => {
    try {
      setIsCreating(true);

      const response = await createTransactionAction(clientId, data);

      if (response.success && response.data) {
        setTransactions((prev) => [...prev, response.data!]);
        setIsCreateModalOpen(false);

        // Recarregar resumo financeiro
        const summaryResponse = await getFinanceSummary(clientId);
        if (summaryResponse.success && summaryResponse.data) {
          setSummary(summaryResponse.data);
        }
      } else {
        console.error("Erro ao criar transação:", response.error);
        setError(response.error || "Erro ao criar transação");
      }
    } catch (error) {
      console.error("Erro ao criar transação:", error);
      setError("Erro ao criar transação");
    } finally {
      setIsCreating(false);
    }
  };

  const handleUpdateTransaction = async (
    id: string,
    data: UpdateTransactionInput
  ) => {
    try {
      setIsUpdating(true);

      const response = await updateTransactionAction(id, data, clientId);

      if (response.success && response.data) {
        setTransactions((prev) =>
          prev.map((t) => (t.id === id ? response.data! : t))
        );
        setIsEditModalOpen(false);
        setSelectedTransaction(null);

        // Recarregar resumo financeiro
        const summaryResponse = await getFinanceSummary(clientId);
        if (summaryResponse.success && summaryResponse.data) {
          setSummary(summaryResponse.data);
        }
      } else {
        console.error("Erro ao atualizar transação:", response.error);
        setError(response.error || "Erro ao atualizar transação");
      }
    } catch (error) {
      console.error("Erro ao atualizar transação:", error);
      setError("Erro ao atualizar transação");
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDeleteTransaction = async (id: string) => {
    if (!confirm("Tem certeza que deseja excluir esta transação?")) {
      return;
    }

    try {
      setIsDeleting(true);

      const response = await deleteTransactionAction(id, clientId);

      if (response.success) {
        setTransactions((prev) => prev.filter((t) => t.id !== id));

        // Recarregar resumo financeiro
        const summaryResponse = await getFinanceSummary(clientId);
        if (summaryResponse.success && summaryResponse.data) {
          setSummary(summaryResponse.data);
        }
      } else {
        console.error("Erro ao deletar transação:", response.error);
        setError(response.error || "Erro ao deletar transação");
      }
    } catch (error) {
      console.error("Erro ao deletar transação:", error);
      setError("Erro ao deletar transação");
    } finally {
      setIsDeleting(false);
    }
  };

  const handleEditTransaction = (transaction: Transaction) => {
    setSelectedTransaction(transaction);
    setIsEditModalOpen(true);
  };

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div>
              <h1 className="text-2xl font-bold text-text-primary">
                Financeiro
              </h1>
              <p className="text-text-muted">
                Gerencie os gastos e receitas do cliente
              </p>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-center min-h-[400px]">
          <div className="space-y-4 text-center">
            <div className="w-8 h-8 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto" />
            <p className="text-text-muted">Carregando dados financeiros...</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 relative">
      {/* Botão MyWorkspace */}
      <button
        onClick={() => setIsWorkspaceModalOpen(true)}
        className="absolute top-0 left-0 z-10 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium flex items-center gap-2"
      >
        <Building2 className="h-4 w-4" />
        MyWorkspace
      </button>

      {/* Botão de integração Itaú */}
      <button
        onClick={() => setIsItauModalOpen(true)}
        className="absolute top-0 left-32 z-10 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors text-sm font-medium flex items-center gap-2"
      >
        <Banknote className="h-4 w-4" />
        Itaú
      </button>

      {/* Header */}
      <div className="mb-20 relative flex items-center justify-between">
        {/* Saldo Estimado do Mês */}
        <div className="absolute left-0 top-0 right-0">
          <div className="text-center">
            <p className="text-sm text-gray-600 mb-1">
              Saldo Estimado para{" "}
              <span className="font-bold text-gray-800">fechar</span> o Mês
            </p>
            <p
              className={`text-3xl font-bold ${
                summary?.monthlyBalance && summary.monthlyBalance >= 0
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              R${" "}
              {summary?.monthlyBalance
                ? summary.monthlyBalance.toFixed(2)
                : "0,00"}
            </p>
          </div>
        </div>

        <div className="flex flex-1 justify-end items-center space-x-4">
          {/* View Mode Selector */}
          <div className="flex bg-gray-100 rounded-lg p-1">
            <button
              onClick={() => setViewMode("list")}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                viewMode === "list"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <List className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode("chart")}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                viewMode === "chart"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <PieChart className="h-4 w-4" />
            </button>
            <button
              onClick={() => setViewMode("stats")}
              className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                viewMode === "stats"
                  ? "bg-white text-gray-900 shadow-sm"
                  : "text-gray-600 hover:text-gray-900"
              }`}
            >
              <BarChart3 className="h-4 w-4" />
            </button>
          </div>

          {/* Add Transaction Button */}
          <button
            onClick={() => setIsCreateModalOpen(true)}
            className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
          >
            <Plus className="h-4 w-4" />
            <span>Nova Transação</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      {summary && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white/80 backdrop-blur-sm rounded-lg p-6 shadow-lg border border-white/30">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <TrendingUp className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Receitas</p>
                <p className="text-2xl font-bold text-green-600">
                  R${" "}
                  {summary?.totalIncome
                    ? summary.totalIncome.toFixed(2)
                    : "0,00"}
                </p>
              </div>
            </div>
          </div>

          <div className="bg-white/80 backdrop-blur-sm rounded-lg p-6 shadow-lg border border-white/30">
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-red-100 rounded-lg">
                <TrendingDown className="h-6 w-6 text-red-600" />
              </div>
              <div>
                <p className="text-sm text-gray-600">Gastos</p>
                <p className="text-2xl font-bold text-red-600">
                  R${" "}
                  {summary?.totalExpenses
                    ? summary.totalExpenses.toFixed(2)
                    : "0,00"}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Content based on view mode */}
      {viewMode === "list" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Filtros de Categoria para Receitas */}
          <div className="flex flex-wrap gap-3 mb-6 justify-center">
            {[
              "SALARY",
              "FREELANCE",
              "INVESTMENT",
              "BUSINESS",
              "GIFT",
              "OTHER_INCOME",
            ].map((category) => (
              <button
                key={category}
                onClick={() =>
                  setSelectedIncomeCategory(
                    selectedIncomeCategory === category ? null : category
                  )
                }
                className={`w-12 h-12 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center text-xl ${
                  selectedIncomeCategory === category
                    ? "bg-green-100 shadow-green-200 scale-110"
                    : "bg-white hover:scale-105 hover:cursor-pointer"
                }`}
                title={getTransactionCategoryLabel(category as any)}
              >
                <span>{getCategoryIcon(category as any)}</span>
              </button>
            ))}
          </div>
          {/* Filtros de Categoria para Gastos */}
          <div className="flex flex-wrap gap-3 mb-6 justify-center">
            {[
              "FOOD",
              "TRANSPORT",
              "HEALTH",
              "EDUCATION",
              "ENTERTAINMENT",
              "SHOPPING",
              "BILLS",
              "HOME",
              "CAR",
              "TRAVEL",
              "OTHER_EXPENSE",
            ].map((category) => (
              <button
                key={category}
                onClick={() =>
                  setSelectedExpenseCategory(
                    selectedExpenseCategory === category ? null : category
                  )
                }
                className={`w-12 h-12 rounded-full shadow-lg transition-all duration-200 flex items-center justify-center text-xl ${
                  selectedExpenseCategory === category
                    ? "bg-red-100 shadow-red-200 scale-110"
                    : "bg-white hover:scale-105 hover:cursor-pointer"
                }`}
                title={getTransactionCategoryLabel(category as any)}
              >
                <span>{getCategoryIcon(category as any)}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Lista de Transações */}
      {viewMode === "list" && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Seção de Receitas */}
          <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-lg border border-white/30">
            <div className="p-6">
              <div className="space-y-3">
                {transactions
                  .filter((t) => t.type === "INCOME")
                  .filter(
                    (t) =>
                      !selectedIncomeCategory ||
                      t.category === selectedIncomeCategory
                  )
                  .map((transaction) => (
                    <div
                      key={transaction.id}
                      className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer"
                      onClick={() => handleEditTransaction(transaction)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div
                            className={`p-2 rounded-lg ${getCategoryColor(
                              transaction.category as any
                            )}`}
                          >
                            <span className="text-lg">
                              {getCategoryIcon(transaction.category as any)}
                            </span>
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">
                              {transaction.title}
                            </h4>
                            {transaction.description && (
                              <p className="text-sm text-gray-600">
                                {transaction.description}
                              </p>
                            )}
                            <div className="flex items-center space-x-3 mt-1 text-xs text-gray-500">
                              <span>
                                {new Date(transaction.date).toLocaleDateString(
                                  "pt-BR"
                                )}
                              </span>
                              <span className="capitalize">
                                {getTransactionCategoryLabel(
                                  transaction.category as any
                                )}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-semibold text-green-600">
                            +R${" "}
                            {transaction?.amount
                              ? transaction.amount.toFixed(2)
                              : "0,00"}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>

          {/* Seção de Gastos */}
          <div className="bg-white/80 backdrop-blur-sm rounded-lg shadow-lg border border-white/30">
            <div className="p-6">
              <div className="space-y-3">
                {transactions
                  .filter((t) => t.type === "EXPENSE")
                  .filter(
                    (t) =>
                      !selectedExpenseCategory ||
                      t.category === selectedExpenseCategory
                  )
                  .map((transaction) => (
                    <div
                      key={transaction.id}
                      className="border border-gray-200 rounded-lg p-3 hover:shadow-md transition-shadow cursor-pointer"
                      onClick={() => handleEditTransaction(transaction)}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <div
                            className={`p-2 rounded-lg ${getCategoryColor(
                              transaction.category as any
                            )}`}
                          >
                            <span className="text-lg">
                              {getCategoryIcon(transaction.category as any)}
                            </span>
                          </div>
                          <div>
                            <h4 className="font-medium text-gray-900">
                              {transaction.title}
                            </h4>
                            {transaction.description && (
                              <p className="text-sm text-gray-600">
                                {transaction.description}
                              </p>
                            )}
                            <div className="flex items-center space-x-3 mt-1 text-xs text-gray-500">
                              <span>
                                {new Date(transaction.date).toLocaleDateString(
                                  "pt-BR"
                                )}
                              </span>
                              <span className="capitalize">
                                {getTransactionCategoryLabel(
                                  transaction.category as any
                                )}
                              </span>
                            </div>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-lg font-semibold text-red-600">
                            -R${" "}
                            {transaction?.amount
                              ? transaction.amount.toFixed(2)
                              : "0,00"}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modals */}
      <CreateTransactionModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSubmit={handleCreateTransaction}
        isLoading={isCreating}
      />

      <EditTransactionModal
        isOpen={isEditModalOpen}
        onClose={() => {
          setIsEditModalOpen(false);
          setSelectedTransaction(null);
        }}
        onUpdate={handleUpdateTransaction}
        onDelete={handleDeleteTransaction}
        transaction={selectedTransaction}
        isLoading={isUpdating || isDeleting}
      />

      <MyWorkspaceModal
        isOpen={isWorkspaceModalOpen}
        onClose={() => setIsWorkspaceModalOpen(false)}
      />

      <ItauIntegrationModal
        isOpen={isItauModalOpen}
        onClose={() => setIsItauModalOpen(false)}
      />
    </div>
  );
}
