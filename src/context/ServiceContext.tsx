"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
  useCallback,
} from "react";
import { Client } from "@/types/clients";
import { getClientForDashboard } from "@/actions/clients";
import { useServiceNavigation } from "@/hooks/useServiceNavigation";

export interface ServiceContextType {
  // Dados do cliente
  client: Client | null;

  // Serviços
  services: string[];
  isServiceActive: (serviceName: string) => boolean;

  // Navegação
  activeService: string | null;
  setActiveService: (service: string) => void;
  clearActiveService: () => void;
  isServiceSelected: (service: string) => boolean;

  // Ações
  refreshServices: () => Promise<void>;

  // Estados
  isLoading: boolean;
  error: string | null;
}

const ServiceContext = createContext<ServiceContextType | undefined>(undefined);

interface ServiceProviderProps {
  children: ReactNode;
  clientId: string;
  initialClient?: Client | null; // Dados iniciais vindos do servidor
}

export function ServiceProvider({
  children,
  clientId,
  initialClient = null,
}: ServiceProviderProps) {
  const [client, setClient] = useState<Client | null>(initialClient);
  const [services, setServices] = useState<string[]>(
    initialClient?.activeServices || []
  );
  const [isLoading, setIsLoading] = useState(!initialClient);
  const [error, setError] = useState<string | null>(null);

  // Hook de navegação
  const navigation = useServiceNavigation();

  // Função para buscar os dados completos do cliente usando Server Action
  const fetchClientServices = useCallback(async () => {
    if (!clientId) {
      console.log("⚠️ Nenhum clientId fornecido");
      setClient(null);
      setServices([]);
      setIsLoading(false);
      return;
    }

    try {
      console.log(
        "🔍 [CLIENT] Buscando dados do cliente via Server Action:",
        clientId
      );
      setIsLoading(true);
      setError(null);

      // Usar Server Action que roda no servidor e tem acesso aos cookies
      const response = await getClientForDashboard(clientId);

      console.log("🔍 [CLIENT] Resposta completa do cliente:", response);

      if (response.success && response.data) {
        setClient(response.data);
        setServices(response.data.activeServices || []);
        console.log("✅ [CLIENT] Cliente carregado:", response.data.name);
        console.log(
          "✅ [CLIENT] Serviços carregados:",
          response.data.activeServices
        );
      } else {
        console.log("⚠️ [CLIENT] Nenhum dado retornado");
        setClient(null);
        setServices([]);
        setError("Cliente não encontrado");
      }
    } catch (err) {
      console.error("❌ [CLIENT] Erro ao buscar dados do cliente:", err);
      setClient(null);
      setServices([]);
      setError("Erro ao carregar dados do cliente");
    } finally {
      setIsLoading(false);
    }
  }, [clientId]);

  // Carregar dados iniciais apenas se não foram fornecidos
  useEffect(() => {
    if (!initialClient) {
      fetchClientServices();
    }
  }, [initialClient, fetchClientServices]);

  // Verificar se um serviço está ativo
  const isServiceActive = useCallback(
    (serviceName: string): boolean => {
      return services.includes(serviceName);
    },
    [services]
  );

  // Função para refresh manual
  const refreshServices = useCallback(async () => {
    await fetchClientServices();
  }, [fetchClientServices]);

  return (
    <ServiceContext.Provider
      value={{
        client,
        services,
        isServiceActive,
        activeService: navigation.activeService,
        setActiveService: navigation.setActiveService,
        clearActiveService: navigation.clearActiveService,
        isServiceSelected: navigation.isServiceActive,
        refreshServices,
        isLoading,
        error,
      }}
    >
      {children}
    </ServiceContext.Provider>
  );
}

export function useService() {
  const context = useContext(ServiceContext);
  if (!context) {
    throw new Error("useService deve ser usado dentro de um ServiceProvider");
  }
  return context;
}
