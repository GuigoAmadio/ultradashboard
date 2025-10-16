"use client";

import { useState, useEffect } from "react";
import { DataTable } from "@/components/core/DataTable";
import { DynamicModal } from "@/components/core/DynamicModal";
import { usersTableConfig } from "@/config/tables/users.config";
import { userModalConfig } from "@/config/forms";
import {
  getUsersByClient,
  User,
  createUser,
  updateUser,
  deleteUser,
  CreateUserInput,
  UpdateUserInput,
} from "@/actions/users";
import { useCRUDModal } from "@/hooks/useCRUDModal";
import { Plus } from "lucide-react";

interface UsersServiceProps {
  clientId: string;
}

export default function UsersService({ clientId }: UsersServiceProps) {
  const [users, setUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const loadUsers = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getUsersByClient(clientId);

      if (response.success && response.data) {
        // A API retorna { data: User[], meta: any }
        setUsers(response.data.data || []);
      } else {
        setError(response.error || "Erro ao carregar usuários");
        setUsers([]);
      }
    } catch (err) {
      console.error("Erro ao carregar usuários:", err);
      setError("Erro ao carregar usuários");
      setUsers([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, [clientId]);

  // CRUD Modal para usuários (após declarar loadUsers)
  const userModal = useCRUDModal<User, CreateUserInput, UpdateUserInput>(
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Usuários</h1>
          <p className="text-gray-600 mt-1">Gerencie usuários e permissões</p>
        </div>
      </div>

      <DataTable
        config={usersTableConfig}
        data={users}
        loading={loading}
        error={error}
        onRefresh={loadUsers}
        createButton={{
          label: "Novo Usuário",
          onClick: userModal.openCreateModal,
          icon: <Plus className="w-4 h-4 mr-2" />,
        }}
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
