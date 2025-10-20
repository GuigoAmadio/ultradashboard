"use client";

import {
  DataTable,
  DynamicModal,
  useProducts,
  useCRUDModal,
} from "moneymaker-ui";
import { createProductsTableConfig } from "@/config/tables";
import { productModalConfig } from "@/config/forms";
import { Plus, Package } from "lucide-react";
import type {
  Product,
  CreateProductData,
  UpdateProductData,
} from "moneymaker-sdk";

interface ProductsServiceProps {
  clientId: string;
}

export default function ProductsService({ clientId }: ProductsServiceProps) {
  // Hook SDK para produtos
  const {
    products,
    loading,
    error,
    create: createProduct,
    update: updateProduct,
    delete: deleteProduct,
    refetch,
  } = useProducts();

  // CRUD Modal
  const productModal = useCRUDModal<
    Product,
    CreateProductData,
    UpdateProductData
  >(
    {
      create: createProduct,
      update: updateProduct,
      delete: deleteProduct,
      onRefresh: refetch,
    },
    clientId,
    "produto"
  );

  // Config da tabela com handlers do modal
  const productsTableConfigWithHandlers = createProductsTableConfig({
    onEdit: productModal.openEditModal,
    onDelete: productModal.handleDelete,
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight flex items-center gap-2">
            <Package className="w-8 h-8" />
            Produtos
          </h1>
          <p className="text-muted-foreground">
            Gerencie o catálogo de produtos
          </p>
        </div>
      </div>

      {/* Tabela de Produtos */}
      <DataTable
        data={products}
        config={productsTableConfigWithHandlers}
        loading={loading}
        error={error?.message}
        onAdd={productModal.openCreateModal}
        addButtonLabel="Novo Produto"
        addButtonIcon={<Plus className="w-4 h-4" />}
      />

      {/* Modal de Produto */}
      <DynamicModal
        isOpen={productModal.isOpen}
        onClose={productModal.closeModal}
        config={productModalConfig}
        mode={productModal.mode}
        initialValues={productModal.selectedItem || undefined}
        onSubmit={
          productModal.mode === "create"
            ? productModal.handleCreate
            : productModal.handleUpdate
        }
        loading={productModal.loading}
      />
    </div>
  );
}
