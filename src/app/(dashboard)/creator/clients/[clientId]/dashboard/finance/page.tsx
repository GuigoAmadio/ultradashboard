"use client";

import { useEffect, useState } from "react";
import { useService } from "@/context/ServiceContext";
import {
  getTransactionsByClient,
  getFinanceSummary,
  createTransaction,
  updateTransaction,
  deleteTransaction,
  type Transaction,
  type FinanceSummary,
} from "@/actions/finance";
import {
  DollarSign,
  Plus,
  TrendingUp,
  TrendingDown,
  Loader2,
  PieChart,
  Calendar,
  Filter,
} from "lucide-react";

export default function FinancePage() {
  const { client, isLoading: clientLoading } = useService();
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [summary, setSummary] = useState<FinanceSummary | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState<string>("ALL");
  const [selectedPeriod, setSelectedPeriod] = useState<string>("MONTH");

  useEffect(() => {
    if (client?.id) {
      loadFinanceData();
    }
  }, [client?.id]);

  const loadFinanceData = async () => {
    if (!client?.id) return;

    try {
      setLoading(true);
      const [transactionsRes, summaryRes] = await Promise.all([
        getTransactionsByClient(client.id),
        getFinanceSummary(client.id),
      ]);

      // ✅ Garantir que sempre seja um array
      if (transactionsRes.success && transactionsRes.data) {
        setTransactions(Array.isArray(transactionsRes.data) ? transactionsRes.data : []);
      } else {
        setTransactions([]);
      }

      if (summaryRes.success && summaryRes.data) {
        setSummary(summaryRes.data);
      } else {
        setSummary(null);
      }
    } catch (error) {
      console.error("Erro ao carregar dados financeiros:", error);
      setTransactions([]);
      setSummary(null);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteTransaction = async (transactionId: string) => {
    if (confirm("Tem certeza que deseja excluir esta transação?")) {
      const response = await deleteTransaction(transactionId, client?.id);
      if (response.success) {
        await loadFinanceData();
      }
    }
  };

  // ✅ Garantir que transactions sempre seja um array antes de filtrar
  const filteredTransactions = Array.isArray(transactions) 
    ? transactions.filter((transaction) => {
        const matchesType =
          selectedType === "ALL" || transaction.type === selectedType;
        return matchesType;
      })
    : [];

  if (clientLoading || loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-12 h-12 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Financeiro</h1>
          <p className="text-gray-600 mt-1">
            Gerencie as finanças de {client?.name}
          </p>
        </div>
        <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-5 h-5 mr-2" />
          Nova Transação
        </button>
      </div>

      {/* Resumo Financeiro */}
      {summary && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <TrendingUp className="w-8 h-8" />
              <span className="text-sm opacity-90">Receitas</span>
            </div>
            <p className="text-3xl font-bold">
              R$ {summary.totalIncome.toFixed(2)}
            </p>
            <p className="text-sm opacity-90 mt-1">
              Mensal: R$ {summary.monthlyIncome.toFixed(2)}
            </p>
          </div>

          <div className="bg-gradient-to-br from-red-500 to-red-600 rounded-lg shadow-lg p-6 text-white">
            <div className="flex items-center justify-between mb-4">
              <TrendingDown className="w-8 h-8" />
              <span className="text-sm opacity-90">Despesas</span>
            </div>
            <p className="text-3xl font-bold">
              R$ {summary.totalExpenses.toFixed(2)}
            </p>
            <p className="text-sm opacity-90 mt-1">
              Mensal: R$ {summary.monthlyExpenses.toFixed(2)}
            </p>
          </div>

          <div
            className={`bg-gradient-to-br ${
              summary.balance >= 0
                ? "from-blue-500 to-blue-600"
                : "from-gray-500 to-gray-600"
            } rounded-lg shadow-lg p-6 text-white`}
          >
            <div className="flex items-center justify-between mb-4">
              <DollarSign className="w-8 h-8" />
              <span className="text-sm opacity-90">Saldo</span>
            </div>
            <p className="text-3xl font-bold">
              R$ {summary.balance.toFixed(2)}
            </p>
            <p className="text-sm opacity-90 mt-1">
              Mensal: R$ {summary.monthlyBalance.toFixed(2)}
            </p>
          </div>
        </div>
      )}

      {/* Filtros */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="flex items-center space-x-4">
          <Filter className="w-5 h-5 text-gray-400" />
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="ALL">Todas as Transações</option>
            <option value="INCOME">Receitas</option>
            <option value="EXPENSE">Despesas</option>
          </select>

          <select
            value={selectedPeriod}
            onChange={(e) => setSelectedPeriod(e.target.value)}
            className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="WEEK">Esta Semana</option>
            <option value="MONTH">Este Mês</option>
            <option value="YEAR">Este Ano</option>
            <option value="ALL">Todo Período</option>
          </select>
        </div>
      </div>

      {/* Lista de Transações */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Receitas */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Receitas</h3>
              <div className="flex items-center text-green-600">
                <TrendingUp className="w-5 h-5 mr-1" />
                <span className="font-bold">
                  R${" "}
                  {transactions
                    .filter((t) => t.type === "INCOME")
                    .reduce((sum, t) => sum + t.amount, 0)
                    .toFixed(2)}
                </span>
              </div>
            </div>
          </div>
          <div className="divide-y divide-gray-200 max-h-[500px] overflow-y-auto">
            {filteredTransactions
              .filter((t) => t.type === "INCOME")
              .map((transaction) => (
                <div key={transaction.id} className="p-4 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">
                        {transaction.title}
                      </h4>
                      {transaction.description && (
                        <p className="text-sm text-gray-600 mt-1">
                          {transaction.description}
                        </p>
                      )}
                      <div className="flex items-center text-xs text-gray-500 mt-1">
                        <Calendar className="w-3 h-3 mr-1" />
                        {new Date(transaction.date).toLocaleDateString("pt-BR")}
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <p className="text-lg font-bold text-green-600">
                        +R$ {transaction.amount.toFixed(2)}
                      </p>
                      <button
                        onClick={() => handleDeleteTransaction(transaction.id)}
                        className="text-xs text-red-600 hover:text-red-700 mt-1"
                      >
                        Excluir
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            {filteredTransactions.filter((t) => t.type === "INCOME").length ===
              0 && (
              <div className="p-8 text-center text-gray-500">
                <TrendingUp className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>Nenhuma receita encontrada</p>
              </div>
            )}
          </div>
        </div>

        {/* Despesas */}
        <div className="bg-white rounded-lg shadow-sm">
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-semibold text-gray-900">Despesas</h3>
              <div className="flex items-center text-red-600">
                <TrendingDown className="w-5 h-5 mr-1" />
                <span className="font-bold">
                  R${" "}
                  {transactions
                    .filter((t) => t.type === "EXPENSE")
                    .reduce((sum, t) => sum + t.amount, 0)
                    .toFixed(2)}
                </span>
              </div>
            </div>
          </div>
          <div className="divide-y divide-gray-200 max-h-[500px] overflow-y-auto">
            {filteredTransactions
              .filter((t) => t.type === "EXPENSE")
              .map((transaction) => (
                <div key={transaction.id} className="p-4 hover:bg-gray-50">
                  <div className="flex items-center justify-between">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">
                        {transaction.title}
                      </h4>
                      {transaction.description && (
                        <p className="text-sm text-gray-600 mt-1">
                          {transaction.description}
                        </p>
                      )}
                      <div className="flex items-center text-xs text-gray-500 mt-1">
                        <Calendar className="w-3 h-3 mr-1" />
                        {new Date(transaction.date).toLocaleDateString("pt-BR")}
                      </div>
                    </div>
                    <div className="text-right ml-4">
                      <p className="text-lg font-bold text-red-600">
                        -R$ {transaction.amount.toFixed(2)}
                      </p>
                      <button
                        onClick={() => handleDeleteTransaction(transaction.id)}
                        className="text-xs text-red-600 hover:text-red-700 mt-1"
                      >
                        Excluir
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            {filteredTransactions.filter((t) => t.type === "EXPENSE").length ===
              0 && (
              <div className="p-8 text-center text-gray-500">
                <TrendingDown className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p>Nenhuma despesa encontrada</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Stats Adicionais */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total de Transações</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {transactions.length}
              </p>
            </div>
            <PieChart className="w-12 h-12 text-gray-400" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Média de Receitas</p>
              <p className="text-3xl font-bold text-green-600 mt-1">
                R${" "}
                {transactions.filter((t) => t.type === "INCOME").length > 0
                  ? (
                      transactions
                        .filter((t) => t.type === "INCOME")
                        .reduce((sum, t) => sum + t.amount, 0) /
                      transactions.filter((t) => t.type === "INCOME").length
                    ).toFixed(2)
                  : "0.00"}
              </p>
            </div>
            <TrendingUp className="w-12 h-12 text-green-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Média de Despesas</p>
              <p className="text-3xl font-bold text-red-600 mt-1">
                R${" "}
                {transactions.filter((t) => t.type === "EXPENSE").length > 0
                  ? (
                      transactions
                        .filter((t) => t.type === "EXPENSE")
                        .reduce((sum, t) => sum + t.amount, 0) /
                      transactions.filter((t) => t.type === "EXPENSE").length
                    ).toFixed(2)
                  : "0.00"}
              </p>
            </div>
            <TrendingDown className="w-12 h-12 text-red-600" />
          </div>
        </div>
      </div>
    </div>
  );
}
