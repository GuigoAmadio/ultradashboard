"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import {
  Plus,
  Users,
  Settings,
  Globe,
  Lock,
  MoreVertical,
  UserPlus,
  Trash2,
  Shield,
  Eye,
  Crown,
} from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useToast } from "@/components/ui/use-toast";
import {
  getWorkspaces,
  getWorkspaceMembers,
  removeWorkspaceMember,
} from "@/actions/workspaces";
import type { Workspace, WorkspaceMember } from "@/actions/workspaces";
import { CreateWorkspaceModal } from "./CreateWorkspaceModal";
import { AddMemberModal } from "./AddMemberModal";

interface WorkspaceManagementProps {
  clientId: string;
}

const roleConfig = {
  OWNER: { label: "Proprietário", icon: Crown, color: "text-amber-600", bg: "bg-amber-50" },
  ADMIN: { label: "Admin", icon: Shield, color: "text-purple-600", bg: "bg-purple-50" },
  MEMBER: { label: "Membro", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
  VIEWER: { label: "Visualizador", icon: Eye, color: "text-gray-600", bg: "bg-gray-50" },
};

export function WorkspaceManagement({ clientId }: WorkspaceManagementProps) {
  const [workspaces, setWorkspaces] = useState<Workspace[]>([]);
  const [selectedWorkspace, setSelectedWorkspace] = useState<Workspace | null>(null);
  const [members, setMembers] = useState<WorkspaceMember[]>([]);
  const [loading, setLoading] = useState(true);
  const [isCreateWorkspaceOpen, setIsCreateWorkspaceOpen] = useState(false);
  const [isAddMemberOpen, setIsAddMemberOpen] = useState(false);
  
  const { toast } = useToast();

  useEffect(() => {
    loadWorkspaces();
  }, [clientId]);

  useEffect(() => {
    if (selectedWorkspace) {
      loadMembers();
    }
  }, [selectedWorkspace]);

  async function loadWorkspaces() {
    setLoading(true);
    const response = await getWorkspaces(clientId);
    if (response.success && response.data) {
      setWorkspaces(response.data);
      if (response.data.length > 0 && !selectedWorkspace) {
        setSelectedWorkspace(response.data[0]);
      }
    }
    setLoading(false);
  }

  async function loadMembers() {
    if (!selectedWorkspace) return;
    
    const response = await getWorkspaceMembers(selectedWorkspace.id, clientId);
    if (response.success && response.data) {
      setMembers(response.data);
    }
  }

  async function handleRemoveMember(memberId: string) {
    if (!selectedWorkspace) return;

    const response = await removeWorkspaceMember(selectedWorkspace.id, memberId, clientId);
    if (response.success) {
      toast({
        title: "Sucesso!",
        description: "Membro removido com sucesso",
      });
      loadMembers();
    } else {
      toast({
        title: "Erro",
        description: response.error || "Erro ao remover membro",
        variant: "destructive",
      });
    }
  }

  const getInitials = (name: string) => {
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="flex flex-col items-center gap-4">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600" />
          <p className="text-sm text-muted-foreground">Carregando workspaces...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-1">
          <h2 className="text-3xl font-bold tracking-tight bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
            Gerenciamento de Workspaces
          </h2>
          <p className="text-muted-foreground">
            Gerencie seus grupos de trabalho e membros da equipe
          </p>
        </div>
        <Button onClick={() => setIsCreateWorkspaceOpen(true)} size="lg" className="bg-purple-600 hover:bg-purple-700">
          <Plus className="mr-2 h-5 w-5" />
          Novo Workspace
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Workspaces List */}
        <div className="lg:col-span-1 space-y-4">
          <Card className="p-4">
            <h3 className="font-semibold mb-4">Meus Workspaces</h3>
            <div className="space-y-2">
              {workspaces.map((workspace) => (
                <button
                  key={workspace.id}
                  onClick={() => setSelectedWorkspace(workspace)}
                  className={`w-full text-left p-4 rounded-lg border-2 transition-all hover:shadow-md ${
                    selectedWorkspace?.id === workspace.id
                      ? "border-purple-500 bg-purple-50 dark:bg-purple-950/20"
                      : "border-transparent hover:border-gray-200"
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h4 className="font-medium truncate">{workspace.name}</h4>
                        {workspace.isPublic ? (
                          <Globe className="h-4 w-4 text-green-600 shrink-0" />
                        ) : (
                          <Lock className="h-4 w-4 text-gray-500 shrink-0" />
                        )}
                      </div>
                      {workspace.description && (
                        <p className="text-sm text-muted-foreground line-clamp-2">
                          {workspace.description}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              ))}
              
              {workspaces.length === 0 && (
                <div className="text-center py-8 text-sm text-muted-foreground">
                  Nenhum workspace encontrado
                </div>
              )}
            </div>
          </Card>
        </div>

        {/* Workspace Details & Members */}
        <div className="lg:col-span-2 space-y-4">
          {selectedWorkspace ? (
            <>
              {/* Workspace Info */}
              <Card className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="space-y-1">
                    <div className="flex items-center gap-3">
                      <h3 className="text-2xl font-bold">{selectedWorkspace.name}</h3>
                      <Badge variant={selectedWorkspace.isPublic ? "default" : "secondary"}>
                        {selectedWorkspace.isPublic ? (
                          <><Globe className="mr-1 h-3 w-3" /> Público</>
                        ) : (
                          <><Lock className="mr-1 h-3 w-3" /> Privado</>
                        )}
                      </Badge>
                    </div>
                    {selectedWorkspace.description && (
                      <p className="text-muted-foreground">{selectedWorkspace.description}</p>
                    )}
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <Settings className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Settings className="mr-2 h-4 w-4" />
                        Editar Workspace
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-red-600">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Excluir Workspace
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>

                <div className="flex items-center gap-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Users className="h-4 w-4" />
                    {members.length} {members.length === 1 ? "membro" : "membros"}
                  </div>
                  <div>
                    Criado em {new Date(selectedWorkspace.createdAt).toLocaleDateString("pt-BR")}
                  </div>
                </div>
              </Card>

              {/* Members */}
              <Card className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold">Membros</h3>
                  <Button onClick={() => setIsAddMemberOpen(true)} size="sm" className="bg-purple-600 hover:bg-purple-700">
                    <UserPlus className="mr-2 h-4 w-4" />
                    Adicionar Membro
                  </Button>
                </div>

                <div className="space-y-3">
                  {members.map((member) => {
                    const roleInfo = roleConfig[member.role];
                    const RoleIcon = roleInfo.icon;

                    return (
                      <div
                        key={member.id}
                        className="flex items-center justify-between p-4 rounded-lg border hover:shadow-sm transition-all"
                      >
                        <div className="flex items-center gap-4">
                          <Avatar className="h-12 w-12">
                            <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white font-semibold">
                              {getInitials(member.user.name)}
                            </AvatarFallback>
                          </Avatar>
                          <div>
                            <h4 className="font-medium">{member.user.name}</h4>
                            <p className="text-sm text-muted-foreground">{member.user.email}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-3">
                          <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full ${roleInfo.bg}`}>
                            <RoleIcon className={`h-4 w-4 ${roleInfo.color}`} />
                            <span className={`text-sm font-medium ${roleInfo.color}`}>
                              {roleInfo.label}
                            </span>
                          </div>

                          {member.role !== "OWNER" && (
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon">
                                  <MoreVertical className="h-4 w-4" />
                                </Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end">
                                <DropdownMenuItem>
                                  <Shield className="mr-2 h-4 w-4" />
                                  Alterar Papel
                                </DropdownMenuItem>
                                <DropdownMenuSeparator />
                                <DropdownMenuItem
                                  className="text-red-600"
                                  onClick={() => handleRemoveMember(member.id)}
                                >
                                  <Trash2 className="mr-2 h-4 w-4" />
                                  Remover Membro
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          )}
                        </div>
                      </div>
                    );
                  })}

                  {members.length === 0 && (
                    <div className="text-center py-12 text-sm text-muted-foreground">
                      Nenhum membro neste workspace
                    </div>
                  )}
                </div>
              </Card>
            </>
          ) : (
            <Card className="p-12">
              <div className="text-center space-y-4">
                <Users className="h-12 w-12 text-muted-foreground mx-auto" />
                <div>
                  <h3 className="text-lg font-semibold mb-2">Selecione um workspace</h3>
                  <p className="text-sm text-muted-foreground">
                    Escolha um workspace da lista para ver seus membros e configurações
                  </p>
                </div>
              </div>
            </Card>
          )}
        </div>
      </div>

      {/* Modals */}
      <CreateWorkspaceModal
        isOpen={isCreateWorkspaceOpen}
        onClose={() => setIsCreateWorkspaceOpen(false)}
        clientId={clientId}
        onSuccess={loadWorkspaces}
      />

      {selectedWorkspace && (
        <AddMemberModal
          isOpen={isAddMemberOpen}
          onClose={() => setIsAddMemberOpen(false)}
          workspaceId={selectedWorkspace.id}
          clientId={clientId}
          onSuccess={loadMembers}
        />
      )}
    </div>
  );
}

