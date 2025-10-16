"use client";

import { useState } from "react";
import {
  Calendar,
  ShoppingCart,
  Users,
  Wallet,
  Briefcase,
  Package,
  ClipboardList,
  CheckCircle2,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export interface Service {
  id: string;
  name: string;
  icon: React.ComponentType<{ className?: string }>;
  description: string;
  color: string;
  bgColor: string;
  borderColor: string;
}

const AVAILABLE_SERVICES: Service[] = [
  {
    id: "appointments",
    name: "Agendamentos",
    icon: Calendar,
    description: "Gerencie agendamentos e consultas com clientes",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    borderColor: "border-blue-200",
  },
  {
    id: "ecommerce",
    name: "E-commerce",
    icon: ShoppingCart,
    description: "Venda produtos online e gerencie pedidos",
    color: "text-green-600",
    bgColor: "bg-green-50",
    borderColor: "border-green-200",
  },
  {
    id: "users",
    name: "Usuários",
    icon: Users,
    description: "Gerencie usuários e permissões do sistema",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    borderColor: "border-purple-200",
  },
  {
    id: "finance",
    name: "Finanças",
    icon: Wallet,
    description: "Controle financeiro e fluxo de caixa",
    color: "text-yellow-600",
    bgColor: "bg-yellow-50",
    borderColor: "border-yellow-200",
  },
  {
    id: "workspace",
    name: "Workspace",
    icon: Briefcase,
    description: "Colaboração em equipe e compartilhamento",
    color: "text-indigo-600",
    bgColor: "bg-indigo-50",
    borderColor: "border-indigo-200",
  },
  {
    id: "products",
    name: "Produtos",
    icon: Package,
    description: "Catálogo de produtos e controle de estoque",
    color: "text-orange-600",
    bgColor: "bg-orange-50",
    borderColor: "border-orange-200",
  },
  {
    id: "orders",
    name: "Pedidos",
    icon: ClipboardList,
    description: "Gerenciamento completo de pedidos",
    color: "text-red-600",
    bgColor: "bg-red-50",
    borderColor: "border-red-200",
  },
  {
    id: "calendar",
    name: "Calendário",
    icon: Calendar,
    description: "Agenda pessoal e eventos importantes",
    color: "text-teal-600",
    bgColor: "bg-teal-50",
    borderColor: "border-teal-200",
  },
];

interface ServiceSelectorProps {
  selectedServices: string[];
  onChange: (services: string[]) => void;
  error?: string;
}

export function ServiceSelector({
  selectedServices,
  onChange,
  error,
}: ServiceSelectorProps) {
  const handleServiceToggle = (serviceId: string) => {
    if (selectedServices.includes(serviceId)) {
      onChange(selectedServices.filter((id) => id !== serviceId));
    } else {
      onChange([...selectedServices, serviceId]);
    }
  };

  const handleSelectAll = () => {
    if (selectedServices.length === AVAILABLE_SERVICES.length) {
      onChange([]);
    } else {
      onChange(AVAILABLE_SERVICES.map((s) => s.id));
    }
  };

  return (
    <div className="space-y-4">
      {/* Trial Banner */}
      <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-lg">
        <div className="flex items-center space-x-2">
          <Badge className="bg-green-600 text-white">30 dias grátis</Badge>
          <p className="text-sm text-green-900 font-medium">
            Teste todos os serviços sem compromisso! Cancele a qualquer momento.
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-gray-900">
            Selecione os serviços
          </h3>
          <p className="text-sm text-gray-600">
            Escolha os módulos que você deseja usar
          </p>
        </div>
        <button
          type="button"
          onClick={handleSelectAll}
          className="text-sm text-blue-600 hover:text-blue-700 font-medium transition-colors"
        >
          {selectedServices.length === AVAILABLE_SERVICES.length
            ? "Desmarcar todos"
            : "Selecionar todos"}
        </button>
      </div>

      {error && (
        <div className="p-3 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {AVAILABLE_SERVICES.map((service) => {
          const isSelected = selectedServices.includes(service.id);
          const Icon = service.icon;

          return (
            <Card
              key={service.id}
              className={`cursor-pointer transition-all duration-300 hover:shadow-lg ${
                isSelected
                  ? `${service.borderColor} border-2 shadow-md`
                  : "border-gray-200 hover:border-gray-300"
              }`}
              onClick={() => handleServiceToggle(service.id)}
            >
              <CardContent className="p-4">
                <div className="flex items-start space-x-3">
                  {/* Icon */}
                  <div
                    className={`flex-shrink-0 w-12 h-12 rounded-lg ${
                      isSelected ? service.bgColor : "bg-gray-100"
                    } flex items-center justify-center transition-colors`}
                  >
                    <Icon
                      className={`w-6 h-6 ${
                        isSelected ? service.color : "text-gray-500"
                      } transition-colors`}
                    />
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <h4
                        className={`font-semibold ${
                          isSelected ? service.color : "text-gray-900"
                        } transition-colors`}
                      >
                        {service.name}
                      </h4>
                      {isSelected && (
                        <CheckCircle2
                          className={`w-5 h-5 ${service.color} flex-shrink-0 ml-2`}
                        />
                      )}
                    </div>
                    <p className="text-sm text-gray-600 mt-1">
                      {service.description}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Summary */}
      {selectedServices.length > 0 && (
        <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-blue-900">
                {selectedServices.length} serviço(s) selecionado(s)
              </p>
              <div className="flex flex-wrap gap-2 mt-2">
                {selectedServices.map((serviceId) => {
                  const service = AVAILABLE_SERVICES.find(
                    (s) => s.id === serviceId
                  );
                  return service ? (
                    <Badge
                      key={serviceId}
                      variant="secondary"
                      className="bg-white"
                    >
                      {service.name}
                    </Badge>
                  ) : null;
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
