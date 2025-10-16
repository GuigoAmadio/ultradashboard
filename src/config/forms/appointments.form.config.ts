import { FormConfig, ModalConfig } from "@/components/core/DynamicForm";
import { z } from "zod";

// Schema de validação Zod
export const appointmentSchema = z.object({
  userId: z.string().min(1, "Selecione um cliente"),
  employeeId: z.string().min(1, "Selecione um profissional"),
  serviceId: z.string().optional(),
  date: z.string().min(1, "Selecione uma data"),
  startTime: z.string().min(1, "Informe o horário de início"),
  endTime: z.string().min(1, "Informe o horário de término"),
  notes: z.string().optional(),
});

export type AppointmentFormData = z.infer<typeof appointmentSchema>;

// Configuração do formulário
export const appointmentFormConfig: FormConfig = {
  fields: [
    {
      name: "userId",
      type: "select",
      label: "Cliente",
      placeholder: "Selecione o cliente",
      required: true,
      width: "half",
      options: async () => {
        // TODO: Buscar usuários do backend
        return [
          { value: "user1", label: "João Silva" },
          { value: "user2", label: "Maria Santos" },
        ];
      },
    },
    {
      name: "employeeId",
      type: "select",
      label: "Profissional",
      placeholder: "Selecione o profissional",
      required: true,
      width: "half",
      options: async () => {
        // TODO: Buscar funcionários do backend
        return [
          { value: "emp1", label: "Dr. Carlos" },
          { value: "emp2", label: "Dra. Ana" },
        ];
      },
    },
    {
      name: "date",
      type: "date",
      label: "Data",
      required: true,
      width: "full",
    },
    {
      name: "startTime",
      type: "time",
      label: "Horário de Início",
      required: true,
      width: "half",
    },
    {
      name: "endTime",
      type: "time",
      label: "Horário de Término",
      required: true,
      width: "half",
    },
    {
      name: "serviceId",
      type: "select",
      label: "Serviço",
      placeholder: "Selecione um serviço (opcional)",
      width: "full",
      options: async () => {
        // TODO: Buscar serviços do backend
        return [
          { value: "", label: "Nenhum serviço específico" },
          { value: "srv1", label: "Consulta" },
          { value: "srv2", label: "Retorno" },
        ];
      },
    },
    {
      name: "notes",
      type: "textarea",
      label: "Observações",
      placeholder: "Adicione observações sobre o agendamento",
      width: "full",
    },
  ],
  schema: appointmentSchema,
  layout: "grid",
  columns: 2,
  validateOnBlur: true,
};

// Configuração do modal
export const appointmentModalConfig: ModalConfig = {
  title: "Agendamento",
  createTitle: "Novo Agendamento",
  editTitle: "Editar Agendamento",
  description: "Agende uma consulta ou reunião",
  formConfig: appointmentFormConfig,
  size: "lg",
  submitText: "Confirmar Agendamento",
  cancelText: "Cancelar",
};

