// src/hooks/use-clients.ts
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import {
  getClientsForDashboard,
  getClientForDashboard,
  createClientFromDashboard,
  updateClientFromDashboard,
  deleteClientFromDashboard,
} from "@/actions/clients";
import { Client, CreateClientDto, UpdateClientDto } from "@/types/clients";

export function useClients(clientId: string) {
  return useQuery({
    queryKey: ["clients"],
    queryFn: async () => {
      const response = await getClientsForDashboard(clientId);
      if (!response.success) {
        throw new Error(response.error || "Erro desconhecido");
      }
      console.log("Dados do response de getClientsForDashboard:", response);
      // Garantir que os dados sejam sempre um array
      const data = response.data;
      if (!data) {
        return [];
      }

      // Se data não for um array, tentar extrair o array de dentro
      if (Array.isArray(data)) {
        return data as Client[];
      }

      // Se data for um objeto com propriedade clients ou data
      if (typeof data === "object" && data !== null) {
        if ("clients" in data && Array.isArray((data as any).clients)) {
          return (data as any).clients as Client[];
        }
        if ("data" in data && Array.isArray((data as any).data)) {
          return (data as any).data as Client[];
        }
      }

      // Se nada funcionar, retornar array vazio
      console.warn("Formato de dados inesperado da API:", data);
      return [];
    },
    refetchInterval: 30000,
    staleTime: 10000,
  });
}

export function useClient(clientId: string) {
  return useQuery({
    queryKey: ["client", clientId],
    queryFn: async () => {
      const response = await getClientForDashboard(clientId);
      if (!response.success) {
        throw new Error(response.error || "Erro desconhecido");
      }
      return response.data as Client;
    },
    enabled: !!clientId,
    refetchInterval: 30000,
  });
}

export function useCreateClient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (clientData: CreateClientDto) => {
      const response = await createClientFromDashboard(clientData);
      if (!response.success) {
        throw new Error(response.error || "Erro desconhecido");
      }
      return response.data as Client;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["clients"] });
    },
  });
}

export function useUpdateClient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      clientId,
      clientData,
    }: {
      clientId: string;
      clientData: UpdateClientDto;
    }) => {
      const response = await updateClientFromDashboard(clientId, clientData);
      if (!response.success) {
        throw new Error(response.error || "Erro desconhecido");
      }
      return response.data as Client;
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["clients"] });
      queryClient.invalidateQueries({ queryKey: ["client", data.id] });
    },
  });
}

export function useDeleteClient() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (clientId: string) => {
      const response = await deleteClientFromDashboard(clientId);
      if (!response.success) {
        throw new Error(response.error || "Erro desconhecido");
      }
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["clients"] });
    },
  });
}
