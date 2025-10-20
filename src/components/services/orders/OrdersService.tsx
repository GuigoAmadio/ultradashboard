"use client";

import { DataTable, useOrders } from "moneymaker-ui";
import { ordersTableConfig } from "@/config/tables";
import { ShoppingCart, Package, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Order } from "moneymaker-sdk";

interface OrdersServiceProps {
  clientId: string;
}

export default function OrdersService({ clientId }: OrdersServiceProps) {
  // Hook SDK para pedidos
  const { orders, loading, error } = useOrders();

  // Calcular estatísticas
  const stats = {
    totalOrders: orders.length,
    pendingOrders: orders.filter((o: Order) => o.status === "PENDING").length,
    completedOrders: orders.filter((o: Order) => o.status === "COMPLETED")
      .length,
    totalRevenue: orders
      .filter((o: Order) => o.status === "COMPLETED")
      .reduce((sum: number, o: Order) => sum + (o.total || 0), 0),
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <ShoppingCart className="w-8 h-8" />
            Pedidos
          </h1>
          <p className="text-muted-foreground">
            Acompanhe os pedidos dos clientes
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total de Pedidos
            </CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalOrders}</div>
            <p className="text-xs text-muted-foreground">Todos os pedidos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pendentes</CardTitle>
            <Package className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {stats.pendingOrders}
            </div>
            <p className="text-xs text-muted-foreground">
              Aguardando processamento
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Entregues</CardTitle>
            <Package className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {stats.completedOrders}
            </div>
            <p className="text-xs text-muted-foreground">Pedidos concluídos</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Receita Total</CardTitle>
            <TrendingUp className="h-4 w-4 text-purple-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              R$ {stats.totalRevenue.toFixed(2).replace(".", ",")}
            </div>
            <p className="text-xs text-muted-foreground">
              Dos pedidos entregues
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Tabela de Pedidos */}
      <DataTable
        data={orders}
        config={ordersTableConfig}
        loading={loading}
        error={error?.message}
      />
    </div>
  );
}
