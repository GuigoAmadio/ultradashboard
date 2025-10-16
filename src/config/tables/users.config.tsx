import { DataTableConfig } from "@/components/core/DataTable";
import { User, deleteUser, toggleUserStatus } from "@/actions/users";
import {
  User as UserIcon,
  Mail,
  Shield,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
} from "lucide-react";

export const usersTableConfig: DataTableConfig<User> = {
  entity: "users",

  excludeFields: ["createdAt", "updatedAt", "clientId"],

  columns: [
    {
      key: "name",
      label: "Nome",
      type: "text",
      sortable: true,
    },
    {
      key: "email",
      label: "E-mail",
      type: "custom",
      sortable: true,
      format: (value: string) => (
        <div className="flex items-center gap-2">
          <Mail className="w-4 h-4 text-gray-400" />
          <span>{value}</span>
        </div>
      ),
    },
    {
      key: "role",
      label: "Função",
      type: "badge",
      sortable: true,
      align: "center",
      badgeConfig: {
        colorMap: {
          SUPER_ADMIN: "bg-purple-100 text-purple-800",
          ADMIN: "bg-blue-100 text-blue-800",
          EMPLOYEE: "bg-green-100 text-green-800",
          CLIENT: "bg-gray-100 text-gray-800",
        },
        textMap: {
          SUPER_ADMIN: "Super Admin",
          ADMIN: "Administrador",
          EMPLOYEE: "Funcionário",
          CLIENT: "Cliente",
        },
        iconMap: {
          SUPER_ADMIN: <Shield className="w-3 h-3" />,
          ADMIN: <Shield className="w-3 h-3" />,
          EMPLOYEE: <UserIcon className="w-3 h-3" />,
          CLIENT: <UserIcon className="w-3 h-3" />,
        },
      },
    },
    {
      key: "isActive",
      label: "Status",
      type: "badge",
      sortable: true,
      align: "center",
      badgeConfig: {
        colorMap: {
          true: "bg-green-100 text-green-800",
          false: "bg-red-100 text-red-800",
        },
        textMap: {
          true: "Ativo",
          false: "Inativo",
        },
        iconMap: {
          true: <CheckCircle className="w-3 h-3" />,
          false: <XCircle className="w-3 h-3" />,
        },
      },
    },
    {
      key: "lastLogin",
      label: "Último Acesso",
      type: "datetime",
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
          label: "Ver",
          onClick: (row) => {
            console.log("Ver usuário:", row);
          },
          variant: "ghost",
        },
        {
          icon: <Edit className="w-4 h-4" />,
          label: "Editar",
          onClick: (row) => {
            console.log("Editar usuário:", row);
          },
          variant: "ghost",
          color: "text-blue-600",
        },
        {
          icon: <XCircle className="w-4 h-4" />,
          label: "Desativar",
          onClick: async (row) => {
            await toggleUserStatus(row.id, false, row.clientId);
          },
          variant: "ghost",
          color: "text-yellow-600",
          condition: (row) => row.isActive === true,
        },
        {
          icon: <CheckCircle className="w-4 h-4" />,
          label: "Ativar",
          onClick: async (row) => {
            await toggleUserStatus(row.id, true, row.clientId);
          },
          variant: "ghost",
          color: "text-green-600",
          condition: (row) => row.isActive === false,
        },
        {
          icon: <Trash2 className="w-4 h-4" />,
          label: "Excluir",
          onClick: async (row) => {
            await deleteUser(row.id, row.clientId);
          },
          variant: "ghost",
          color: "text-red-600",
          confirmMessage: "Tem certeza que deseja excluir este usuário?",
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
      label: "Total de Usuários",
      value: (data) => data.length,
      icon: <UserIcon className="w-6 h-6" />,
      color: "text-blue-600",
    },
    {
      label: "Usuários Ativos",
      value: (data) => data.filter((u) => u.isActive).length,
      color: "text-green-600",
      icon: <CheckCircle className="w-6 h-6" />,
    },
    {
      label: "Administradores",
      value: (data) =>
        data.filter((u) => u.role === "ADMIN" || u.role === "SUPER_ADMIN")
          .length,
      color: "text-purple-600",
      icon: <Shield className="w-6 h-6" />,
    },
    {
      label: "Funcionários",
      value: (data) => data.filter((u) => u.role === "EMPLOYEE").length,
      color: "text-green-600",
    },
  ],

  filters: [
    {
      key: "role",
      label: "Função",
      type: "select",
      options: [
        { value: "all", label: "Todas as Funções" },
        { value: "SUPER_ADMIN", label: "Super Admin" },
        { value: "ADMIN", label: "Administrador" },
        { value: "EMPLOYEE", label: "Funcionário" },
        { value: "CLIENT", label: "Cliente" },
      ],
    },
    {
      key: "isActive",
      label: "Status",
      type: "select",
      options: [
        { value: "all", label: "Todos" },
        { value: "true", label: "Ativos" },
        { value: "false", label: "Inativos" },
      ],
    },
  ],

  defaultSort: {
    key: "name",
    direction: "asc",
  },

  searchable: true,
  searchFields: ["name", "email"],

  selectable: true,
  selectMultiple: true,

  bulkActions: [
    {
      label: "Ativar selecionados",
      icon: <CheckCircle className="w-4 h-4" />,
      onClick: async (rows) => {
        console.log("Ativar usuários:", rows);
      },
      variant: "outline",
    },
    {
      label: "Desativar selecionados",
      icon: <XCircle className="w-4 h-4" />,
      onClick: async (rows) => {
        console.log("Desativar usuários:", rows);
      },
      variant: "outline",
    },
    {
      label: "Excluir selecionados",
      icon: <Trash2 className="w-4 h-4" />,
      onClick: async (rows) => {
        console.log("Excluir usuários:", rows);
      },
      variant: "destructive",
      confirmMessage:
        "Tem certeza que deseja excluir os usuários selecionados?",
    },
  ],

  pagination: {
    enabled: true,
    pageSize: 15,
    pageSizeOptions: [10, 15, 25, 50],
    showTotal: true,
  },

  refreshable: true,

  emptyState: {
    icon: <UserIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />,
    title: "Nenhum usuário encontrado",
    description: "Adicione usuários para gerenciar sua equipe",
  },
};
