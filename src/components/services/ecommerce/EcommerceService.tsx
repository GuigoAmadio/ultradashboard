"use client";

import { useState, useEffect } from "react";
import { DataTable } from "@/components/core/DataTable";
import { DynamicModal } from "@/components/core/DynamicModal";
import { createProductsTableConfig, ordersTableConfig } from "@/config/tables";
import { productModalConfig } from "@/config/forms";
import { 
  getProductsByClient, 
  Product, 
  createProduct, 
  updateProduct, 
  deleteProduct,
  CreateProductInput,
  UpdateProductInput
} from "@/actions/products";
import { getOrdersByClient, Order } from "@/actions/orders";
import { useCRUDModal } from "@/hooks/useCRUDModal";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Package, ShoppingCart } from "lucide-react";

interface EcommerceServiceProps {
  clientId: string;
}

export default function EcommerceService({ clientId }: EcommerceServiceProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingProducts, setLoadingProducts] = useState(true);
  const [loadingOrders, setLoadingOrders] = useState(true);
  const [errorProducts, setErrorProducts] = useState<string | null>(null);
  const [errorOrders, setErrorOrders] = useState<string | null>(null);

  // Carregar produtos
  const loadProducts = async () => {
    try {
      setLoadingProducts(true);
      setErrorProducts(null);
      const response = await getProductsByClient(clientId);

      if (response.success && response.data) {
        setProducts(response.data);
      } else {
        setErrorProducts(response.error || "Erro ao carregar produtos");
        setProducts([]);
      }
    } catch (error) {
      console.error("Erro ao carregar produtos:", error);
      setErrorProducts("Erro ao carregar produtos");
      setProducts([]);
    } finally {
      setLoadingProducts(false);
    }
  };

  // Carregar pedidos
  const loadOrders = async () => {
    try {
      setLoadingOrders(true);
      setErrorOrders(null);
      const response = await getOrdersByClient(clientId);

      if (response.success && response.data) {
        setOrders(response.data);
      } else {
        setErrorOrders(response.error || "Erro ao carregar pedidos");
        setOrders([]);
      }
    } catch (error) {
      console.error("Erro ao carregar pedidos:", error);
      setErrorOrders("Erro ao carregar pedidos");
      setOrders([]);
    } finally {
      setLoadingOrders(false);
    }
  };

  useEffect(() => {
    loadProducts();
    loadOrders();
  }, [clientId]);

  // CRUD Modal para produtos
  const productModal = useCRUDModal<Product, CreateProductInput, UpdateProductInput>(
    {
      create: createProduct,
      update: updateProduct,
      delete: deleteProduct,
      onRefresh: loadProducts,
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
          <h1 className="text-3xl font-bold text-gray-900">E-commerce</h1>
          <p className="text-gray-600 mt-1">Gerencie seus produtos e pedidos</p>
        </div>
      </div>

      <Tabs defaultValue="products" className="w-full">
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="products">
            <Package className="w-4 h-4 mr-2" />
            Produtos
          </TabsTrigger>
          <TabsTrigger value="orders">
            <ShoppingCart className="w-4 h-4 mr-2" />
            Pedidos
          </TabsTrigger>
        </TabsList>

        <TabsContent value="products" className="mt-6">
          <DataTable
            config={productsTableConfigWithHandlers}
            data={products}
            loading={loadingProducts}
            error={errorProducts}
            onRefresh={loadProducts}
            createButton={{
              label: "Novo Produto",
              onClick: productModal.openCreateModal,
              icon: <Plus className="w-4 h-4 mr-2" />,
            }}
          />
        </TabsContent>

        <TabsContent value="orders" className="mt-6">
          <DataTable
            config={ordersTableConfig}
            data={orders}
            loading={loadingOrders}
            error={errorOrders}
            onRefresh={loadOrders}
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
        onSubmit={productModal.mode === "create" ? productModal.handleCreate : productModal.handleUpdate}
        loading={productModal.loading}
      />
    </div>
  );
}
