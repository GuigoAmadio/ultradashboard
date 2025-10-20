"use client";

import { lazy, Suspense } from "react";
import { Loader2 } from "lucide-react";
import { useService } from "@/context/ServiceContext";

// Lazy loading dos componentes de serviço
const EcommerceService = lazy(() =>
  import("./ecommerce/EcommerceService").then((m) => ({
    default: m.default,
  }))
);
const AppointmentsService = lazy(() =>
  import("./appointments/AppointmentsService").then((m) => ({
    default: m.default,
  }))
);
const CalendarService = lazy(() =>
  import("./calendar/CalendarService").then((m) => ({
    default: m.default,
  }))
);
const FinanceService = lazy(() =>
  import("./finance/FinanceService").then((m) => ({
    default: m.default,
  }))
);
const ListsService = lazy(() =>
  import("./lists/ListsService").then((m) => ({ default: m.default }))
);
const AnalyticsService = lazy(() =>
  import("./analytics/AnalyticsService").then((m) => ({
    default: m.default,
  }))
);
const ReportsService = lazy(() =>
  import("./reports/ReportsService").then((m) => ({
    default: m.default,
  }))
);
const UsersService = lazy(() =>
  import("./users/UsersService").then((m) => ({ default: m.default }))
);
const SettingsService = lazy(() =>
  import("./settings/SettingsService").then((m) => ({
    default: m.default,
  }))
);
const TasksService = lazy(() =>
  import("./tasks").then((m) => ({ default: m.TasksServiceMock }))
);
const WorkspaceService = lazy(() =>
  import("./tasks").then((m) => ({ default: m.WorkspaceManagementMock }))
);

// Mapeamento de componentes (case-insensitive)
const serviceComponents: Record<string, any> = {
  // Lowercase (padrão)
  ecommerce: EcommerceService,
  appointments: AppointmentsService,
  calendar: CalendarService,
  schedule: CalendarService, // Schedule usa o mesmo componente que Calendar
  finance: FinanceService,
  lists: ListsService,
  analytics: AnalyticsService,
  reports: ReportsService,
  users: UsersService,
  settings: SettingsService,
  tasks: TasksService,
  workspace: WorkspaceService,

  // Capitalized (compatibilidade com backend)
  Ecommerce: EcommerceService,
  Appointments: AppointmentsService,
  Calendar: CalendarService,
  Schedule: CalendarService,
  Finance: FinanceService,
  Lists: ListsService,
  Analytics: AnalyticsService,
  Reports: ReportsService,
  Users: UsersService,
  Settings: SettingsService,
  Tasks: TasksService,
  Workspace: WorkspaceService,

  ECOMMERCE: EcommerceService,
  APPOINTMENTS: AppointmentsService,
  CALENDAR: CalendarService,
  SCHEDULE: CalendarService,
  FINANCE: FinanceService,
  LISTS: ListsService,
  ANALYTICS: AnalyticsService,
  REPORTS: ReportsService,
  USERS: UsersService,
  SETTINGS: SettingsService,
  TASKS: TasksService,
  WORKSPACE: WorkspaceService,
};

interface ServiceRendererProps {
  clientId: string;
  services?: string[];
  className?: string;
}

export function ServiceRenderer({
  clientId,
  services = [],
  className = "",
}: ServiceRendererProps) {
  const { services: contextServices } = useService();

  // Usar serviços do contexto se não forem passados como prop
  const activeServices = services.length > 0 ? services : contextServices;
  console.log("activeServices", activeServices);
  if (activeServices.length === 0) {
    return (
      <div
        className={`flex items-center justify-center min-h-[400px] ${className}`}
      >
        <div className="text-center">
          <div className="text-gray-500 mb-4">
            <svg
              className="w-16 h-16 mx-auto text-gray-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-700 mb-2">
            Nenhum serviço ativo
          </h3>
          <p className="text-gray-500">
            Não há serviços disponíveis para este cliente.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-8 ${className}`}>
      {activeServices.map((serviceId) => {
        const ServiceComponent =
          serviceComponents[serviceId as keyof typeof serviceComponents];

        if (!ServiceComponent) {
          console.warn(`Componente de serviço não encontrado: ${serviceId}`);
          return null;
        }

        return (
          <div key={serviceId} className="service-container">
            <Suspense
              fallback={
                <div className="flex items-center justify-center min-h-[200px]">
                  <div className="text-center">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
                    <p className="text-gray-600">Carregando serviço...</p>
                  </div>
                </div>
              }
            >
              <ServiceComponent clientId={clientId} />
            </Suspense>
          </div>
        );
      })}
    </div>
  );
}

// Componente para renderizar um serviço específico
interface SingleServiceRendererProps {
  clientId: string;
  serviceId: string;
  className?: string;
}

export function SingleServiceRenderer({
  clientId,
  serviceId,
  className = "",
}: SingleServiceRendererProps) {
  const { services } = useService();

  if (!services.includes(serviceId)) {
    return (
      <div
        className={`flex items-center justify-center min-h-[400px] ${className}`}
      >
        <div className="text-center">
          <div className="text-gray-500 mb-4">
            <svg
              className="w-16 h-16 mx-auto text-gray-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-700 mb-2">
            Serviço não disponível
          </h3>
          <p className="text-gray-500">
            O serviço &quot;{serviceId}&quot; não está ativo para este cliente.
          </p>
        </div>
      </div>
    );
  }

  const ServiceComponent =
    serviceComponents[serviceId as keyof typeof serviceComponents];

  if (!ServiceComponent) {
    return (
      <div
        className={`flex items-center justify-center min-h-[400px] ${className}`}
      >
        <div className="text-center">
          <div className="text-gray-500 mb-4">
            <svg
              className="w-16 h-16 mx-auto text-gray-300"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1}
                d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-700 mb-2">
            Componente não encontrado
          </h3>
          <p className="text-gray-500">
            O componente para o serviço &quot;{serviceId}&quot; não foi
            encontrado.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className={className}>
      <Suspense
        fallback={
          <div className="flex items-center justify-center min-h-[200px]">
            <div className="text-center">
              <Loader2 className="w-8 h-8 animate-spin mx-auto mb-4 text-blue-600" />
              <p className="text-gray-600">Carregando serviço...</p>
            </div>
          </div>
        }
      >
        <ServiceComponent clientId={clientId} />
      </Suspense>
    </div>
  );
}
