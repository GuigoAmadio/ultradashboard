"use client";

import {
  DataTable,
  DynamicModal,
  useEmployees,
  useCRUDModal,
  employeesTableConfig,
  employeeModalConfig,
} from "moneymaker-ui";
import { Plus, Users } from "lucide-react";
import type { Employee, CreateEmployeeDto, UpdateEmployeeDto } from "moneymaker-sdk";

interface EmployeesServiceProps {
  clientId: string;
}

export default function EmployeesService({ clientId }: EmployeesServiceProps) {
  // Hook SDK para funcionários
  const {
    employees,
    loading,
    error,
    create: createEmployee,
    update: updateEmployee,
    delete: deleteEmployee,
    refetch,
  } = useEmployees();

  // CRUD Modal
  const employeeModal = useCRUDModal<Employee, CreateEmployeeDto, UpdateEmployeeDto>(
    {
      create: createEmployee,
      update: updateEmployee,
      delete: deleteEmployee,
      onRefresh: refetch,
    },
    clientId,
    "funcionário"
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Users className="w-8 h-8" />
            Funcionários
          </h1>
          <p className="text-muted-foreground">
            Gerencie sua equipe e colaboradores
          </p>
        </div>
      </div>

      {/* Tabela de Funcionários */}
      <DataTable
        data={employees}
        config={employeesTableConfig}
        loading={loading}
        error={error?.message}
        onAdd={employeeModal.openCreateModal}
        addButtonLabel="Novo Funcionário"
        addButtonIcon={<Plus className="w-4 h-4" />}
      />

      {/* Modal de Funcionário */}
      <DynamicModal
        isOpen={employeeModal.isOpen}
        onClose={employeeModal.closeModal}
        config={employeeModalConfig}
        mode={employeeModal.mode}
        initialValues={employeeModal.selectedItem || undefined}
        onSubmit={
          employeeModal.mode === "create"
            ? employeeModal.handleCreate
            : employeeModal.handleUpdate
        }
        loading={employeeModal.loading}
      />
    </div>
  );
}

