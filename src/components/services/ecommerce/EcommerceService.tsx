"use client";

import {
  DataTable,
  DynamicModal,
  useProducts,
  useOrders,
  useCRUDModal,
} from "moneymaker-ui";
import { createProductsTableConfig, ordersTableConfig } from "@/config/tables";
import { productModalConfig } from "@/config/forms";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Package, ShoppingCart } from "lucide-react";
import type {
  Product,
  CreateProductData,
  UpdateProductData,
} from "moneymaker-sdk";

interface EcommerceServiceProps {
  clientId: string;
}

export default function EcommerceService({ clientId }: EcommerceServiceProps) {
  // Usar hooks do SDK integrados
  const {
    products,
    loading: loadingProducts,
    error: errorProducts,
    create: createProduct,
    update: updateProduct,
    delete: deleteProduct,
    refetch: refetchProducts,
  } = useProducts();

  const { orders, loading: loadingOrders, error: errorOrders } = useOrders();

  // CRUD Modal para produtos
  const productModal = useCRUDModal<
    Product,
    CreateProductData,
    UpdateProductData
  >(
    {
      create: createProduct,
      update: updateProduct,
      delete: deleteProduct,
      onRefresh: refetchProducts,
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
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">E-commerce</h1>
          <p className="text-muted-foreground">
            Gerencie produtos e pedidos do seu negócio
          </p>
        </div>
      </div>

      <Tabs defaultValue="products" className="space-y-4">
        <TabsList>
          <TabsTrigger value="products" className="flex items-center gap-2">
            <Package className="w-4 h-4" />
            Produtos
          </TabsTrigger>
          <TabsTrigger value="orders" className="flex items-center gap-2">
            <ShoppingCart className="w-4 h-4" />
            Pedidos
          </TabsTrigger>
        </TabsList>

        {/* Tab Produtos */}
        <TabsContent value="products">
          <DataTable
            data={products}
            config={productsTableConfigWithHandlers}
            loading={loadingProducts}
            error={errorProducts?.message}
            onAdd={productModal.openCreateModal}
            addButtonLabel="Novo Produto"
            addButtonIcon={<Plus className="w-4 h-4" />}
          />
        </TabsContent>

        {/* Tab Pedidos */}
        <TabsContent value="orders">
          <DataTable
            data={orders}
            config={ordersTableConfig}
            loading={loadingOrders}
            error={errorOrders?.message}
          />
        </TabsContent>
      </Tabs>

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
