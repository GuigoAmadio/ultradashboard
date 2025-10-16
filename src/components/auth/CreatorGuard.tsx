// src/components/auth/CreatorGuard.tsx
"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";
import { Loader2 } from "lucide-react";

interface CreatorGuardProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function CreatorGuard({ children, fallback }: CreatorGuardProps) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!isLoading && user) {
      // Apenas SUPER_ADMIN tem acesso ao creator
      if (user.role !== "SUPER_ADMIN") {
        console.log("🚫 Acesso negado ao creator. Role:", user.role);
        router.push("/client");
      }
    } else if (!isLoading && !user) {
      router.push("/login");
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return (
      fallback || (
        <div className="flex items-center justify-center min-h-screen">
          <div className="flex items-center space-x-2">
            <Loader2 className="w-8 h-8 animate-spin" />
            <span>Verificando permissões...</span>
          </div>
        </div>
      )
    );
  }

  if (!user) {
    return null; // Será redirecionado pelo useEffect
  }

  // Se não for SUPER_ADMIN, não renderiza nada (já foi redirecionado)
  if (user.role !== "SUPER_ADMIN") {
    return null;
  }

  return <>{children}</>;
}

