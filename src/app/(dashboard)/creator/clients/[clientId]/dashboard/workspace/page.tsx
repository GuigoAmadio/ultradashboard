"use client";

import { useEffect, useState } from "react";
import { useService } from "@/context/ServiceContext";
import {
  getWorkspacesByClient,
  createWorkspace,
  updateWorkspace,
  deleteWorkspace,
  inviteMemberToWorkspace,
  removeMemberFromWorkspace,
  type Workspace,
  type WorkspaceMember,
} from "@/actions/workspace";
import {
  Building2,
  Plus,
  Search,
  Users,
  Settings,
  Trash2,
  UserPlus,
  Loader2,
  Shield,
  Crown,
  User,
} from "lucide-react";

const roleIcons = {
  OWNER: Crown,
  ADMIN: Shield,
  MEMBER: User,
};

const roleColors = {
  OWNER: "bg-purple-100 text-purple-800",
  ADMIN: "bg-blue-100 text-blue-800",
  MEMBER: "bg-gray-100 text-gray-800",
};

export default function WorkspacePage() {
  const { client, isLoading: clientLoading } = useService();
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedWorkspace, setSelectedWorkspace] = useState<Workspace | null>(
    null
  );

  useEffect(() => {
    if (client?.id) {
      loadWorkspaces();
    }
  }, [client?.id]);

  const loadWorkspaces = async () => {
    if (!client?.id) return;

    try {
      setLoading(true);
      const response = await getWorkspacesByClient(client.id);

      // ✅ Garantir que sempre seja um array
      if (response.success && response.data) {
        setWorkspaces(Array.isArray(response.data) ? response.data : []);
      } else {
        setWorkspaces([]);
      }
    } catch (error) {
      console.error("Erro ao carregar workspaces:", error);
      setWorkspaces([]);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteWorkspace = async (workspaceId: string) => {
    if (confirm("Tem certeza que deseja excluir este workspace?")) {
      const response = await deleteWorkspace(workspaceId, client?.id);
      if (response.success) {
        await loadWorkspaces();
      }
    }
  };

  const handleRemoveMember = async (workspaceId: string, memberId: string) => {
    if (confirm("Tem certeza que deseja remover este membro?")) {
      const response = await removeMemberFromWorkspace(
        workspaceId,
        memberId,
        client?.id
      );
      if (response.success) {
        await loadWorkspaces();
      }
    }
  };

  // ✅ Garantir que workspaces sempre seja um array antes de filtrar
  const filteredWorkspaces = Array.isArray(workspaces)
    ? workspaces.filter((workspace) =>
        workspace.name.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : [];

  if (clientLoading || loading) {
    return (
      <div className="flex items-center justify-center min-h-[400px]">
        <Loader2 className="w-12 h-12 animate-spin text-blue-600" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Workspaces</h1>
          <p className="text-gray-600 mt-1">
            Gerencie os workspaces de {client?.name}
          </p>
        </div>
        <button className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors">
          <Plus className="w-5 h-5 mr-2" />
          Novo Workspace
        </button>
      </div>

      {/* Busca */}
      <div className="bg-white rounded-lg shadow-sm p-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Buscar workspaces..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
        </div>
      </div>

      {/* Lista de Workspaces */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredWorkspaces.length === 0 ? (
          <div className="col-span-full text-center py-12 bg-white rounded-lg shadow-sm">
            <Building2 className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">Nenhum workspace encontrado</p>
          </div>
        ) : (
          filteredWorkspaces.map((workspace) => (
            <div
              key={workspace.id}
              className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition-shadow"
            >
              {/* Header do Workspace */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center">
                    <Building2 className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900">
                      {workspace.name}
                    </h3>
                    <p className="text-sm text-gray-500">/{workspace.slug}</p>
                  </div>
                </div>

                <div className="flex items-center space-x-2">
                  <button className="p-2 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                    <Settings className="w-5 h-5" />
                  </button>
                  <button
                    onClick={() => handleDeleteWorkspace(workspace.id)}
                    className="p-2 text-red-600 hover:bg-red-100 rounded-lg transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </div>
              </div>

              {/* Status */}
              <div className="flex items-center space-x-2 mb-4">
                <span
                  className={`px-3 py-1 rounded-full text-xs font-medium ${
                    workspace.isActive
                      ? "bg-green-100 text-green-800"
                      : "bg-red-100 text-red-800"
                  }`}
                >
                  {workspace.isActive ? "Ativo" : "Inativo"}
                </span>
                <span className="text-sm text-gray-500">
                  Criado em{" "}
                  {new Date(workspace.createdAt).toLocaleDateString("pt-BR")}
                </span>
              </div>

              {/* Membros */}
              <div className="border-t border-gray-200 pt-4">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center text-gray-700">
                    <Users className="w-4 h-4 mr-2" />
                    <span className="text-sm font-medium">
                      Membros ({workspace.members?.length || 0})
                    </span>
                  </div>
                  <button className="p-1 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors">
                    <UserPlus className="w-4 h-4" />
                  </button>
                </div>

                {workspace.members && workspace.members.length > 0 ? (
                  <div className="space-y-2 max-h-48 overflow-y-auto">
                    {workspace.members.map((member) => {
                      const RoleIcon = roleIcons[member.role];
                      return (
                        <div
                          key={member.id}
                          className="flex items-center justify-between p-2 hover:bg-gray-50 rounded-lg"
                        >
                          <div className="flex items-center space-x-3">
                            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center">
                              <User className="w-4 h-4 text-gray-600" />
                            </div>
                            <div>
                              <p className="text-sm font-medium text-gray-900">
                                {member.user?.name || "Unknown"}
                              </p>
                              <p className="text-xs text-gray-500">
                                {member.user?.email}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center space-x-2">
                            <span
                              className={`flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                                roleColors[member.role]
                              }`}
                            >
                              <RoleIcon className="w-3 h-3 mr-1" />
                              {member.role}
                            </span>
                            {member.role !== "OWNER" && (
                              <button
                                onClick={() =>
                                  handleRemoveMember(workspace.id, member.id)
                                }
                                className="p-1 text-red-600 hover:bg-red-50 rounded transition-colors"
                              >
                                <Trash2 className="w-3 h-3" />
                              </button>
                            )}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <p className="text-sm text-gray-500 text-center py-4">
                    Nenhum membro ainda
                  </p>
                )}
              </div>
            </div>
          ))
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total de Workspaces</p>
              <p className="text-3xl font-bold text-gray-900 mt-1">
                {workspaces.length}
              </p>
            </div>
            <Building2 className="w-12 h-12 text-gray-400" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Workspaces Ativos</p>
              <p className="text-3xl font-bold text-green-600 mt-1">
                {workspaces.filter((w) => w.isActive).length}
              </p>
            </div>
            <Building2 className="w-12 h-12 text-green-600" />
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total de Membros</p>
              <p className="text-3xl font-bold text-blue-600 mt-1">
                {workspaces.reduce(
                  (sum, w) => sum + (w.members?.length || 0),
                  0
                )}
              </p>
            </div>
            <Users className="w-12 h-12 text-blue-600" />
          </div>
        </div>
      </div>
    </div>
  );
}
