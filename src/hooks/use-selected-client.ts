"use client";

import { useClient } from "@/context/ClientContext";
import { useAuth } from "@/context/AuthContext";

interface UseSelectedClientReturn {
  selectedClient: any;
  setSelectedClient: (client: any) => void;
  clearSelectedClient: () => void;
  isLoading: boolean;
  error: string | null;
  canManageClient: boolean;
  hasPermission: (action: string) => boolean;
}

export function useSelectedClient(): UseSelectedClientReturn {
  const clientContext = useClient();
  const { user } = useAuth();

  const canManageClient = (): boolean => {
    if (!user || !clientContext.selectedClient) {
      return false;
    }

    // Verificar se o usuário tem permissão para gerenciar este cliente
    // Por enquanto, vamos permitir para todos os usuários autenticados
    // Futuramente, implementar lógica de permissão mais específica
    return true;
  };

  const hasPermission = (action: string): boolean => {
    if (!canManageClient()) {
      return false;
    }

    // Lógica específica para cada ação
    switch (action) {
      case "view":
        return true;
      case "edit":
        return user?.role === "SUPER_ADMIN" || user?.role === "ADMIN";
      case "delete":
        return user?.role === "SUPER_ADMIN";
      case "manage_users":
        return user?.role === "SUPER_ADMIN" || user?.role === "ADMIN";
      case "view_analytics":
        return true;
      case "manage_settings":
        return user?.role === "SUPER_ADMIN" || user?.role === "ADMIN";
      default:
        return false;
    }
  };

  return {
    ...clientContext,
    canManageClient: canManageClient(),
    hasPermission,
  };
}
