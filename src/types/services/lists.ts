// Tipos para Listas (baseados no bemmecare - produtos, pedidos, etc.)

export interface ListItem {
  id: string;
  clientId: string;
  title: string;
  description?: string;
  type: ListItemType;
  category?: string;
  status: ListItemStatus;
  priority: ListItemPriority;
  tags: string[];
  metadata?: Record<string, unknown>;
  assignedTo?: string;
  dueDate?: string;
  completedAt?: string;
  createdAt: string;
  updatedAt: string;
  createdBy: string;
  assignedUser?: {
    id: string;
    name: string;
    email: string;
  };
  createdByUser?: {
    id: string;
    name: string;
    email: string;
  };
}

export enum ListItemType {
  PRODUCT = "PRODUCT",
  ORDER = "ORDER",
  TASK = "TASK",
  NOTE = "NOTE",
  REMINDER = "REMINDER",
  GOAL = "GOAL",
  CUSTOM = "CUSTOM",
}

export enum ListItemStatus {
  PENDING = "PENDING",
  IN_PROGRESS = "IN_PROGRESS",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
  ON_HOLD = "ON_HOLD",
}

export enum ListItemPriority {
  LOW = "LOW",
  MEDIUM = "MEDIUM",
  HIGH = "HIGH",
  URGENT = "URGENT",
}

export interface CreateListItemInput {
  title: string;
  description?: string;
  type: ListItemType;
  category?: string;
  priority?: ListItemPriority;
  tags?: string[];
  metadata?: Record<string, unknown>;
  assignedTo?: string;
  dueDate?: string;
}

export interface UpdateListItemInput {
  title?: string;
  description?: string;
  type?: ListItemType;
  category?: string;
  status?: ListItemStatus;
  priority?: ListItemPriority;
  tags?: string[];
  metadata?: Record<string, unknown>;
  assignedTo?: string;
  dueDate?: string;
}

export interface ListFilters {
  type?: ListItemType;
  status?: ListItemStatus;
  priority?: ListItemPriority;
  category?: string;
  assignedTo?: string;
  createdBy?: string;
  search?: string;
  tags?: string[];
  dueDateFrom?: string;
  dueDateTo?: string;
  page?: number;
  limit?: number;
}

export interface ListStats {
  total: number;
  pending: number;
  inProgress: number;
  completed: number;
  cancelled: number;
  onHold: number;
  overdue: number;
  dueToday: number;
  dueThisWeek: number;
  byType: Record<string, number>;
  byPriority: Record<string, number>;
  byCategory: Record<string, number>;
}

// Funções auxiliares
export function getListItemTypeLabel(type: ListItemType): string {
  const labels = {
    [ListItemType.PRODUCT]: "Produto",
    [ListItemType.ORDER]: "Pedido",
    [ListItemType.TASK]: "Tarefa",
    [ListItemType.NOTE]: "Nota",
    [ListItemType.REMINDER]: "Lembrete",
    [ListItemType.GOAL]: "Meta",
    [ListItemType.CUSTOM]: "Personalizado",
  };
  return labels[type] || type;
}

export function getListItemStatusLabel(status: ListItemStatus): string {
  const labels = {
    [ListItemStatus.PENDING]: "Pendente",
    [ListItemStatus.IN_PROGRESS]: "Em Andamento",
    [ListItemStatus.COMPLETED]: "Concluído",
    [ListItemStatus.CANCELLED]: "Cancelado",
    [ListItemStatus.ON_HOLD]: "Em Espera",
  };
  return labels[status] || status;
}

export function getListItemPriorityLabel(priority: ListItemPriority): string {
  const labels = {
    [ListItemPriority.LOW]: "Baixa",
    [ListItemPriority.MEDIUM]: "Média",
    [ListItemPriority.HIGH]: "Alta",
    [ListItemPriority.URGENT]: "Urgente",
  };
  return labels[priority] || priority;
}

export function getListItemStatusColor(status: ListItemStatus): string {
  const colors = {
    [ListItemStatus.PENDING]: "bg-gray-100 text-gray-800",
    [ListItemStatus.IN_PROGRESS]: "bg-blue-100 text-blue-800",
    [ListItemStatus.COMPLETED]: "bg-green-100 text-green-800",
    [ListItemStatus.CANCELLED]: "bg-red-100 text-red-800",
    [ListItemStatus.ON_HOLD]: "bg-yellow-100 text-yellow-800",
  };
  return colors[status] || "bg-gray-100 text-gray-800";
}

export function getListItemPriorityColor(priority: ListItemPriority): string {
  const colors = {
    [ListItemPriority.LOW]: "bg-gray-100 text-gray-800",
    [ListItemPriority.MEDIUM]: "bg-blue-100 text-blue-800",
    [ListItemPriority.HIGH]: "bg-orange-100 text-orange-800",
    [ListItemPriority.URGENT]: "bg-red-100 text-red-800",
  };
  return colors[priority] || "bg-gray-100 text-gray-800";
}

export function getListItemTypeIcon(type: ListItemType): string {
  const icons = {
    [ListItemType.PRODUCT]: "📦",
    [ListItemType.ORDER]: "🛒",
    [ListItemType.TASK]: "✅",
    [ListItemType.NOTE]: "📝",
    [ListItemType.REMINDER]: "⏰",
    [ListItemType.GOAL]: "🎯",
    [ListItemType.CUSTOM]: "📋",
  };
  return icons[type] || "📋";
}
