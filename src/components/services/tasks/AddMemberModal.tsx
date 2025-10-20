"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useToast } from "@/components/ui/use-toast";
import { addWorkspaceMember } from "@/actions/workspaces";
import type { AddMemberInput } from "@/actions/workspaces";
import { Shield, Users, Eye } from "lucide-react";

interface AddMemberModalProps {
  isOpen: boolean;
  onClose: () => void;
  workspaceId: string;
  clientId: string;
  onSuccess: () => void;
}

const roleOptions = [
  {
    value: "ADMIN",
    label: "Admin",
    description: "Pode gerenciar o workspace e membros",
    icon: Shield,
  },
  {
    value: "MEMBER",
    label: "Membro",
    description: "Pode criar e editar conteúdo",
    icon: Users,
  },
  {
    value: "VIEWER",
    label: "Visualizador",
    description: "Apenas visualizar conteúdo",
    icon: Eye,
  },
];

export function AddMemberModal({
  isOpen,
  onClose,
  workspaceId,
  clientId,
  onSuccess,
}: AddMemberModalProps) {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState<AddMemberInput>({
    userId: "",
    role: "MEMBER",
  });

  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await addWorkspaceMember(workspaceId, formData, clientId);
      
      if (response.success) {
        toast({
          title: "Sucesso!",
          description: "Membro adicionado com sucesso",
        });
        onSuccess();
        onClose();
        setFormData({
          userId: "",
          role: "MEMBER",
        });
      } else {
        toast({
          title: "Erro",
          description: response.error || "Erro ao adicionar membro",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao adicionar membro",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Adicionar Membro</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="userId">ID do Usuário *</Label>
            <Input
              id="userId"
              value={formData.userId}
              onChange={(e) => setFormData({ ...formData, userId: e.target.value })}
              placeholder="Digite o ID do usuário"
              required
            />
            <p className="text-xs text-muted-foreground">
              Solicite o ID do usuário que deseja adicionar
            </p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="role">Papel no Workspace *</Label>
            <Select
              value={formData.role}
              onValueChange={(value) =>
                setFormData({ ...formData, role: value as AddMemberInput["role"] })
              }
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {roleOptions.map((role) => {
                  const Icon = role.icon;
                  return (
                    <SelectItem key={role.value} value={role.value}>
                      <div className="flex items-center gap-2">
                        <Icon className="h-4 w-4" />
                        <div>
                          <div className="font-medium">{role.label}</div>
                          <div className="text-xs text-muted-foreground">
                            {role.description}
                          </div>
                        </div>
                      </div>
                    </SelectItem>
                  );
                })}
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-lg bg-muted p-4 text-sm">
            <h4 className="font-medium mb-2">Sobre os Papéis</h4>
            <ul className="space-y-1 text-muted-foreground text-xs">
              <li>• <strong>Admin:</strong> Gerenciar workspace, membros e permissões</li>
              <li>• <strong>Membro:</strong> Criar, editar e deletar conteúdo</li>
              <li>• <strong>Visualizador:</strong> Apenas visualizar e comentar</li>
            </ul>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose} disabled={loading}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading} className="bg-purple-600 hover:bg-purple-700">
              {loading ? "Adicionando..." : "Adicionar Membro"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

