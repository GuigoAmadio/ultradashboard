// src/actions/auth.ts
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import type {
  LoginInput,
  RegisterInput,
  AuthResponse,
  AuthActionsResponse,
  AuthUser,
} from "@/types/auth";
import { serverGet, serverPost } from "@/lib/server-api";

export async function loginAction(
  data: LoginInput
): Promise<AuthActionsResponse> {
  try {
    const response = await serverPost<AuthResponse>("/auth/login", data);

    console.log("📋 Resposta vinda do server-api:", response);

    if (
      !response.data?.token ||
      !response.data?.user ||
      !response.data?.client_id
    ) {
      console.error(
        "❌ Token ou usuário ou client_id não encontrado na resposta!"
      );
      console.error("📋 Dados encontrados:", Object.keys(response || {}));
      return {
        success: false,
        message: "Dados de autenticação não recebidos do servidor",
      };
    }

    const cookieStore = await cookies();

    // Salvar token de autenticação
    cookieStore.set("auth_token", response.data.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 dias
    });

    // Salvar client_id do usuário autenticado
    cookieStore.set("client_id", response.data.client_id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 30, // 30 dias
    });

    // Salvar refresh token se fornecido
    if (response.data.refresh_token) {
      cookieStore.set("refresh_token", response.data.refresh_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 30, // 30 dias
      });
    }

    return {
      success: true,
      message: "Login realizado com sucesso",
      user: response.data.user,
      clientId: response.data.client_id,
      token: response.data.token,
    };
  } catch (error: unknown) {
    console.error("❌ UltraDashboard - Erro no login:", error);
    console.error("❌ Erro completo:", JSON.stringify(error, null, 2));

    return {
      success: false,
      message: error instanceof Error ? error.message : "Erro desconhecido",
    };
  }
}

export async function registerAction(
  data: RegisterInput
): Promise<AuthActionsResponse> {
  try {
    const response = await serverPost<AuthResponse>("/auth/register", data);

    console.log("📋 Resposta vinda do server-api:", response);

    if (
      !response.data?.token ||
      !response.data?.user ||
      !response.data?.client_id
    ) {
      console.error(
        "❌ Token ou usuário ou client_id não encontrado na resposta!"
      );
      console.error("📋 Dados encontrados:", Object.keys(response || {}));
      return {
        success: false,
        message: "Dados de autenticação não recebidos do servidor",
      };
    }

    const cookieStore = await cookies();

    // Salvar token de autenticação
    cookieStore.set("auth_token", response.data.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 dias
    });

    // Salvar client_id do usuário autenticado
    cookieStore.set("client_id", response.data.client_id, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 30, // 30 dias
    });

    // Salvar refresh token se fornecido
    if (response.data.refresh_token) {
      cookieStore.set("refresh_token", response.data.refresh_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 30, // 30 dias
      });
    }

    return {
      success: true,
      message: "Conta criada com sucesso",
      user: response.data.user,
      clientId: response.data.client_id,
      token: response.data.token,
    };
  } catch (error: unknown) {
    console.error("❌ UltraDashboard - Erro no registro:", error);
    console.error("❌ Erro completo:", JSON.stringify(error, null, 2));

    return {
      success: false,
      message: error instanceof Error ? error.message : "Erro desconhecido",
    };
  }
}

export async function logoutAction() {
  try {
    // Buscar o refreshToken dos cookies para enviar no logout
    const cookieStore = await cookies();
    const refreshToken = cookieStore.get("refresh_token")?.value;

    if (refreshToken) {
      await serverPost<void>("/auth/logout", { refreshToken });
      console.log("📋 Logout realizado no backend");
    } else {
      console.log("⚠️ Nenhum refreshToken encontrado - logout local apenas");
    }
  } catch (error: unknown) {
    console.error("❌ UltraDashboard - Erro no logout no backend:", error);
    console.error("❌ Erro completo:", JSON.stringify(error, null, 2));
  }

  // Sempre limpar os cookies localmente, mesmo se o logout no backend falhar
  const cookieStore = await cookies();
  cookieStore.delete("auth_token");
  cookieStore.delete("refresh_token");
  cookieStore.delete("client_id");
}

