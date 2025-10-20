"use client";

import {
  DataTable,
  DynamicModal,
  useAppointments,
  useCRUDModal,
} from "moneymaker-ui";
import { appointmentsTableConfig } from "@/config/tables";
import { appointmentModalConfig } from "@/config/forms";
import { Plus, Calendar } from "lucide-react";
import type {
  Appointment,
  CreateAppointmentData,
  UpdateAppointmentData,
} from "moneymaker-sdk";

interface AppointmentsServiceProps {
  clientId: string;
}

export default function AppointmentsService({
  clientId,
}: AppointmentsServiceProps) {
  // Hook SDK para agendamentos
  const {
    appointments,
    loading,
    error,
    create: createAppointment,
    update: updateAppointment,
    delete: deleteAppointment,
    refetch,
  } = useAppointments();

  // CRUD Modal
  const appointmentModal = useCRUDModal<
    Appointment,
    CreateAppointmentData,
    UpdateAppointmentData
  >(
    {
      create: createAppointment,
      update: updateAppointment,
      delete: deleteAppointment,
      onRefresh: refetch,
    },
    clientId,
    "agendamento"
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Calendar className="w-8 h-8" />
            Agendamentos
          </h1>
          <p className="text-muted-foreground">
            Gerencie seus compromissos e consultas
          </p>
        </div>
      </div>

      {/* Tabela de Agendamentos */}
      <DataTable
        data={appointments}
        config={appointmentsTableConfig}
        loading={loading}
        error={error?.message}
        onAdd={appointmentModal.openCreateModal}
        addButtonLabel="Novo Agendamento"
        addButtonIcon={<Plus className="w-4 h-4" />}
      />

      {/* Modal de Agendamento */}
      <DynamicModal
        isOpen={appointmentModal.isOpen}
        onClose={appointmentModal.closeModal}
        config={appointmentModalConfig}
        mode={appointmentModal.mode}
        initialValues={appointmentModal.selectedItem || undefined}
        onSubmit={
          appointmentModal.mode === "create"
            ? appointmentModal.handleCreate
            : appointmentModal.handleUpdate
        }
        loading={appointmentModal.loading}
      />
    </div>
  );
}
