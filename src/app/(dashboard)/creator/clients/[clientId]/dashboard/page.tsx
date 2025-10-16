"use client";

import { useService } from "@/context/ServiceContext";
import {
  Loader2,
  ArrowRight,
  Package,
  Calendar,
  DollarSign,
  Users,
  Building2,
  ShoppingCart,
} from "lucide-react";
import Link from "next/link";

const serviceIcons: Record<string, any> = {
  users: Users,
  Users: Users,
  ecommerce: Package,
  Ecommerce: Package,
  products: Package,
  Products: Package,
  orders: ShoppingCart,
  Orders: ShoppingCart,
  appointments: Calendar,
  Appointments: Calendar,
  calendar: Calendar,
  Calendar: Calendar,
  schedule: Calendar,
  Schedule: Calendar,
  finance: DollarSign,
  Finance: DollarSign,
  workspace: Building2,
  Workspace: Building2,
};

const servicePaths: Record<string, string> = {
  Users: "users",
  Ecommerce: "ecommerce",
  Products: "products",
  Orders: "orders",
  Finance: "finance",
  Schedule: "calendar",
  Appointments: "appointments",
  Workspace: "workspace",
  // Lowercase fallback
  users: "users",
  ecommerce: "ecommerce",
  products: "products",
  orders: "orders",
  finance: "finance",
  schedule: "calendar",
  appointments: "appointments",
  workspace: "workspace",
};

export default function ClientDashboardPage() {
  const { client, services, isLoading, error } = useService();

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <Loader2 className="w-12 h-12 animate-spin mx-auto mb-4 text-blue-600" />
          <p className="text-gray-600">Carregando dashboard...</p>
        </div>
      </div>
    );
  }

  if (error || !client) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <div className="text-center">
          <h2 className="text-xl font-semibold text-gray-700 mb-2">
            {error || "Cliente não encontrado"}
          </h2>
          <p className="text-gray-500">
            {error
              ? "Ocorreu um erro ao carregar o dashboard do cliente."
              : "O cliente solicitado não foi encontrado ou você não tem permissão para acessá-lo."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header do Cliente */}
      <div className="bg-white rounded-lg shadow-sm border p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900">{client.name}</h1>
            <p className="text-gray-600 mt-1">{client.email}</p>
            <div className="flex items-center gap-4 mt-3">
              <span
                className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${
                  client.status === "ACTIVE"
                    ? "bg-green-100 text-green-800"
                    : "bg-gray-100 text-gray-800"
                }`}
              >
                {client.status === "ACTIVE" ? "Ativo" : "Inativo"}
              </span>
              <span className="text-sm text-gray-600">
                Plano:{" "}
                <span className="font-semibold capitalize">{client.plan}</span>
              </span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-sm text-gray-500">Membro desde</p>
            <p className="text-lg font-semibold text-gray-900">
              {new Date(client.createdAt).toLocaleDateString("pt-BR")}
            </p>
          </div>
        </div>
      </div>

      {/* Serviços Disponíveis */}
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-4">
          Serviços Disponíveis
        </h2>

        {services.length === 0 ? (
          <div className="bg-white rounded-lg shadow-sm border p-12 text-center">
            <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">
              Nenhum serviço configurado para este cliente
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service) => {
              const Icon = serviceIcons[service] || Package;
              const path = servicePaths[service] || service.toLowerCase();

              return (
                <Link
                  key={service}
                  href={`/creator/clients/${client.id}/dashboard/${path}`}
                  className="bg-white rounded-lg shadow-sm border p-6 hover:shadow-md hover:border-blue-300 transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center group-hover:bg-blue-200 transition-colors">
                        <Icon className="w-6 h-6 text-blue-600" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                          {service}
                        </h3>
                        <p className="text-sm text-gray-500">
                          Gerenciar {service.toLowerCase()}
                        </p>
                      </div>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all" />
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </div>

      {/* Stats Rápidas */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg shadow-lg p-6 text-white">
          <p className="text-blue-100 text-sm mb-1">Serviços Ativos</p>
          <p className="text-4xl font-bold">{services.length}</p>
        </div>

        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg shadow-lg p-6 text-white">
          <p className="text-green-100 text-sm mb-1">Status da Conta</p>
          <p className="text-2xl font-bold">
            {client.status === "ACTIVE" ? "Ativa" : "Inativa"}
          </p>
        </div>

        <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg shadow-lg p-6 text-white">
          <p className="text-purple-100 text-sm mb-1">Plano</p>
          <p className="text-2xl font-bold capitalize">{client.plan}</p>
        </div>
      </div>
    </div>
  );
}
