"use client";

import { useService } from "@/context/ServiceContext";
import {
  ServiceRenderer,
  SingleServiceRenderer,
} from "@/components/services/ServiceRenderer";
import { DatabaseDashboard } from "@/components/database-dashboard";

export default function ClientDashboardPage() {
  const { activeService, services, client } = useService();

  // Se há um serviço específico selecionado, renderizar apenas ele
  if (activeService) {
    return (
      <div className="space-y-6">
        <SingleServiceRenderer
          clientId={client?.id || ""}
          serviceId={activeService}
        />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <ServiceRenderer clientId={client?.id || ""} services={services} />
    </div>
  );
}
