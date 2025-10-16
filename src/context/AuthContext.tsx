// src/context/AuthContext.tsx
"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { AuthUser, LoginInput, RegisterInput } from "@/types/auth";
import {
  loginAction,
  getAuthUser,
  logoutAction,
  registerAction,
  refreshTokenAction,
} from "@/actions/auth";

interface AuthContextType {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginInput) => Promise<void>;
  register: (data: RegisterInput) => Promise<void>;
  logout: () => Promise<void>;
  checkAuth: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth deve ser usado dentro de um AuthProvider");
  }
  return context;
}

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Função para renovar o token
  const refreshToken = async () => {
    try {
      const response = await refreshTokenAction();
      if (response.success && response.user) {
        setUser(response.user);
        return true;
      }
      return false;
    } catch (error) {
      console.error("Erro ao renovar token:", error);
      return false;
    }
  };

  // Função para verificar autenticação atual
  const checkAuth = async () => {
    try {
      setIsLoading(true);
      const authUser = await getAuthUser();
      if (authUser) {
        setUser(authUser);
      } else {
        // Tentar renovar token antes de deslogar
        const refreshed = await refreshToken();
        if (!refreshed) {
          setUser(null);
        }
      }
    } catch (error) {
      console.error("Erro ao verificar autenticação:", error);
      setUser(null);
    } finally {
      setIsLoading(false);
    }
  };

  // Verificar autenticação inicial
  useEffect(() => {
    checkAuth();
  }, []);

  // Auto-refresh do token a cada 50 minutos (tokens expiram em 1 hora)
  useEffect(() => {
    if (!user) return;

    const interval = setInterval(
      async () => {
        console.log("🔄 Auto-refresh de token iniciado...");
        const refreshed = await refreshToken();
        if (!refreshed) {
          console.error(
            "❌ Falha no auto-refresh. Redirecionando para login..."
          );
          await logout();
        } else {
          console.log("✅ Token renovado com sucesso");
        }
      },
      50 * 60 * 1000
    ); // 50 minutos

    return () => clearInterval(interval);
  }, [user]);

  const login = async (credentials: LoginInput) => {
    setIsLoading(true);
    try {
      const response = await loginAction(credentials);

      if (response.success && response.user) {
        setUser(response.user);

        // Redirecionar baseado na role
        if (response.user.role === "SUPER_ADMIN") {
          router.push("/creator");
        } else {
          router.push("/client");
        }
      } else {
        throw new Error(response.message || "Erro ao fazer login");
      }
    } catch (error: unknown) {
      const errorMessage = (error as Error)?.message || "Credenciais inválidas";
      console.error("Erro no login:", errorMessage);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const register = async (data: RegisterInput) => {
    setIsLoading(true);
    try {
      const response = await registerAction(data);

      if (response.success && response.user) {
        setUser(response.user);
        // Redirecionar para dashboard do cliente
        router.push("/client");
      } else {
        throw new Error(response.message || "Erro ao criar conta");
      }
    } catch (error: unknown) {
      const errorMessage = (error as Error)?.message || "Erro ao criar conta";
      console.error("Erro no registro:", errorMessage);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await logoutAction();
      setUser(null);
      // Redirecionar para login
      router.push("/login");
    } catch (error: unknown) {
      console.error("Erro ao fazer logout:", error);
      // Mesmo com erro, limpa os dados locais
      setUser(null);
      router.push("/login");
    } finally {
      setIsLoading(false);
    }
  };

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout,
    checkAuth,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
