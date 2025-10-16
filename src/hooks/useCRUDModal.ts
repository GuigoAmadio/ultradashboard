import { useState, useCallback } from "react";
import { CRUDModalState } from "@/components/core/DynamicForm/DynamicForm.types";
import { useToast } from "@/hooks/use-toast";

interface CRUDActions<T, CreateInput, UpdateInput> {
  create: (clientId: string, data: CreateInput) => Promise<any>;
  update: (id: string, data: UpdateInput, clientId?: string) => Promise<any>;
  delete: (id: string, clientId?: string) => Promise<any>;
  onRefresh: () => void | Promise<void>;
}

export function useCRUDModal<T extends { id: string; clientId?: string }, CreateInput = Partial<T>, UpdateInput = Partial<T>>(
  actions: CRUDActions<T, CreateInput, UpdateInput>,
  clientId: string,
  entityName: string = "item"
): CRUDModalState<T> {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState<"create" | "edit">("create");
  const [selectedItem, setSelectedItem] = useState<T | null>(null);
  const [loading, setLoading] = useState(false);
  const { toast } = useToast();

  const openCreateModal = useCallback(() => {
    setMode("create");
    setSelectedItem(null);
    setIsOpen(true);
  }, []);

  const openEditModal = useCallback((item: T) => {
    setMode("edit");
    setSelectedItem(item);
    setIsOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsOpen(false);
    setSelectedItem(null);
  }, []);

  const handleCreate = useCallback(
    async (data: CreateInput) => {
      try {
        setLoading(true);
        const response = await actions.create(clientId, data);

        if (response.success) {
          toast({
            title: "Sucesso!",
            description: `${entityName} criado com sucesso.`,
          });
          await actions.onRefresh();
          closeModal();
        } else {
          toast({
            title: "Erro",
            description: response.error || `Erro ao criar ${entityName}.`,
            variant: "destructive",
          });
        }
      } catch (error) {
        console.error("Error creating:", error);
        toast({
          title: "Erro",
          description: `Erro ao criar ${entityName}.`,
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    },
    [actions, clientId, entityName, toast, closeModal]
  );

  const handleUpdate = useCallback(
    async (data: UpdateInput) => {
      if (!selectedItem) return;

      try {
        setLoading(true);
        const response = await actions.update(
          selectedItem.id,
          data,
          selectedItem.clientId || clientId
        );

        if (response.success) {
          toast({
            title: "Sucesso!",
            description: `${entityName} atualizado com sucesso.`,
          });
          await actions.onRefresh();
          closeModal();
        } else {
          toast({
            title: "Erro",
            description: response.error || `Erro ao atualizar ${entityName}.`,
            variant: "destructive",
          });
        }
      } catch (error) {
        console.error("Error updating:", error);
        toast({
          title: "Erro",
          description: `Erro ao atualizar ${entityName}.`,
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    },
    [actions, selectedItem, clientId, entityName, toast, closeModal]
  );

  const handleDelete = useCallback(
    async (item: T) => {
      if (!window.confirm(`Tem certeza que deseja excluir este ${entityName}?`)) {
        return;
      }

      try {
        setLoading(true);
        const response = await actions.delete(item.id, item.clientId || clientId);

        if (response.success) {
          toast({
            title: "Sucesso!",
            description: `${entityName} excluído com sucesso.`,
          });
          await actions.onRefresh();
        } else {
          toast({
            title: "Erro",
            description: response.error || `Erro ao excluir ${entityName}.`,
            variant: "destructive",
          });
        }
      } catch (error) {
        console.error("Error deleting:", error);
        toast({
          title: "Erro",
          description: `Erro ao excluir ${entityName}.`,
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    },
    [actions, clientId, entityName, toast]
  );

  return {
    isOpen,
    mode,
    selectedItem,
    loading,
    openCreateModal,
    openEditModal,
    closeModal,
    handleCreate,
    handleUpdate,
    handleDelete,
  };
}

