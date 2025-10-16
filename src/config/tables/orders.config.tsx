import { DataTableConfig } from "@/components/core/DataTable";
import { Order, updateOrderStatus, deleteOrder } from "@/actions/orders";
import {
  ShoppingCart,
  Eye,
  Trash2,
  Package,
  Truck,
  CheckCircle,
  XCircle,
} from "lucide-react";

export const ordersTableConfig: DataTableConfig<Order> = {
  entity: "orders",

  excludeFields: ["createdAt", "updatedAt", "clientId", "userId", "items"],

  columns: [
    {
      key: "orderNumber",
      label: "Número do Pedido",
      type: "text",
      sortable: true,
    },
    {
      key: "user",
      label: "Cliente",
      type: "text",
      format: (value: any) => value?.name || "Cliente não identificado",
    },
    {
      key: "total",
      label: "Total",
      type: "currency",
      sortable: true,
      align: "right",
    },
    {
      key: "status",
      label: "Status",
      type: "badge",
      sortable: true,
      align: "center",
      badgeConfig: {
        colorMap: {
          PENDING: "bg-yellow-100 text-yellow-800",
          PROCESSING: "bg-blue-100 text-blue-800",
          SHIPPED: "bg-purple-100 text-purple-800",
          DELIVERED: "bg-green-100 text-green-800",
          CANCELLED: "bg-red-100 text-red-800",
        },
        textMap: {
          PENDING: "Pendente",
          PROCESSING: "Processando",
          SHIPPED: "Enviado",
          DELIVERED: "Entregue",
          CANCELLED: "Cancelado",
        },
        iconMap: {
          PENDING: <ShoppingCart className="w-3 h-3" />,
          PROCESSING: <Package className="w-3 h-3" />,
          SHIPPED: <Truck className="w-3 h-3" />,
          DELIVERED: <CheckCircle className="w-3 h-3" />,
          CANCELLED: <XCircle className="w-3 h-3" />,
        },
      },
    },
    {
      key: "paymentMethod",
      label: "Pagamento",
      type: "text",
      format: (value) => value || "-",
    },
    {
      key: "createdAt",
      label: "Data",
      type: "date",
      sortable: true,
    },
    {
      key: "actions",
      label: "Ações",
      type: "actions",
      align: "right",
      actions: [
        {
          icon: <Eye className="w-4 h-4" />,
          label: "Ver Detalhes",
          onClick: (row) => {
            console.log("Ver pedido:", row);
            // TODO: Abrir modal de visualização
          },
          variant: "ghost",
        },
        {
          icon: <Package className="w-4 h-4" />,
          label: "Processar",
          onClick: async (row) => {
            await updateOrderStatus(row.id, "PROCESSING", row.clientId);
            // TODO: Recarregar dados
          },
          variant: "ghost",
          color: "text-blue-600",
          condition: (row) => row.status === "PENDING",
        },
        {
          icon: <Truck className="w-4 h-4" />,
          label: "Marcar como Enviado",
          onClick: async (row) => {
            await updateOrderStatus(row.id, "SHIPPED", row.clientId);
          },
          variant: "ghost",
          color: "text-purple-600",
          condition: (row) => row.status === "PROCESSING",
        },
        {
          icon: <CheckCircle className="w-4 h-4" />,
          label: "Marcar como Entregue",
          onClick: async (row) => {
            await updateOrderStatus(row.id, "DELIVERED", row.clientId);
          },
          variant: "ghost",
          color: "text-green-600",
          condition: (row) => row.status === "SHIPPED",
        },
        {
          icon: <Trash2 className="w-4 h-4" />,
          label: "Cancelar",
          onClick: async (row) => {
            await updateOrderStatus(row.id, "CANCELLED", row.clientId);
          },
          variant: "ghost",
          color: "text-red-600",
          condition: (row) =>
            row.status !== "DELIVERED" && row.status !== "CANCELLED",
          confirmMessage: "Tem certeza que deseja cancelar este pedido?",
        },
      ],
    },
  ],

  views: [
    { type: "table", default: true, label: "Tabela" },
    { type: "list", default: false, label: "Lista" },
  ],

  stats: [
    {
      label: "Total de Pedidos",
      value: (data) => data.length,
      icon: <ShoppingCart className="w-6 h-6" />,
      color: "text-blue-600",
    },
    {
      label: "Pendentes",
      value: (data) => data.filter((o) => o.status === "PENDING").length,
      color: "text-yellow-600",
    },
    {
      label: "Em Processamento",
      value: (data) => data.filter((o) => o.status === "PROCESSING").length,
      color: "text-blue-600",
    },
    {
      label: "Entregues",
      value: (data) => data.filter((o) => o.status === "DELIVERED").length,
      color: "text-green-600",
      icon: <CheckCircle className="w-6 h-6" />,
    },
  ],

  filters: [
    {
      key: "status",
      label: "Status",
      type: "select",
      options: [
        { value: "all", label: "Todos os Status" },
        { value: "PENDING", label: "Pendentes" },
        { value: "PROCESSING", label: "Processando" },
        { value: "SHIPPED", label: "Enviados" },
        { value: "DELIVERED", label: "Entregues" },
        { value: "CANCELLED", label: "Cancelados" },
      ],
    },
  ],

  defaultSort: {
    key: "createdAt",
    direction: "desc",
  },

  searchable: true,
  searchFields: ["orderNumber"],

  selectable: true,
  selectMultiple: true,

  bulkActions: [
    {
      label: "Processar selecionados",
      icon: <Package className="w-4 h-4" />,
      onClick: async (rows) => {
        console.log("Processar pedidos:", rows);
        // TODO: Implementar processamento em massa
      },
      variant: "outline",
      condition: (rows) => rows.every((r) => r.status === "PENDING"),
    },
  ],

  pagination: {
    enabled: true,
    pageSize: 10,
    pageSizeOptions: [10, 25, 50],
    showTotal: true,
  },

  refreshable: true,

  emptyState: {
    icon: <ShoppingCart className="w-16 h-16 text-gray-300 mx-auto mb-4" />,
    title: "Nenhum pedido encontrado",
    description: "Os pedidos aparecerão aqui quando forem realizados",
  },
};
