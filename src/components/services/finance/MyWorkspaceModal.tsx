"use client";

import { useState, useEffect } from "react";
import { X, Plus, Users, Settings, Eye, EyeOff } from "lucide-react";

// Tipos para Workspace (baseados no bemmecare)
interface Workspace {
  id: string;
  name: string;
  description?: string;
  isPublic: boolean;
  memberCount: number;
  transactionCount: number;
  createdAt: string;
}

interface WorkspaceMember {
  id: string;
  name: string;
  email: string;
  role: "OWNER" | "ADMIN" | "MEMBER" | "VIEWER";
  joinedAt: string;
}

interface MyWorkspaceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MyWorkspaceModal({
  isOpen,
  onClose,
}: MyWorkspaceModalProps) {
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [selectedWorkspace, setSelectedWorkspace] = useState<Workspace | null>(
    null
  );
  const [members, setMembers] = useState<WorkspaceMember[]>([]);
  const [loading, setLoading] = useState(false);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newWorkspace, setNewWorkspace] = useState({
    name: "",
    description: "",
    isPublic: false,
  });

  // Mock data para desenvolvimento
  useEffect(() => {
    if (isOpen) {
      const mockWorkspaces: Workspace[] = [
        {
          id: "1",
          name: "Workspace Pessoal",
          description: "Meu workspace pessoal para finanças",
          isPublic: false,
          memberCount: 1,
          transactionCount: 45,
          createdAt: "2024-01-01",
        },
        {
          id: "2",
          name: "Família",
          description: "Workspace compartilhado com a família",
          isPublic: false,
          memberCount: 4,
          transactionCount: 120,
          createdAt: "2024-01-15",
        },
      ];

      const mockMembers: WorkspaceMember[] = [
        {
          id: "1",
          name: "João Silva",
          email: "joao@email.com",
          role: "OWNER",
          joinedAt: "2024-01-01",
        },
        {
          id: "2",
          name: "Maria Silva",
          email: "maria@email.com",
          role: "ADMIN",
          joinedAt: "2024-01-15",
        },
      ];

      setWorkspaces(mockWorkspaces);
      setMembers(mockMembers);
    }
  }, [isOpen]);

  const handleCreateWorkspace = async () => {
    if (!newWorkspace.name.trim()) return;

    setLoading(true);
    try {
      // TODO: Implementar criação de workspace via API
      const workspace: Workspace = {
        id: Date.now().toString(),
        ...newWorkspace,
        memberCount: 1,
        transactionCount: 0,
        createdAt: new Date().toISOString(),
      };

      setWorkspaces((prev) => [...prev, workspace]);
      setNewWorkspace({ name: "", description: "", isPublic: false });
      setShowCreateForm(false);
    } catch (error) {
      console.error("Erro ao criar workspace:", error);
    } finally {
      setLoading(false);
    }
  };

  const getRoleLabel = (role: string) => {
    const labels = {
      OWNER: "Proprietário",
      ADMIN: "Administrador",
      MEMBER: "Membro",
      VIEWER: "Visualizador",
    };
    return labels[role as keyof typeof labels] || role;
  };

  const getRoleColor = (role: string) => {
    const colors = {
      OWNER: "bg-purple-100 text-purple-800",
      ADMIN: "bg-blue-100 text-blue-800",
      MEMBER: "bg-green-100 text-green-800",
      VIEWER: "bg-gray-100 text-gray-800",
    };
    return colors[role as keyof typeof colors] || "bg-gray-100 text-gray-800";
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Meus Workspaces</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-gray-600" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Lista de Workspaces */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Workspaces
              </h3>
              <button
                onClick={() => setShowCreateForm(true)}
                className="flex items-center gap-2 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm"
              >
                <Plus className="h-4 w-4" />
                Novo
              </button>
            </div>

            {showCreateForm && (
              <div className="bg-gray-50 p-4 rounded-lg mb-4">
                <h4 className="font-medium text-gray-900 mb-3">
                  Criar Novo Workspace
                </h4>
                <div className="space-y-3">
                  <input
                    type="text"
                    placeholder="Nome do workspace"
                    value={newWorkspace.name}
                    onChange={(e) =>
                      setNewWorkspace({ ...newWorkspace, name: e.target.value })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <textarea
                    placeholder="Descrição (opcional)"
                    value={newWorkspace.description}
                    onChange={(e) =>
                      setNewWorkspace({
                        ...newWorkspace,
                        description: e.target.value,
                      })
                    }
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    rows={2}
                  />
                  <div className="flex items-center">
                    <input
                      type="checkbox"
                      id="isPublic"
                      checked={newWorkspace.isPublic}
                      onChange={(e) =>
                        setNewWorkspace({
                          ...newWorkspace,
                          isPublic: e.target.checked,
                        })
                      }
                      className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                    />
                    <label
                      htmlFor="isPublic"
                      className="ml-2 text-sm text-gray-700"
                    >
                      Workspace público
                    </label>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={handleCreateWorkspace}
                      disabled={loading || !newWorkspace.name.trim()}
                      className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {loading ? "Criando..." : "Criar"}
                    </button>
                    <button
                      onClick={() => {
                        setShowCreateForm(false);
                        setNewWorkspace({
                          name: "",
                          description: "",
                          isPublic: false,
                        });
                      }}
                      className="px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      Cancelar
                    </button>
                  </div>
                </div>
              </div>
            )}

            <div className="space-y-3">
              {workspaces.map((workspace) => (
                <div
                  key={workspace.id}
                  onClick={() => setSelectedWorkspace(workspace)}
                  className={`p-4 border rounded-lg cursor-pointer transition-colors ${
                    selectedWorkspace?.id === workspace.id
                      ? "border-blue-500 bg-blue-50"
                      : "border-gray-200 hover:border-gray-300 hover:bg-gray-50"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium text-gray-900">
                        {workspace.name}
                      </h4>
                      {workspace.description && (
                        <p className="text-sm text-gray-600 mt-1">
                          {workspace.description}
                        </p>
                      )}
                    </div>
                    <div className="flex items-center gap-2">
                      {workspace.isPublic ? (
                        <Eye className="h-4 w-4 text-green-600" />
                      ) : (
                        <EyeOff className="h-4 w-4 text-gray-400" />
                      )}
                    </div>
                  </div>
                  <div className="flex items-center gap-4 mt-2 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Users className="h-4 w-4" />
                      {workspace.memberCount} membros
                    </span>
                    <span>{workspace.transactionCount} transações</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Detalhes do Workspace Selecionado */}
          <div>
            {selectedWorkspace ? (
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                  {selectedWorkspace.name}
                </h3>

                <div className="space-y-4">
                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">
                      Informações
                    </h4>
                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm text-gray-600">
                        <strong>Descrição:</strong>{" "}
                        {selectedWorkspace.description || "Sem descrição"}
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        <strong>Visibilidade:</strong>{" "}
                        {selectedWorkspace.isPublic ? "Público" : "Privado"}
                      </p>
                      <p className="text-sm text-gray-600 mt-1">
                        <strong>Criado em:</strong>{" "}
                        {new Date(
                          selectedWorkspace.createdAt
                        ).toLocaleDateString("pt-BR")}
                      </p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Membros</h4>
                    <div className="space-y-2">
                      {members.map((member) => (
                        <div
                          key={member.id}
                          className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                        >
                          <div>
                            <p className="font-medium text-gray-900">
                              {member.name}
                            </p>
                            <p className="text-sm text-gray-600">
                              {member.email}
                            </p>
                          </div>
                          <span
                            className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(member.role)}`}
                          >
                            {getRoleLabel(member.role)}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <button className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center gap-2">
                      <Settings className="h-4 w-4" />
                      Configurações
                    </button>
                    <button className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center gap-2">
                      <Users className="h-4 w-4" />
                      Gerenciar Membros
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-center h-64">
                <div className="text-center">
                  <Users className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">
                    Selecione um workspace para ver os detalhes
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
