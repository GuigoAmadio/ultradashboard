"use client";

import { useState, useEffect } from "react";
import { DataTable } from "moneymaker-ui";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Truck, Package, CheckCircle, Clock } from "lucide-react";
import { getShipmentsByClient, type Shipment } from "@/actions/shipments";

interface ShipmentsServiceProps {
  clientId: string;
}

// Config básica da tabela de envios
const shipmentsTableConfig = {
  entity: "shipments",
  columns: [
    {
      key: "trackingCode",
      label: "Código de Rastreio",
      type: "text" as const,
      sortable: true,
    },
    {
      key: "carrier",
      label: "Transportadora",
      type: "text" as const,
    },
    {
      key: "status",
      label: "Status",
      type: "badge" as const,
      badgeConfig: {
        colorMap: {
          PENDING: "bg-yellow-100 text-yellow-800",
          IN_TRANSIT: "bg-blue-100 text-blue-800",
          DELIVERED: "bg-green-100 text-green-800",
          FAILED: "bg-red-100 text-red-800",
        },
        textMap: {
          PENDING: "Pendente",
          IN_TRANSIT: "Em Trânsito",
          DELIVERED: "Entregue",
          FAILED: "Falhou",
        },
      },
    },
    {
      key: "shippedAt",
      label: "Data de Envio",
      type: "date" as const,
      sortable: true,
    },
    {
      key: "estimatedDelivery",
      label: "Previsão de Entrega",
      type: "date" as const,
      sortable: true,
    },
  ],
  searchable: true,
  searchFields: ["trackingCode", "carrier"],
  pagination: {
    enabled: true,
    pageSize: 20,
    pageSizeOptions: [10, 20, 50],
    showTotal: true,
  },
  refreshable: true,
  emptyState: {
    title: "Nenhum envio registrado",
    description: "Os envios aparecerão aqui quando forem criados",
  },
};

export default function ShipmentsService({ clientId }: ShipmentsServiceProps) {
  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Carregar envios
  const loadShipments = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getShipmentsByClient(clientId);

      if (response.success && response.data) {
        setShipments(response.data);
      } else {
        setError(response.error || "Erro ao carregar envios");
        setShipments([]);
      }
    } catch (error) {
      console.error("Erro ao carregar envios:", error);
      setError("Erro ao carregar envios");
      setShipments([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadShipments();
  }, [clientId]);

  // Calcular estatísticas
  const stats = {
    totalShipments: shipments.length,
    pending: shipments.filter((s) => s.status === "PENDING").length,
    inTransit: shipments.filter((s) => s.status === "IN_TRANSIT").length,
    delivered: shipments.filter((s) => s.status === "DELIVERED").length,
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Truck className="w-8 h-8" />
            Envios
          </h1>
          <p className="text-muted-foreground">
            Acompanhe o status das entregas
          </p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 md:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">
              Total de Envios
            </CardTitle>
            <Truck className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stats.totalShipments}</div>
            <p className="text-xs text-muted-foreground">Todos os envios</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pendentes</CardTitle>
            <Clock className="h-4 w-4 text-yellow-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">
              {stats.pending}
            </div>
            <p className="text-xs text-muted-foreground">Aguardando envio</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Em Trânsito</CardTitle>
            <Truck className="h-4 w-4 text-blue-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">
              {stats.inTransit}
            </div>
            <p className="text-xs text-muted-foreground">A caminho</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Entregues</CardTitle>
            <CheckCircle className="h-4 w-4 text-green-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">
              {stats.delivered}
            </div>
            <p className="text-xs text-muted-foreground">Entregas concluídas</p>
          </CardContent>
        </Card>
      </div>

      {/* Tabela de Envios */}
      <DataTable
        data={shipments}
        config={shipmentsTableConfig}
        loading={loading}
        error={error}
      />
    </div>
  );
}
