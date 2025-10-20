"use client";

import { usePathname } from "next/navigation";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useService } from "@/context/ServiceContext";

interface ClientDashboardHeaderProps {
  clientId: string;
}

// Mapeamento de serviços para labels e ícones (case-insensitive)
const serviceConfig: Record<
  string,
  { label: string; path: string; icon: string }
> = {
  // Lowercase (padrão)
  ecommerce: { label: "E-commerce", path: "ecommerce", icon: "🛒" },
  appointments: { label: "Agendamentos", path: "appointments", icon: "📅" },
  calendar: { label: "Calendário", path: "calendar", icon: "📅" },
  schedule: { label: "Calendário", path: "calendar", icon: "📅" },
  analytics: { label: "Analytics", path: "analytics", icon: "📊" },
  users: { label: "Usuários", path: "users", icon: "👥" },
  settings: { label: "Configurações", path: "settings", icon: "⚙️" },
  reports: { label: "Relatórios", path: "reports", icon: "📈" },
  finance: { label: "Financeiro", path: "finance", icon: "💰" },
  lists: { label: "Listas", path: "lists", icon: "📋" },
  products: { label: "Produtos", path: "products", icon: "📦" },
  orders: { label: "Pedidos", path: "orders", icon: "🛍️" },
  workspace: { label: "Workspace", path: "workspace", icon: "🏢" },
  tasks: { label: "Tarefas", path: "tasks", icon: "✅" },

  // Capitalized (compatibilidade com backend)
  Ecommerce: { label: "E-commerce", path: "ecommerce", icon: "🛒" },
  Appointments: { label: "Agendamentos", path: "appointments", icon: "📅" },
  Calendar: { label: "Calendário", path: "calendar", icon: "📅" },
  Schedule: { label: "Calendário", path: "calendar", icon: "📅" },
  Analytics: { label: "Analytics", path: "analytics", icon: "📊" },
  Users: { label: "Usuários", path: "users", icon: "👥" },
  Settings: { label: "Configurações", path: "settings", icon: "⚙️" },
  Reports: { label: "Relatórios", path: "reports", icon: "📈" },
  Finance: { label: "Financeiro", path: "finance", icon: "💰" },
  Lists: { label: "Listas", path: "lists", icon: "📋" },
  Products: { label: "Produtos", path: "products", icon: "📦" },
  Orders: { label: "Pedidos", path: "orders", icon: "🛍️" },
  Workspace: { label: "Workspace", path: "workspace", icon: "🏢" },
  Tasks: { label: "Tarefas", path: "tasks", icon: "✅" },
};

export function ClientDashboardHeader({
  clientId,
}: ClientDashboardHeaderProps) {
  const pathname = usePathname();
  const { client, services, isLoading } = useService();

  if (isLoading) {
    return (
      <div className="bg-white border-b border-gray-200 px-8 py-4">
        <div className="flex items-center space-x-4">
          <div className="h-8 w-32 bg-gray-200 animate-pulse rounded"></div>
          <div className="h-6 w-48 bg-gray-200 animate-pulse rounded"></div>
        </div>
      </div>
    );
  }

  if (!client) {
    return null;
  }

  const basePath = `/creator/clients/${clientId}/dashboard`;

  return (
    <div className="bg-white border-b border-gray-200 shadow-sm">
      {/* Header principal */}
      <div className="px-8 py-4 border-b border-gray-100">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">
              {client.name}
            </h2>
            <p className="text-sm text-gray-500">Dashboard do cliente</p>
          </div>
          <div className="flex items-center space-x-2">
            <span
              className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                client.status === "ACTIVE"
                  ? "bg-green-100 text-green-800"
                  : "bg-gray-100 text-gray-800"
              }`}
            >
              {client.status === "ACTIVE" ? "Ativo" : "Inativo"}
            </span>
          </div>
        </div>
      </div>

      {/* Navegação de serviços */}
      {services.length > 0 && (
        <div className="px-8 py-3">
          <nav className="flex space-x-8">
            {services.map((serviceKey) => {
              const service = serviceConfig[serviceKey];
              if (!service) {
                console.warn(`Serviço não configurado: ${serviceKey}`);
                return null;
              }

              const servicePath = `${basePath}/${service.path}`;
              const isActive = pathname.startsWith(servicePath);

              return (
                <Link
                  key={serviceKey}
                  href={servicePath}
                  className={cn(
                    "flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors",
                    isActive
                      ? "bg-blue-100 text-blue-700"
                      : "text-gray-600 hover:text-gray-900 hover:bg-gray-100"
                  )}
                >
                  <span className="text-base">{service.icon}</span>
                  <span>{service.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </div>
  );
}
