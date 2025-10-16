"use client";

import { DatabaseDashboard } from "@/components/database-dashboard";

export default function DatabasePage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Gerenciamento de Banco de Dados
        </h1>
        <p className="text-gray-600 mt-1">
          Visualize e gerencie o estado do banco de dados PostgreSQL
        </p>
      </div>

      <DatabaseDashboard />
    </div>
  );
}
