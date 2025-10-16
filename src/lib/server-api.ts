// src/lib/server-api.ts
import type { ApiResponse } from "@/types/api";

const API_URL =
  process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost:3000/api/v1";

async function getHeaders(overrideClientId?: string): Promise<HeadersInit> {
  const headers: HeadersInit = {
    "Content-Type": "application/json",
  };

  let clientId: string | undefined = overrideClientId; // Priorizar clientId dos parâmetros
  let token: string | undefined;

  if (clientId) {
    headers["x-client-id"] = clientId;
    console.log(`✅ [server-api] x-client-id header adicionado: ${clientId}`);
  } else {
    console.log(
      "⚠️ [server-api] Nenhum client_id disponível - header x-client0id não será enviado"
    );
  }
  // Se não veio clientId nos parâmetros, buscar dos cookies
  if (!clientId) {
    try {
      if (typeof window === "undefined") {
        const { cookies } = await import("next/headers");
        const cookieStore = await cookies();

        // Listar todos os cookies disponíveis para debug
        const clientCookie = cookieStore.get("client_id");
        const authCookie = cookieStore.get("auth_token");
        const refreshCookie = cookieStore.get("refresh_token");

        clientId = clientCookie?.value;
        token = authCookie?.value;
      } else {
        console.log(
          "❌ [server-api] Executando no cliente - tentando acessar cookies via document.cookie"
        );

        clientId = document.cookie
          .split("; ")
          .find((row) => row.startsWith("client_id="))
          ?.split("=")[1];
        token = document.cookie
          .split("; ")
          .find((row) => row.startsWith("auth_token="))
          ?.split("=")[1];
      }
    } catch (error) {
      console.error("❌ [server-api] Erro geral ao acessar cookies:", error);
      console.error(
        "❌ [server-api] Stack trace:",
        error instanceof Error ? error.stack : "N/A"
      );
    }
  } else {
    console.log("✅ [server-api] Usando clientId dos parâmetros:", clientId);

    // Ainda precisamos buscar o token dos cookies
    try {
      if (typeof window === "undefined") {
        const { cookies } = await import("next/headers");
        const cookieStore = await cookies();
        const authCookie = cookieStore.get("auth_token");
        token = authCookie?.value;
      } else {
        token = document.cookie
          .split("; ")
          .find((row) => row.startsWith("auth_token="))
          ?.split("=")[1];
      }
    } catch (error) {
      console.error("❌ [server-api] Erro ao buscar token:", error);
    }
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`;
    console.log("✅ [server-api] Authorization header adicionado");
  } else {
    console.log(
      "❌ [server-api] Nenhum token disponível - requisição sem autenticação"
    );
  }

  return headers;
}

// Funções para Server Actions
export async function serverFetch<T>(
  url: string,
  options: RequestInit & { clientId?: string } = {}
): Promise<ApiResponse<T>> {
  console.log("🚀 [server-api] === serverFetch() iniciado ===");

  const { clientId, ...fetchOptions } = options;
  const headers = await getHeaders(clientId);

  try {
    // console.log("🔍 [server-api] === headers ===>", headers);
    console.log(
      "🔍 [server-api] === FAZENDO REQUISIÇÃO PARA ===>",
      `${API_URL}${url}`
    );
    // Se a url começar com /metrics/, não adicione o /api/v1 (ou seja, use API_URL "puro")
    const isMetricsEndpoint = url.startsWith("/metrics/");
    const finalUrl = isMetricsEndpoint
      ? `${API_URL.replace(/\/api\/v1$/, "")}${url}`
      : `${API_URL}${url}`;
    const response = await fetch(finalUrl, {
      ...fetchOptions,
      headers: {
        ...headers,
        ...fetchOptions.headers,
      },
    });

    // Verificar se a resposta tem conteúdo antes de tentar fazer parse do JSON
    const contentType = response.headers.get("content-type");
    const contentLength = response.headers.get("content-length");

    let data: any;

    // Se não há conteúdo ou content-length é 0, retornar objeto vazio
    if (
      contentLength === "0" ||
      response.status === 204 ||
      !contentType?.includes("application/json")
    ) {
      console.log(
        "🔍 [server-api] Resposta sem corpo JSON (204 No Content ou Content-Length: 0)"
      );
      const text = await response.text();
      if (!text || text.trim() === "") {
        data = { success: true, data: null, message: "Success" };
      } else {
        try {
          data = JSON.parse(text);
        } catch {
          data = { success: true, data: text, message: "Success" };
        }
      }
    } else {
      data = await response.json();
    }

    console.log("🔍 [server-api] === RESPOSTA DA REQUISIÇÃO ===>", data);

    if (!response.ok) {
      console.error("❌ [server-api] Requisição falhou:", {
        status: response.status,
        statusText: response.statusText,
        error: data.message || `HTTP ${response.status}`,
      });
      return {
        success: false,
        error: data.message || `HTTP ${response.status}`,
        data: null,
      };
    }

    console.log("✅ [server-api] Requisição bem-sucedida!");
    return data;
  } catch (error) {
    console.error("❌ [server-api] Erro na requisição:", error);
    console.error(
      "❌ [server-api] Stack trace:",
      error instanceof Error ? error.stack : "N/A"
    );
    console.error("❌ [server-api] Tipo do erro:", typeof error);
    console.error("❌ [server-api] URL que falhou:", `${API_URL}${url}`);

    return {
      success: false,
      error: error instanceof Error ? error.message : "Erro desconhecido",
      data: null,
    };
  }
}

// Funções para Server Actions com suporte a clientId opcional
export async function serverGet<T>(
  url: string,
  clientId?: string
): Promise<ApiResponse<T>> {
  return await serverFetch<T>(url, { clientId });
}

export async function serverPost<T>(
  url: string,
  data?: unknown,
  clientId?: string
): Promise<ApiResponse<T>> {
  return await serverFetch<T>(url, {
    method: "POST",
    body: data ? JSON.stringify(data) : undefined,
    clientId,
  });
}

export async function serverPut<T>(
  url: string,
  data?: unknown,
  clientId?: string
): Promise<ApiResponse<T>> {
  return await serverFetch<T>(url, {
    method: "PUT",
    body: data ? JSON.stringify(data) : undefined,
    clientId,
  });
}

export async function serverPatch<T>(
  url: string,
  data?: unknown,
  clientId?: string
): Promise<ApiResponse<T>> {
  return await serverFetch<T>(url, {
    method: "PATCH",
    body: data ? JSON.stringify(data) : undefined,
    clientId,
  });
}

export async function serverDelete<T>(
  url: string,
  clientId?: string
): Promise<ApiResponse<T>> {
  return await serverFetch<T>(url, { method: "DELETE", clientId });
}
