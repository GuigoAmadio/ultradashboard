"use client";

import {
  DataTable,
  DynamicModal,
  useFinances,
  useCRUDModal,
  financesTableConfig,
  transactionModalConfig,
} from "moneymaker-ui";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Plus,
  DollarSign,
  TrendingUp,
  TrendingDown,
  Wallet,
} from "lucide-react";
import type {
  Transaction,
  CreateTransactionDto,
  UpdateTransactionDto,
} from "moneymaker-sdk";

interface FinanceServiceProps {
  clientId: string;
}

export default function FinanceServiceMigrated({
  clientId,
}: FinanceServiceProps) {
  // Hook SDK para transações financeiras
  const {
    transactions,
    loading,
    error,
    create: createTransaction,
    update: updateTransaction,
    delete: deleteTransaction,
    refetch,
  } = useFinances();

  // CRUD Modal
  const transactionModal = useCRUDModal<
    Transaction,
    CreateTransactionDto,
    UpdateTransactionDto
  >(
    {
      create: createTransaction,
      update: updateTransaction,
      delete: deleteTransaction,
      onRefresh: refetch,
    },
    clientId,
    "transação"
  );

  // Calcular estatísticas
  const stats = {
    totalIncome: transactions
      .filter(
        (t: Transaction) => t.type === "INCOME" && t.status === "CONFIRMED"
      )
      .reduce((sum: number, t: Transaction) => sum + t.amount, 0),
    totalExpense: transactions
      .filter(
        (t: Transaction) => t.type === "EXPENSE" && t.status === "CONFIRMED"
      )
      .reduce((sum: number, t: Transaction) => sum + t.amount, 0),
  };

  const balance = stats.totalIncome - stats.totalExpense;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Finanças</h1>
          <p className="text-muted-foreground">
            Controle suas receitas e despesas
          </p>
        </div>
      </div>

      {/* Cards de Resumo */}
      <div className="grid gap-4 md:grid-cols-3">
        <div className="rounded-lg border bg-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Receitas
              </p>
              <p className="text-2xl font-bold text-green-600">
                R$ {stats.totalIncome.toFixed(2).replace(".", ",")}
              </p>
            </div>
            <TrendingUp className="w-8 h-8 text-green-600" />
          </div>
        </div>

        <div className="rounded-lg border bg-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">
                Despesas
              </p>
              <p className="text-2xl font-bold text-red-600">
                R$ {stats.totalExpense.toFixed(2).replace(".", ",")}
              </p>
            </div>
            <TrendingDown className="w-8 h-8 text-red-600" />
          </div>
        </div>

        <div className="rounded-lg border bg-card p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-muted-foreground">Saldo</p>
              <p
                className={`text-2xl font-bold ${
                  balance >= 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                R$ {balance.toFixed(2).replace(".", ",")}
              </p>
            </div>
            <Wallet className="w-8 h-8 text-purple-600" />
          </div>
        </div>
      </div>

      {/* Tabela de Transações */}
      <DataTable
        data={transactions}
        config={financesTableConfig}
        loading={loading}
        error={error?.message}
        onAdd={transactionModal.openCreateModal}
        addButtonLabel="Nova Transação"
        addButtonIcon={<Plus className="w-4 h-4" />}
      />

      {/* Modal de Transação */}
      <DynamicModal
        isOpen={transactionModal.isOpen}
        onClose={transactionModal.closeModal}
        config={transactionModalConfig}
        mode={transactionModal.mode}
        initialValues={transactionModal.selectedItem || undefined}
        onSubmit={
          transactionModal.mode === "create"
            ? transactionModal.handleCreate
            : transactionModal.handleUpdate
        }
        loading={transactionModal.loading}
      />
    </div>
  );
}
