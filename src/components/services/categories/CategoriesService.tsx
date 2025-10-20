"use client";

import {
  DataTable,
  DynamicModal,
  useCategories,
  useCRUDModal,
  categoriesTableConfig,
  categoryModalConfig,
} from "moneymaker-ui";
import { Plus, FolderOpen } from "lucide-react";
import type { Category, CreateCategoryDto, UpdateCategoryDto } from "moneymaker-sdk";

interface CategoriesServiceProps {
  clientId: string;
}

export default function CategoriesService({ clientId }: CategoriesServiceProps) {
  // Hook SDK para categorias
  const {
    categories,
    loading,
    error,
    create: createCategory,
    update: updateCategory,
    delete: deleteCategory,
    refetch,
  } = useCategories();

  // CRUD Modal
  const categoryModal = useCRUDModal<Category, CreateCategoryDto, UpdateCategoryDto>(
    {
      create: createCategory,
      update: updateCategory,
      delete: deleteCategory,
      onRefresh: refetch,
    },
    clientId,
    "categoria"
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <FolderOpen className="w-8 h-8" />
            Categorias
          </h1>
          <p className="text-muted-foreground">
            Organize seus produtos e serviços
          </p>
        </div>
      </div>

      {/* Tabela de Categorias */}
      <DataTable
        data={categories}
        config={categoriesTableConfig}
        loading={loading}
        error={error?.message}
        onAdd={categoryModal.openCreateModal}
        addButtonLabel="Nova Categoria"
        addButtonIcon={<Plus className="w-4 h-4" />}
      />

      {/* Modal de Categoria */}
      <DynamicModal
        isOpen={categoryModal.isOpen}
        onClose={categoryModal.closeModal}
        config={categoryModalConfig}
        mode={categoryModal.mode}
        initialValues={categoryModal.selectedItem || undefined}
        onSubmit={
          categoryModal.mode === "create"
            ? categoryModal.handleCreate
            : categoryModal.handleUpdate
        }
        loading={categoryModal.loading}
      />
    </div>
  );
}

