import { FormConfig, ModalConfig } from "@/components/core/DynamicForm";
import { z } from "zod";

// Schema de validação Zod
export const userSchema = z.object({
  name: z.string().min(3, "Nome deve ter no mínimo 3 caracteres"),
  email: z.string().email("E-mail inválido"),
  password: z
    .string()
    .min(6, "Senha deve ter no mínimo 6 caracteres")
    .optional(),
  role: z.enum(["ADMIN", "EMPLOYEE", "CLIENT"]),
  isActive: z.boolean().default(true),
});

export type UserFormData = z.infer<typeof userSchema>;

// Configuração do formulário
export const userFormConfig: FormConfig = {
  fields: [
    {
      name: "name",
      type: "text",
      label: "Nome Completo",
      placeholder: "Digite o nome do usuário",
      required: true,
      width: "full",
    },
    {
      name: "email",
      type: "email",
      label: "E-mail",
      placeholder: "usuario@exemplo.com",
      required: true,
      width: "half",
    },
    {
      name: "password",
      type: "password",
      label: "Senha",
      placeholder: "Mínimo 6 caracteres",
      description: "Deixe em branco para manter a senha atual (ao editar)",
      width: "half",
    },
    {
      name: "role",
      type: "select",
      label: "Função",
      required: true,
      width: "half",
      options: [
        { value: "CLIENT", label: "Cliente" },
        { value: "EMPLOYEE", label: "Funcionário" },
        { value: "ADMIN", label: "Administrador" },
      ],
    },
    {
      name: "isActive",
      type: "switch",
      label: "Usuário Ativo",
      description: "Usuário pode acessar o sistema",
      defaultValue: true,
      width: "full",
    },
  ],
  schema: userSchema,
  layout: "grid",
  columns: 2,
  validateOnBlur: true,
};

// Configuração do modal
export const userModalConfig: ModalConfig = {
  title: "Usuário",
  createTitle: "Novo Usuário",
  editTitle: "Editar Usuário",
  description: "Gerencie os dados do usuário",
  formConfig: userFormConfig,
  size: "md",
  submitText: "Salvar Usuário",
  cancelText: "Cancelar",
};
