"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState, useMemo } from "react";
import { MoneyMakerSDK } from "moneymaker-sdk";
import { SDKProvider } from "moneymaker-ui";
import { AuthProvider } from "@/context/AuthContext";
import { ClientProvider } from "@/context/ClientContext";
import { Toaster } from "@/components/ui/toaster";

export function Providers({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(
    () =>
      new QueryClient({
        defaultOptions: {
          queries: {
            staleTime: 5 * 60 * 1000, // 5 minutos - dados permanecem frescos
            gcTime: 10 * 60 * 1000, // 10 minutos - manter em cache
            refetchOnWindowFocus: true, // Atualizar ao focar janela
            refetchOnReconnect: true, // Atualizar ao reconectar
            refetchInterval: false, // Não auto-refetch (usa manual quando necessário)
            retry: 3,
            retryDelay: (attemptIndex) =>
              Math.min(1000 * 2 ** attemptIndex, 30000),
          },
          mutations: {
            retry: 1,
            retryDelay: 1000,
          },
        },
      })
  );

  // Inicializar SDK
  const sdk = useMemo(
    () =>
      new MoneyMakerSDK({
        baseURL: process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000",
        tokenStorage: "cookie", // ⚠️ IMPORTANTE: Usar cookies para armazenar tokens
        clientId:
          typeof window !== "undefined"
            ? localStorage.getItem("clientId") || undefined
            : undefined,
      }),
    []
  );

  return (
    <QueryClientProvider client={queryClient}>
      <SDKProvider sdk={sdk} queryClient={queryClient}>
        <AuthProvider>
          <ClientProvider>
            {children}
            <Toaster />
          </ClientProvider>
        </AuthProvider>
      </SDKProvider>
    </QueryClientProvider>
  );
}
