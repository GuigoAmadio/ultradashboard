// Tipos para Appointments (baseados no expatriamente)

export interface Appointment {
  id: string;
  clientId: string;
  userId: string;
  employeeId?: string;
  serviceId: string;
  startTime: string;
  endTime: string;
  status: AppointmentStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
  user: {
    id: string;
    name: string;
    email: string;
    phone?: string;
  };
  employee?: {
    id: string;
    name: string;
    email: string;
    phone?: string;
    position?: string;
  };
  service: {
    id: string;
    name: string;
    description?: string;
    duration: number;
    price: number;
  };
}

export enum AppointmentStatus {
  SCHEDULED = "SCHEDULED",
  CONFIRMED = "CONFIRMED",
  IN_PROGRESS = "IN_PROGRESS",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
  NO_SHOW = "NO_SHOW",
}

export interface CreateAppointmentInput {
  userId: string;
  employeeId?: string;
  serviceId: string;
  startTime: string;
  endTime: string;
  notes?: string;
}

export interface UpdateAppointmentInput {
  userId?: string;
  employeeId?: string;
  serviceId?: string;
  startTime?: string;
  endTime?: string;
  status?: AppointmentStatus;
  notes?: string;
}

export interface AppointmentFilters {
  startDate?: string;
  endDate?: string;
  status?: AppointmentStatus;
  userId?: string;
  employeeId?: string;
  serviceId?: string;
  search?: string;
  page?: number;
  limit?: number;
}

export interface AppointmentStats {
  total: number;
  scheduled: number;
  confirmed: number;
  completed: number;
  cancelled: number;
  noShow: number;
  today: number;
  week: number;
  month: number;
}

// Funções auxiliares
export function getAppointmentStatusLabel(status: AppointmentStatus): string {
  const labels = {
    [AppointmentStatus.SCHEDULED]: "Agendado",
    [AppointmentStatus.CONFIRMED]: "Confirmado",
    [AppointmentStatus.IN_PROGRESS]: "Em Andamento",
    [AppointmentStatus.COMPLETED]: "Concluído",
    [AppointmentStatus.CANCELLED]: "Cancelado",
    [AppointmentStatus.NO_SHOW]: "Não Compareceu",
  };
  return labels[status] || status;
}

export function getAppointmentStatusColor(status: AppointmentStatus): string {
  const colors = {
    [AppointmentStatus.SCHEDULED]: "bg-blue-100 text-blue-800",
    [AppointmentStatus.CONFIRMED]: "bg-green-100 text-green-800",
    [AppointmentStatus.IN_PROGRESS]: "bg-yellow-100 text-yellow-800",
    [AppointmentStatus.COMPLETED]: "bg-gray-100 text-gray-800",
    [AppointmentStatus.CANCELLED]: "bg-red-100 text-red-800",
    [AppointmentStatus.NO_SHOW]: "bg-orange-100 text-orange-800",
  };
  return colors[status] || "bg-gray-100 text-gray-800";
}
