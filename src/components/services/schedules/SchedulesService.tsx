"use client";

import {
  DataTable,
  DynamicModal,
  useSchedules,
  useCRUDModal,
  schedulesTableConfig,
  scheduleModalConfig,
} from "moneymaker-ui";
import { Plus, Calendar } from "lucide-react";
import type { Schedule, CreateScheduleDto, UpdateScheduleDto } from "moneymaker-sdk";

interface SchedulesServiceProps {
  clientId: string;
}

export default function SchedulesService({ clientId }: SchedulesServiceProps) {
  // Hook SDK para agendas
  const {
    schedules,
    loading,
    error,
    create: createSchedule,
    update: updateSchedule,
    delete: deleteSchedule,
    complete: completeSchedule,
    refetch,
  } = useSchedules();

  // CRUD Modal
  const scheduleModal = useCRUDModal<Schedule, CreateScheduleDto, UpdateScheduleDto>(
    {
      create: createSchedule,
      update: updateSchedule,
      delete: deleteSchedule,
      onRefresh: refetch,
    },
    clientId,
    "agenda"
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Calendar className="w-8 h-8" />
            Agendas
          </h1>
          <p className="text-muted-foreground">
            Organize seu tempo e compromissos
          </p>
        </div>
      </div>

      {/* Tabela de Agendas */}
      <DataTable
        data={schedules}
        config={schedulesTableConfig}
        loading={loading}
        error={error?.message}
        onAdd={scheduleModal.openCreateModal}
        addButtonLabel="Nova Agenda"
        addButtonIcon={<Plus className="w-4 h-4" />}
      />

      {/* Modal de Agenda */}
      <DynamicModal
        isOpen={scheduleModal.isOpen}
        onClose={scheduleModal.closeModal}
        config={scheduleModalConfig}
        mode={scheduleModal.mode}
        initialValues={scheduleModal.selectedItem || undefined}
        onSubmit={
          scheduleModal.mode === "create"
            ? scheduleModal.handleCreate
            : scheduleModal.handleUpdate
        }
        loading={scheduleModal.loading}
      />
    </div>
  );
}

