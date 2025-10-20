"use client";

import { DataTable, DynamicModal, useCRUDModal } from "moneymaker-ui";
import { useState, useEffect } from "react";
import { usersTableConfig } from "@/config/tables";
import { userModalConfig } from "@/config/forms";
import { Plus, Users as UsersIcon } from "lucide-react";
import {
  getUsersByClient,
  createUser,
  updateUser,
  deleteUser,
  type User,
} from "@/actions/users";

interface UsersServiceProps {
  clientId: string;
}

export default function UsersService({ clientId }: UsersServiceProps) {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Carregar usuários
  const loadUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getUsersByClient(clientId);

      if (response.success && response.data) {
        setUsers(response.data.data || []);
      } else {
        setError(response.error || "Erro ao carregar usuários");
        setUsers([]);
      }
    } catch (error) {
      console.error("Erro ao carregar usuários:", error);
      setError("Erro ao carregar usuários");
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, [clientId]);

  // CRUD Modal
  const userModal = useCRUDModal<User, any, any>(
    {
      create: createUser,
      update: updateUser,
      delete: deleteUser,
      onRefresh: loadUsers,
    },
    clientId,
    "usuário"
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <UsersIcon className="w-8 h-8" />
            Usuários
          </h1>
          <p className="text-muted-foreground">
            Gerencie os usuários do sistema
          </p>
        </div>
      </div>

      {/* Tabela de Usuários */}
      <DataTable
        data={users}
        config={usersTableConfig}
        loading={loading}
        error={error}
        onAdd={userModal.openCreateModal}
        addButtonLabel="Novo Usuário"
        addButtonIcon={<Plus className="w-4 h-4" />}
      />

      {/* Modal de Usuário */}
      <DynamicModal
        isOpen={userModal.isOpen}
        onClose={userModal.closeModal}
        config={userModalConfig}
        mode={userModal.mode}
        initialValues={userModal.selectedItem || undefined}
        onSubmit={
          userModal.mode === "create"
            ? userModal.handleCreate
            : userModal.handleUpdate
        }
        loading={userModal.loading}
      />
    </div>
  );
}
