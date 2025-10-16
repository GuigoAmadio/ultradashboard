"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Settings, Save } from "lucide-react";

interface SettingsServiceProps {
  clientId: string;
}

export default function SettingsService({ clientId }: SettingsServiceProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Configurações</h2>
        <Button>
          <Save className="w-4 h-4 mr-2" />
          Salvar
        </Button>
      </div>

      <Card className="p-6">
        <div className="text-center">
          <Settings className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">
            Configurações em Desenvolvimento
          </h3>
          <p className="text-gray-600">
            Esta funcionalidade está sendo desenvolvida.
          </p>
        </div>
      </Card>
    </div>
  );
}

