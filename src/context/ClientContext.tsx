"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
  ReactNode,
} from "react";

interface ClientInfo {
  id: string;
  name: string;
  email: string;
  phone?: string;
  website?: string;
  status: string;
  plan: string;
  services?: string[];
  createdAt: string;
  updatedAt: string;
}

interface ClientContextType {
  selectedClient: ClientInfo | null;
  setSelectedClient: (client: ClientInfo | null) => void;
  clearSelectedClient: () => void;
  isLoading: boolean;
  error: string | null;
}

const ClientContext = createContext<ClientContextType | undefined>(undefined);

export function ClientProvider({ children }: { children: ReactNode }) {
  const [selectedClient, setSelectedClientState] = useState<ClientInfo | null>(
    null
  );
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const setSelectedClient = (client: ClientInfo | null) => {
    setSelectedClientState(client);
    setError(null);
  };

  const clearSelectedClient = () => {
    setSelectedClientState(null);
    setError(null);
  };

  return (
    <ClientContext.Provider
      value={{
        selectedClient,
        setSelectedClient,
        clearSelectedClient,
        isLoading,
        error,
      }}
    >
      {children}
    </ClientContext.Provider>
  );
}

export function useClient() {
  const context = useContext(ClientContext);
  if (context === undefined) {
    throw new Error("useClient deve ser usado dentro de um ClientProvider");
  }
  return context;
}
