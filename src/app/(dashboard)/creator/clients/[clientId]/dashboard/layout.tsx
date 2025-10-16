import { ServiceProvider } from "@/context/ServiceContext";
import { ClientDashboardHeader } from "@/components/layout/ClientDashboardHeader";
import { getClientForDashboard } from "@/actions/clients";

interface ClientDashboardLayoutProps {
  children: React.ReactNode;
  params: Promise<{
    clientId: string;
  }>;
}

export default async function ClientDashboardLayout({
  children,
  params,
}: ClientDashboardLayoutProps) {
  const { clientId } = await params;

  // Buscar dados iniciais no servidor (tem acesso aos cookies)
  console.log("🔍 [LAYOUT SERVER] Buscando cliente inicial:", clientId);
  const clientResponse = await getClientForDashboard(clientId);
  const initialClient = clientResponse.success ? clientResponse.data : null;
  if (initialClient) {
    console.log("✅ [LAYOUT SERVER] Cliente carregado:", initialClient.name);
  } else {
    console.log("⚠️ [LAYOUT SERVER] Falha ao carregar cliente");
  }

  return (
    <ServiceProvider clientId={clientId} initialClient={initialClient}>
      <div className="flex flex-col h-screen">
        {/* Header com navegação de serviços */}
        <ClientDashboardHeader clientId={clientId} />

        {/* Conteúdo principal */}
        <main className="flex-1 overflow-y-auto bg-gray-50 p-8">
          {children}
        </main>
      </div>
    </ServiceProvider>
  );
}