export async function getAuthUser(): Promise<AuthUser | null> {
  try {
    console.log("🔍 [Auth] Buscando dados do usuário no backend...");
    const result = await serverGet<AuthUser>("/auth/me");

    if (!result.success || !result.data) {
      console.log("❌ [Auth] Usuário não autenticado");
      return null;
    }

    return result.data;
  } catch (error: unknown) {
    console.error("❌ UltraDashboard - Erro no getAuthUser no backend:", error);
    console.error("❌ Erro completo:", JSON.stringify(error, null, 2));
    return null;
  }
}

export async function requireAuth() {
  const user = await getAuthUser();

  if (!user) {
    redirect("/login");
  }

  return user;
}

export async function forgotPasswordAction(
  email: string
): Promise<{ success: boolean; message: string }> {
  try {
    const response = await serverPost<{ success: boolean; message: string }>(
      "/auth/forgot-password",
      { email }
    );

    return {
      success: response.success,
      message: response.data?.message || "Email enviado",
    };
  } catch (error: unknown) {
    console.error("❌ Erro ao solicitar recuperação de senha:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Erro ao enviar email",
    };
  }
}

export async function resetPasswordAction(
  token: string,
  password: string
): Promise<{ success: boolean; message: string }> {
  try {
    const response = await serverPost<{ success: boolean; message: string }>(
      "/auth/reset-password",
      { token, password }
    );

    return {
      success: response.success,
      message: response.data?.message || "Senha redefinida",
    };
  } catch (error: unknown) {
    console.error("❌ Erro ao redefinir senha:", error);
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Erro ao redefinir senha",
    };
  }
}

export async function verifyEmailAction(
  token: string
): Promise<{ success: boolean; message: string }> {
  try {
    const response = await serverPost<{ success: boolean; message: string }>(
      "/auth/verify-email",
      { token }
    );

    return {
      success: response.success,
      message: response.data?.message || "Email verificado",
    };
  } catch (error: unknown) {
    console.error("❌ Erro ao verificar email:", error);
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Erro ao verificar email",
    };
  }
}

export async function resendVerificationEmailAction(
  email: string
): Promise<{ success: boolean; message: string }> {
  try {
    const response = await serverPost<{ success: boolean; message: string }>(
      "/auth/resend-verification",
      { email }
    );

    return {
      success: response.success,
      message: response.data?.message || "Email de verificação reenviado",
    };
  } catch (error: unknown) {
    console.error("❌ Erro ao reenviar email de verificação:", error);
    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Erro ao reenviar email de verificação",
    };
  }
}

export async function refreshTokenAction(): Promise<AuthActionsResponse> {
  try {
    const cookieStore = await cookies();
    const refreshToken = cookieStore.get("refresh_token")?.value;

    if (!refreshToken) {
      return {
        success: false,
        message: "Refresh token não encontrado",
      };
    }

    const response = await serverPost<AuthResponse>("/auth/refresh", {
      refreshToken,
    });

    if (!response.data?.token || !response.data?.user) {
      return {
        success: false,
        message: "Falha ao renovar token",
      };
    }

    // Atualizar tokens nos cookies
    cookieStore.set("auth_token", response.data.token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 7, // 7 dias
    });

    if (response.data.refresh_token) {
      cookieStore.set("refresh_token", response.data.refresh_token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        maxAge: 60 * 60 * 24 * 30, // 30 dias
      });
    }

    return {
      success: true,
      message: "Token renovado com sucesso",
      user: response.data.user,
      clientId: response.data.client_id,
      token: response.data.token,
    };
  } catch (error: unknown) {
    console.error("❌ Erro ao renovar token:", error);
    return {
      success: false,
      message: error instanceof Error ? error.message : "Erro ao renovar token",
    };
  }
}
