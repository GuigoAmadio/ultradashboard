// Tipos para Calendário (baseados no bemmecare e expatriamente)

export interface CalendarEvent {
  id: string;
  title: string;
  description?: string;
  start: string;
  end: string;
  clientId: string;
  userId?: string;
  employeeId?: string;
  serviceId?: string;
  status: CalendarEventStatus;
  type: CalendarEventType;
  category?: string;
  color?: string;
  isRecurring: boolean;
  recurringPattern?: RecurringPattern;
  reminders?: Reminder[];
  attachments?: string[];
  isAllDay: boolean;
  createdAt: string;
  updatedAt: string;
  user?: {
    id: string;
    name: string;
    email: string;
  };
  employee?: {
    id: string;
    name: string;
    email: string;
  };
  service?: {
    id: string;
    name: string;
    duration: number;
  };
}

export enum CalendarEventStatus {
  SCHEDULED = "SCHEDULED",
  CONFIRMED = "CONFIRMED",
  IN_PROGRESS = "IN_PROGRESS",
  COMPLETED = "COMPLETED",
  CANCELLED = "CANCELLED",
  NO_SHOW = "NO_SHOW",
}

export enum CalendarEventType {
  APPOINTMENT = "APPOINTMENT",
  TASK = "TASK",
  MEETING = "MEETING",
  REMINDER = "REMINDER",
  EVENT = "EVENT",
  DEADLINE = "DEADLINE",
}

export interface RecurringPattern {
  frequency: "daily" | "weekly" | "monthly" | "yearly";
  interval: number;
  daysOfWeek?: number[];
  dayOfMonth?: number;
  endDate?: string;
  occurrences?: number;
}

export interface Reminder {
  id: string;
  type: "email" | "push" | "sms";
  minutesBefore: number;
  isActive: boolean;
}

export interface CreateCalendarEventInput {
  title: string;
  description?: string;
  start: string;
  end: string;
  type: CalendarEventType;
  category?: string;
  color?: string;
  isRecurring?: boolean;
  recurringPattern?: RecurringPattern;
  reminders?: Reminder[];
  attachments?: string[];
  isAllDay?: boolean;
  userId?: string;
  employeeId?: string;
  serviceId?: string;
}

export interface UpdateCalendarEventInput {
  title?: string;
  description?: string;
  start?: string;
  end?: string;
  status?: CalendarEventStatus;
  type?: CalendarEventType;
  category?: string;
  color?: string;
  isRecurring?: boolean;
  recurringPattern?: RecurringPattern;
  reminders?: Reminder[];
  attachments?: string[];
  isAllDay?: boolean;
  userId?: string;
  employeeId?: string;
  serviceId?: string;
}

export interface CalendarData {
  events: CalendarEvent[];
  totalEvents: number;
  upcomingEvents: number;
  completedEvents: number;
  cancelledEvents: number;
  todayEvents: number;
  weekEvents: number;
  monthEvents: number;
}

export interface CalendarFilters {
  startDate?: string;
  endDate?: string;
  status?: CalendarEventStatus;
  type?: CalendarEventType;
  category?: string;
  userId?: string;
  employeeId?: string;
  search?: string;
}

// Funções auxiliares
export function getCalendarEventStatusLabel(
  status: CalendarEventStatus
): string {
  const labels = {
    [CalendarEventStatus.SCHEDULED]: "Agendado",
    [CalendarEventStatus.CONFIRMED]: "Confirmado",
    [CalendarEventStatus.IN_PROGRESS]: "Em Andamento",
    [CalendarEventStatus.COMPLETED]: "Concluído",
    [CalendarEventStatus.CANCELLED]: "Cancelado",
    [CalendarEventStatus.NO_SHOW]: "Não Compareceu",
  };
  return labels[status] || status;
}

export function getCalendarEventTypeLabel(type: CalendarEventType): string {
  const labels = {
    [CalendarEventType.APPOINTMENT]: "Agendamento",
    [CalendarEventType.TASK]: "Tarefa",
    [CalendarEventType.MEETING]: "Reunião",
    [CalendarEventType.REMINDER]: "Lembrete",
    [CalendarEventType.EVENT]: "Evento",
    [CalendarEventType.DEADLINE]: "Prazo",
  };
  return labels[type] || type;
}

export function getCalendarEventStatusColor(
  status: CalendarEventStatus
): string {
  const colors = {
    [CalendarEventStatus.SCHEDULED]: "bg-blue-100 text-blue-800",
    [CalendarEventStatus.CONFIRMED]: "bg-green-100 text-green-800",
    [CalendarEventStatus.IN_PROGRESS]: "bg-yellow-100 text-yellow-800",
    [CalendarEventStatus.COMPLETED]: "bg-gray-100 text-gray-800",
    [CalendarEventStatus.CANCELLED]: "bg-red-100 text-red-800",
    [CalendarEventStatus.NO_SHOW]: "bg-orange-100 text-orange-800",
  };
  return colors[status] || "bg-gray-100 text-gray-800";
}

export function getCalendarEventTypeIcon(type: CalendarEventType): string {
  const icons = {
    [CalendarEventType.APPOINTMENT]: "📅",
    [CalendarEventType.TASK]: "✅",
    [CalendarEventType.MEETING]: "👥",
    [CalendarEventType.REMINDER]: "⏰",
    [CalendarEventType.EVENT]: "🎉",
    [CalendarEventType.DEADLINE]: "⏳",
  };
  return icons[type] || "📅";
}
