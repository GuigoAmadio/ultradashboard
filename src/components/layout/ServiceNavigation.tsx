"use client";

import { useService } from "@/context/ServiceContext";
import {
  ShoppingCart,
  Calendar,
  Clock,
  DollarSign,
  List,
  BarChart3,
  FileText,
  Users,
  Settings,
  Home,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface ServiceIconProps {
  service: string;
  className?: string;
}

function ServiceIcon({ service, className }: ServiceIconProps) {
  const iconProps = { className: cn("w-5 h-5", className) };

  switch (service.toLowerCase()) {
    case "ecommerce":
      return <ShoppingCart {...iconProps} />;
    case "appointments":
      return <Calendar {...iconProps} />;
    case "calendar":
    case "schedule":
      return <Clock {...iconProps} />;
    case "finance":
      return <DollarSign {...iconProps} />;
    case "lists":
      return <List {...iconProps} />;
    case "analytics":
      return <BarChart3 {...iconProps} />;
    case "reports":
      return <FileText {...iconProps} />;
    case "users":
      return <Users {...iconProps} />;
    case "settings":
      return <Settings {...iconProps} />;
    default:
      return <BarChart3 {...iconProps} />;
  }
}

function getServiceLabel(service: string): string {
  const labels: Record<string, string> = {
    ecommerce: "E-commerce",
    appointments: "Agendamentos",
    calendar: "Calendário",
    schedule: "Agenda",
    finance: "Financeiro",
    lists: "Listas",
    analytics: "Analytics",
    reports: "Relatórios",
    users: "Usuários",
    settings: "Configurações",
  };

  return labels[service.toLowerCase()] || service;
}

export function ServiceNavigation() {
  const {
    services,
    activeService,
    setActiveService,
    clearActiveService,
    isServiceSelected,
  } = useService();

  if (services.length === 0) {
    return (
      <div className="p-4 text-center text-gray-500">
        <p className="text-sm">Nenhum serviço disponível</p>
      </div>
    );
  }

  return (
    <nav className="space-y-2">
      {/* Botão Home/Dashboard */}
      <Button
        variant={!activeService ? "default" : "ghost"}
        className={cn(
          "w-full justify-start",
          !activeService && "bg-blue-50 text-blue-700 border-blue-200"
        )}
        onClick={clearActiveService}
      >
        <Home className="w-5 h-5 mr-3" />
        Dashboard
      </Button>

      {/* Divisor */}
      <div className="border-t border-gray-200 my-4" />

      {/* Serviços */}
      {services.map((service) => (
        <Button
          key={service}
          variant={isServiceSelected(service) ? "default" : "ghost"}
          className={cn(
            "w-full justify-start",
            isServiceSelected(service) &&
              "bg-blue-50 text-blue-700 border-blue-200"
          )}
          onClick={() => setActiveService(service)}
        >
          <ServiceIcon
            service={service}
            className={cn(
              "mr-3",
              isServiceSelected(service) ? "text-blue-600" : "text-gray-500"
            )}
          />
          {getServiceLabel(service)}
        </Button>
      ))}
    </nav>
  );
}
