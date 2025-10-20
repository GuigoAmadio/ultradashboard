"use client";

import {
  useWorkspaces,
  useWorkspace,
  useFinances,
  useGoals,
  useBudgets,
} from "moneymaker-ui";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Briefcase,
  DollarSign,
  TrendingUp,
  Target,
  Wallet,
  Users,
} from "lucide-react";

interface WorkspaceServiceProps {
  clientId: string;
  workspaceId?: string;
}

export default function WorkspaceService({
  clientId,
  workspaceId,
}: WorkspaceServiceProps) {
  // Hooks do SDK
  const { workspaces, loading: loadingWorkspaces } = useWorkspaces();
  const {
    workspace,
    stats,
    members,
    loading: loadingWorkspace,
  } = useWorkspace(workspaceId || workspaces[0]?.id || "");
  const { transactions } = useFinances({
    workspaceId: workspaceId || workspaces[0]?.id,
  });
  const { goals } = useGoals({ workspaceId: workspaceId || workspaces[0]?.id });
  const { budgets } = useBudgets({
    workspaceId: workspaceId || workspaces[0]?.id,
  });

  const currentWorkspace = workspace || workspaces[0];

  if (loadingWorkspaces || loadingWorkspace) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <p className="text-muted-foreground">Carregando workspace...</p>
      </div>
    );
  }

  if (!currentWorkspace) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Nenhum Workspace</h3>
          <p className="text-muted-foreground">
            Crie seu primeiro workspace para começar
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Briefcase className="w-8 h-8" />
            {currentWorkspace.name}
          </h1>
          <p className="text-muted-foreground">
            {currentWorkspace.description || "Seu workspace financeiro"}
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      {stats && (
        <div className="grid gap-4 md:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Receita Total
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-green-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">
                R${" "}
                {((stats.totalIncome || 0) / 100).toFixed(2).replace(".", ",")}
              </div>
              <p className="text-xs text-muted-foreground">Total de entradas</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">
                Despesa Total
              </CardTitle>
              <TrendingUp className="h-4 w-4 text-red-600 rotate-180" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-red-600">
                R${" "}
                {((stats.totalExpense || 0) / 100).toFixed(2).replace(".", ",")}
              </div>
              <p className="text-xs text-muted-foreground">Total de saídas</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Saldo</CardTitle>
              <Wallet className="h-4 w-4 text-purple-600" />
            </CardHeader>
            <CardContent>
              <div
                className={`text-2xl font-bold ${
                  (stats.balance || 0) >= 0 ? "text-green-600" : "text-red-600"
                }`}
              >
                R$ {((stats.balance || 0) / 100).toFixed(2).replace(".", ",")}
              </div>
              <p className="text-xs text-muted-foreground">Balanço atual</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Membros</CardTitle>
              <Users className="h-4 w-4 text-blue-600" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{members?.length || 0}</div>
              <p className="text-xs text-muted-foreground">
                Pessoas no workspace
              </p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Tabs */}
      <Tabs defaultValue="overview" className="space-y-4">
        <TabsList>
          <TabsTrigger value="overview">Visão Geral</TabsTrigger>
          <TabsTrigger value="transactions">Transações</TabsTrigger>
          <TabsTrigger value="goals">Metas</TabsTrigger>
          <TabsTrigger value="budgets">Orçamentos</TabsTrigger>
          <TabsTrigger value="members">Membros</TabsTrigger>
        </TabsList>

        <TabsContent value="overview">
          <div className="grid gap-4 md:grid-cols-2">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5" />
                  Transações Recentes
                </CardTitle>
              </CardHeader>
              <CardContent>
                {transactions.length === 0 ? (
                  <p className="text-center py-8 text-muted-foreground">
                    Nenhuma transação registrada
                  </p>
                ) : (
                  <div className="space-y-2">
                    {transactions.slice(0, 5).map((transaction: any) => (
                      <div
                        key={transaction.id}
                        className="flex items-center justify-between border-b pb-2"
                      >
                        <div>
                          <p className="font-medium">{transaction.title}</p>
                          <p className="text-sm text-muted-foreground">
                            {new Date(transaction.date).toLocaleDateString(
                              "pt-BR"
                            )}
                          </p>
                        </div>
                        <span
                          className={`font-semibold ${
                            transaction.type === "INCOME"
                              ? "text-green-600"
                              : "text-red-600"
                          }`}
                        >
                          {transaction.type === "INCOME" ? "+" : "-"} R${" "}
                          {transaction.amount.toFixed(2).replace(".", ",")}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="w-5 h-5" />
                  Metas Ativas
                </CardTitle>
              </CardHeader>
              <CardContent>
                {goals.length === 0 ? (
                  <p className="text-center py-8 text-muted-foreground">
                    Nenhuma meta definida
                  </p>
                ) : (
                  <div className="space-y-3">
                    {goals.slice(0, 3).map((goal: any) => (
                      <div key={goal.id} className="space-y-1">
                        <div className="flex justify-between">
                          <span className="font-medium">{goal.name}</span>
                          <span className="text-sm text-muted-foreground">
                            {goal.currentAmount} / {goal.targetAmount}
                          </span>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-blue-600 h-2 rounded-full"
                            style={{
                              width: `${
                                (goal.currentAmount / goal.targetAmount) * 100
                              }%`,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="transactions">
          <Card>
            <CardHeader>
              <CardTitle>Todas as Transações</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-center py-8 text-muted-foreground">
                Use o módulo de Finanças para ver todas as transações
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="goals">
          <Card>
            <CardHeader>
              <CardTitle>Metas Financeiras</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-center py-8 text-muted-foreground">
                {goals.length} metas cadastradas
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="budgets">
          <Card>
            <CardHeader>
              <CardTitle>Orçamentos</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-center py-8 text-muted-foreground">
                {budgets.length} orçamentos cadastrados
              </p>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="members">
          <Card>
            <CardHeader>
              <CardTitle>Membros do Workspace</CardTitle>
            </CardHeader>
            <CardContent>
              {!members || members.length === 0 ? (
                <p className="text-center py-8 text-muted-foreground">
                  Nenhum membro no workspace
                </p>
              ) : (
                <div className="space-y-2">
                  {members.map((member: any) => (
                    <div
                      key={member.id}
                      className="flex items-center justify-between border-b pb-2"
                    >
                      <div>
                        <p className="font-medium">
                          {member.user?.name || "Usuário"}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {member.role}
                        </p>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {new Date(member.joinedAt).toLocaleDateString("pt-BR")}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
