import { DataTableConfig } from "@/components/core/DataTable";
import { Product } from "@/actions/products";
import {
  Package,
  Eye,
  Edit,
  Trash2,
  AlertCircle,
  CheckCircle,
} from "lucide-react";

// Função factory que recebe os handlers do modal
export const createProductsTableConfig = (handlers?: {
  onEdit?: (product: Product) => void;
  onDelete?: (product: Product) => void;
  onView?: (product: Product) => void;
}): DataTableConfig<Product> => ({
  entity: "products",

  excludeFields: ["createdAt", "updatedAt", "clientId", "categoryId"],

  columns: [
    {
      key: "images",
      label: "Imagem",
      type: "image",
      imageConfig: {
        fallbackIcon: <Package className="w-8 h-8 text-gray-400" />,
        className: "w-20 h-20",
        rounded: true,
        multiple: true,
      },
      width: "100px",
    },
    {
      key: "name",
      label: "Produto",
      type: "text",
      sortable: true,
    },
    {
      key: "sku",
      label: "SKU",
      type: "text",
      align: "center",
    },
    {
      key: "price",
      label: "Preço",
      type: "currency",
      sortable: true,
      align: "right",
    },
    {
      key: "stock",
      label: "Estoque",
      type: "custom",
      sortable: true,
      align: "center",
      format: (value: number) => {
        let color = "bg-green-100 text-green-800";
        let text = "Em estoque";
        let icon = <CheckCircle className="w-3 h-3" />;

        if (value === 0) {
          color = "bg-red-100 text-red-800";
          text = "Sem estoque";
          icon = <AlertCircle className="w-3 h-3" />;
        } else if (value < 10) {
          color = "bg-yellow-100 text-yellow-800";
          text = "Estoque baixo";
          icon = <AlertCircle className="w-3 h-3" />;
        }

        return (
          <div className="flex flex-col items-center gap-1">
            <span className="font-semibold">{value} un.</span>
            <span
              className={`inline-flex items-center gap-1 text-xs px-2 py-0.5 rounded-full ${color}`}
            >
              {icon}
              {text}
            </span>
          </div>
        );
      },
    },
    {
      key: "isActive",
      label: "Status",
      type: "badge",
      align: "center",
      badgeConfig: {
        colorMap: {
          true: "bg-green-100 text-green-800",
          false: "bg-gray-100 text-gray-800",
        },
        textMap: {
          true: "Ativo",
          false: "Inativo",
        },
      },
    },
    {
      key: "category",
      label: "Categoria",
      type: "text",
      format: (value: any) => value?.name || "-",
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
            if (handlers?.onView) {
              handlers.onView(row);
            } else {
              console.log("Ver produto:", row);
            }
          },
          variant: "ghost",
        },
        {
          icon: <Edit className="w-4 h-4" />,
          label: "Editar",
          onClick: (row) => {
            if (handlers?.onEdit) {
              handlers.onEdit(row);
            } else {
              console.log("Editar produto:", row);
            }
          },
          variant: "ghost",
          color: "text-blue-600",
        },
        {
          icon: <Trash2 className="w-4 h-4" />,
          label: "Excluir",
          onClick: (row) => {
            if (handlers?.onDelete) {
              handlers.onDelete(row);
            } else {
              console.log("Excluir produto:", row);
            }
          },
          variant: "ghost",
          color: "text-red-600",
          confirmMessage: "Tem certeza que deseja excluir este produto?",
        },
      ],
    },
  ],

  views: [
    { type: "grid", default: true, label: "Grade" },
    { type: "table", default: false, label: "Tabela" },
  ],

  gridViewConfig: {
    columns: 3,
    imageField: "images",
    titleField: "name",
    subtitleField: "sku",
    badgeField: "isActive",
    badgeConfig: {
      colorMap: {
        true: "bg-green-100 text-green-800",
        false: "bg-gray-100 text-gray-800",
      },
      textMap: {
        true: "Ativo",
        false: "Inativo",
      },
    },
  },

  stats: [
    {
      label: "Total de Produtos",
      value: (data) => data.length,
      icon: <Package className="w-6 h-6" />,
      color: "text-blue-600",
    },
    {
      label: "Produtos Ativos",
      value: (data) => data.filter((p) => p.isActive).length,
      color: "text-green-600",
      icon: <CheckCircle className="w-6 h-6" />,
    },
    {
      label: "Sem Estoque",
      value: (data) => data.filter((p) => p.stock === 0).length,
      color: "text-red-600",
      icon: <AlertCircle className="w-6 h-6" />,
    },
    {
      label: "Estoque Baixo",
      value: (data) => data.filter((p) => p.stock > 0 && p.stock < 10).length,
      color: "text-yellow-600",
      icon: <AlertCircle className="w-6 h-6" />,
    },
  ],

  filters: [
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
    key: "createdAt",
    direction: "desc",
  },

  searchable: true,
  searchFields: ["name", "sku", "description"],

  selectable: true,
  selectMultiple: true,

  bulkActions: [
    {
      label: "Ativar selecionados",
      icon: <CheckCircle className="w-4 h-4" />,
      onClick: async (rows) => {
        console.log("Ativar produtos:", rows);
        // TODO: Implementar ativação em massa
      },
      variant: "outline",
    },
    {
      label: "Excluir selecionados",
      icon: <Trash2 className="w-4 h-4" />,
      onClick: async (rows) => {
        console.log("Excluir produtos:", rows);
        // TODO: Implementar exclusão em massa
      },
      variant: "destructive",
      confirmMessage:
        "Tem certeza que deseja excluir os produtos selecionados?",
    },
  ],

  pagination: {
    enabled: true,
    pageSize: 12,
    pageSizeOptions: [6, 12, 24, 48],
    showTotal: true,
  },

  refreshable: true,

  emptyState: {
    icon: <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />,
    title: "Nenhum produto cadastrado",
    description: "Comece adicionando seu primeiro produto ao catálogo",
  },

  loadingState: {
    rows: 6,
    message: "Carregando produtos...",
  },
});

// Config padrão (para compatibilidade)
export const productsTableConfig = createProductsTableConfig();
