import { DataTableConfig } from "@/components/core/DataTable";
import {
  Appointment,
  updateAppointmentStatus,
  deleteAppointment,
} from "@/actions/appointments";
import {
  Calendar,
  User,
  Clock,
  CheckCircle,
  XCircle,
  Trash2,
  AlertCircle,
} from "lucide-react";

export const appointmentsTableConfig: DataTableConfig<Appointment> = {
  entity: "appointments",

  excludeFields: [
    "createdAt",
    "updatedAt",
    "clientId",
    "userId",
    "employeeId",
    "serviceId",
  ],

  columns: [
    {
      key: "date",
      label: "Data",
      type: "date",
      sortable: true,
    },
    {
      key: "startTime",
      label: "Horário",
      type: "custom",
      format: (value, row) => (
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-gray-400" />
          <span>
            {value} - {row.endTime}
          </span>
        </div>
      ),
    },
    {
      key: "user",
      label: "Cliente",
      type: "text",
      format: (value: any) => value?.name || "N/A",
    },
    {
      key: "employee",
      label: "Profissional",
      type: "text",
      format: (value: any) => value?.name || "N/A",
    },
    {
      key: "status",
      label: "Status",
      type: "badge",
      sortable: true,
      align: "center",
      badgeConfig: {
        colorMap: {
          PENDING: "bg-gray-100 text-gray-800",
          CONFIRMED: "bg-green-100 text-green-800",
          IN_PROGRESS: "bg-yellow-100 text-yellow-800",
          COMPLETED: "bg-blue-100 text-blue-800",
          CANCELLED: "bg-red-100 text-red-800",
        },
        textMap: {
          PENDING: "Pendente",
          CONFIRMED: "Confirmado",
          IN_PROGRESS: "Em Andamento",
          COMPLETED: "Concluído",
          CANCELLED: "Cancelado",
        },
        iconMap: {
          PENDING: <Clock className="w-3 h-3" />,
          CONFIRMED: <CheckCircle className="w-3 h-3" />,
          IN_PROGRESS: <AlertCircle className="w-3 h-3" />,
          COMPLETED: <CheckCircle className="w-3 h-3" />,
          CANCELLED: <XCircle className="w-3 h-3" />,
        },
      },
    },
    {
      key: "notes",
      label: "Observações",
      type: "text",
      format: (value) =>
        value ? (
          <span className="line-clamp-2 text-sm text-gray-600">{value}</span>
        ) : (
          "-"
        ),
    },
    {
      key: "actions",
      label: "Ações",
      type: "actions",
      align: "right",
      actions: [
        {
          icon: <CheckCircle className="w-4 h-4" />,
          label: "Confirmar",
          onClick: async (row) => {
            await updateAppointmentStatus(row.id, "CONFIRMED", row.clientId);
          },
          variant: "ghost",
          color: "text-green-600",
          condition: (row) => row.status === "PENDING",
        },
        {
          icon: <AlertCircle className="w-4 h-4" />,
          label: "Iniciar",
          onClick: async (row) => {
            await updateAppointmentStatus(row.id, "IN_PROGRESS", row.clientId);
          },
          variant: "ghost",
          color: "text-yellow-600",
          condition: (row) => row.status === "CONFIRMED",
        },
        {
          icon: <CheckCircle className="w-4 h-4" />,
          label: "Concluir",
          onClick: async (row) => {
            await updateAppointmentStatus(row.id, "COMPLETED", row.clientId);
          },
          variant: "ghost",
          color: "text-blue-600",
          condition: (row) =>
            row.status === "IN_PROGRESS" || row.status === "CONFIRMED",
        },
        {
          icon: <Trash2 className="w-4 h-4" />,
          label: "Cancelar",
          onClick: async (row) => {
            await deleteAppointment(row.id, row.clientId);
          },
          variant: "ghost",
          color: "text-red-600",
          confirmMessage: "Tem certeza que deseja cancelar este agendamento?",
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
      label: "Total",
      value: (data) => data.length,
      icon: <Calendar className="w-6 h-6" />,
    },
    {
      label: "Pendentes",
      value: (data) => data.filter((a) => a.status === "PENDING").length,
      color: "text-gray-600",
    },
    {
      label: "Confirmados",
      value: (data) => data.filter((a) => a.status === "CONFIRMED").length,
      color: "text-green-600",
    },
    {
      label: "Concluídos",
      value: (data) => data.filter((a) => a.status === "COMPLETED").length,
      color: "text-blue-600",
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
        { value: "CONFIRMED", label: "Confirmados" },
        { value: "IN_PROGRESS", label: "Em Andamento" },
        { value: "COMPLETED", label: "Concluídos" },
        { value: "CANCELLED", label: "Cancelados" },
      ],
    },
  ],

  defaultSort: {
    key: "date",
    direction: "asc",
  },

  searchable: true,
  searchFields: ["notes"],

  selectable: true,
  selectMultiple: true,

  bulkActions: [
    {
      label: "Confirmar selecionados",
      icon: <CheckCircle className="w-4 h-4" />,
      onClick: async (rows) => {
        console.log("Confirmar agendamentos:", rows);
        // TODO: Implementar confirmação em massa
      },
      variant: "outline",
      condition: (rows) => rows.every((r) => r.status === "PENDING"),
    },
    {
      label: "Cancelar selecionados",
      icon: <Trash2 className="w-4 h-4" />,
      onClick: async (rows) => {
        console.log("Cancelar agendamentos:", rows);
      },
      variant: "destructive",
      confirmMessage:
        "Tem certeza que deseja cancelar os agendamentos selecionados?",
    },
  ],

  pagination: {
    enabled: true,
    pageSize: 10,
    pageSizeOptions: [10, 25, 50],
    showTotal: true,
  },

  refreshable: true,
  autoRefresh: 60, // Atualizar a cada 60 segundos

  emptyState: {
    icon: <Calendar className="w-16 h-16 text-gray-300 mx-auto mb-4" />,
    title: "Nenhum agendamento encontrado",
    description: "Crie um novo agendamento para começar",
  },
};
