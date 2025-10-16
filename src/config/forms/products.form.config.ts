import { FormConfig, ModalConfig } from "@/components/core/DynamicForm";
import { z } from "zod";

// Schema de validação Zod
export const productSchema = z.object({
  name: z.string().min(3, "Nome deve ter no mínimo 3 caracteres"),
  description: z.string().optional(),
  price: z.number().positive("Preço deve ser maior que zero"),
  stock: z.number().min(0, "Estoque não pode ser negativo"),
  sku: z.string().optional(),
  categoryId: z.string().optional(),
  isActive: z.boolean().default(true),
});

export type ProductFormData = z.infer<typeof productSchema>;

// Configuração do formulário
export const productFormConfig: FormConfig = {
  fields: [
    {
      name: "name",
      type: "text",
      label: "Nome do Produto",
      placeholder: "Digite o nome do produto",
      required: true,
      width: "full",
    },
    {
      name: "description",
      type: "textarea",
      label: "Descrição",
      placeholder: "Descreva o produto",
      width: "full",
    },
    {
      name: "sku",
      type: "text",
      label: "SKU",
      placeholder: "Código do produto",
      description: "Código único de identificação",
      width: "half",
    },
    {
      name: "categoryId",
      type: "select",
      label: "Categoria",
      placeholder: "Selecione uma categoria",
      width: "half",
      options: async () => {
        // TODO: Buscar categorias do backend
        return [
          { value: "", label: "Sem categoria" },
          { value: "cat1", label: "Eletrônicos" },
          { value: "cat2", label: "Roupas" },
          { value: "cat3", label: "Alimentos" },
        ];
      },
    },
    {
      name: "price",
      type: "currency",
      label: "Preço",
      placeholder: "R$ 0,00",
      required: true,
      width: "half",
    },
    {
      name: "stock",
      type: "number",
      label: "Estoque",
      placeholder: "0",
      required: true,
      defaultValue: 0,
      width: "half",
    },
    {
      name: "isActive",
      type: "switch",
      label: "Produto Ativo",
      description: "Produto visível para clientes",
      defaultValue: true,
      width: "full",
    },
  ],
  schema: productSchema,
  layout: "grid",
  columns: 2,
  validateOnBlur: true,
};

// Configuração do modal
export const productModalConfig: ModalConfig = {
  title: "Produto",
  createTitle: "Novo Produto",
  editTitle: "Editar Produto",
  description: "Preencha os dados do produto",
  formConfig: productFormConfig,
  size: "lg",
  submitText: "Salvar Produto",
  cancelText: "Cancelar",
};

