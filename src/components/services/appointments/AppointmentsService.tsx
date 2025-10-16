"use client";

import { useState, useEffect } from "react";
import { DataTable } from "@/components/core/DataTable";
import { DynamicModal } from "@/components/core/DynamicModal";
import { appointmentsTableConfig } from "@/config/tables";
import { appointmentModalConfig } from "@/config/forms";
import {
  getAppointmentsByClient,
  Appointment,
  createAppointment,
  updateAppointment,
  deleteAppointment,
  CreateAppointmentInput,
  UpdateAppointmentInput
} from "@/actions/appointments";
import { useCRUDModal } from "@/hooks/useCRUDModal";
import { Plus } from "lucide-react";

interface AppointmentsServiceProps {
  clientId: string;
}

export default function AppointmentsService({
  clientId,
}: AppointmentsServiceProps) {
  const [appointments, setAppointments] = useState<Appointment[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadAppointments = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getAppointmentsByClient(clientId);

      if (response.success && response.data) {
        setAppointments(response.data);
      } else {
        setError(response.error || "Erro ao carregar agendamentos");
        setAppointments([]);
      }
    } catch (err) {
      console.error("Erro ao carregar agendamentos:", err);
      setError("Erro ao carregar agendamentos");
      setAppointments([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAppointments();
  }, [clientId]);

  // CRUD Modal para agendamentos
  const appointmentModal = useCRUDModal<Appointment, CreateAppointmentInput, UpdateAppointmentInput>(
    {
      create: createAppointment,
      update: updateAppointment,
      delete: deleteAppointment,
      onRefresh: loadAppointments,
    },
    clientId,
    "agendamento"
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Agendamentos</h1>
          <p className="text-gray-600 mt-1">Gerencie consultas e reuniões</p>
        </div>
      </div>

      <DataTable
        config={appointmentsTableConfig}
        data={appointments}
        loading={loading}
        error={error}
        onRefresh={loadAppointments}
        createButton={{
          label: "Novo Agendamento",
          onClick: appointmentModal.openCreateModal,
          icon: <Plus className="w-4 h-4 mr-2" />,
        }}
      />

      {/* Modal de Agendamento */}
      <DynamicModal
        isOpen={appointmentModal.isOpen}
        onClose={appointmentModal.closeModal}
        config={appointmentModalConfig}
        mode={appointmentModal.mode}
        initialValues={appointmentModal.selectedItem || undefined}
        onSubmit={appointmentModal.mode === "create" ? appointmentModal.handleCreate : appointmentModal.handleUpdate}
        loading={appointmentModal.loading}
      />
    </div>
  );
}
