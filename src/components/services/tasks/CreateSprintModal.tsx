"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/use-toast";
import { createSprint } from "@/actions/tasks";
import type { CreateSprintInput } from "@/actions/tasks";

interface CreateSprintModalProps {
  isOpen: boolean;
  onClose: () => void;
  workspaceId: string;
  clientId: string;
  onSuccess: () => void;
}

export function CreateSprintModal({
  isOpen,
  onClose,
  workspaceId,
  clientId,
  onSuccess,
}: CreateSprintModalProps) {
  const [loading, setLoading] = useState(false);
  
  // Calculate default dates (2 weeks sprint)
  const today = new Date();
  const twoWeeksLater = new Date(today);
  twoWeeksLater.setDate(today.getDate() + 14);

  const [formData, setFormData] = useState<CreateSprintInput>({
    workspaceId,
    name: "",
    goal: "",
    startDate: today.toISOString().split("T")[0],
    endDate: twoWeeksLater.toISOString().split("T")[0],
  });

  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await createSprint(clientId, formData);
      
      if (response.success) {
        toast({
          title: "Sucesso!",
          description: "Sprint criada com sucesso",
        });
        onSuccess();
        onClose();
        setFormData({
          workspaceId,
          name: "",
          goal: "",
          startDate: today.toISOString().split("T")[0],
          endDate: twoWeeksLater.toISOString().split("T")[0],
        });
      } else {
        toast({
          title: "Erro",
          description: response.error || "Erro ao criar sprint",
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao criar sprint",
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
          <DialogTitle>Nova Sprint</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Nome *</Label>
            <Input
              id="name"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              placeholder="Ex: Sprint 1"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="goal">Objetivo</Label>
            <Textarea
              id="goal"
              value={formData.goal}
              onChange={(e) => setFormData({ ...formData, goal: e.target.value })}
              placeholder="Qual é o objetivo desta sprint?"
              rows={3}
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="startDate">Data de Início *</Label>
              <Input
                id="startDate"
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="endDate">Data de Término *</Label>
              <Input
                id="endDate"
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                required
                min={formData.startDate}
              />
            </div>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <Button type="button" variant="outline" onClick={onClose} disabled={loading}>
              Cancelar
            </Button>
            <Button type="submit" disabled={loading} className="bg-indigo-600 hover:bg-indigo-700">
              {loading ? "Criando..." : "Criar Sprint"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

