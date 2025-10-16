"use client";

import { ClientSidebar } from "@/components/layout/ClientSidebar";
import { AuthGuard } from "@/components/auth/AuthGuard";
import { ServiceProvider } from "@/context/ServiceContext";
import { useAuth } from "@/context/AuthContext";

function ClientLayoutContent({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();
  const clientId = user?.client?.id || "";

  return (
    <ServiceProvider clientId={clientId} initialClient={null}>
      <div className="min-h-screen bg-gray-50">
        <ClientSidebar />

        {/* Main content */}
        <div className="pl-64">
          <main className="p-8">{children}</main>
        </div>
      </div>
    </ServiceProvider>
  );
}

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard>
      <ClientLayoutContent>{children}</ClientLayoutContent>
    </AuthGuard>
  );
}
