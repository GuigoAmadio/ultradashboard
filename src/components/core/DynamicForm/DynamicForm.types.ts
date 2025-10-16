import { ReactNode } from "react";
import { type ZodType } from "zod";
import { UseFormReturn } from "react-hook-form";

// ============================================
// FIELD TYPES
// ============================================

export type FieldType =
  | "text"
  | "email"
  | "password"
  | "number"
  | "currency"
  | "select"
  | "multiselect"
  | "date"
  | "datetime"
  | "time"
  | "textarea"
  | "file"
  | "checkbox"
  | "switch"
  | "radio"
  | "custom";

// ============================================
// FIELD OPTION
// ============================================

export interface FieldOption {
  value: any;
  label: string;
  icon?: ReactNode;
  disabled?: boolean;
}

// ============================================
// FILE CONFIG
// ============================================

export interface FileConfig {
  accept?: string; // ex: "image/*", ".pdf,.doc"
  maxSize?: number; // em bytes
  maxFiles?: number;
  multiple?: boolean;
  preview?: boolean;
}

// ============================================
// FIELD CONFIGURATION
// ============================================

export interface FieldConfig {
  name: string;
  type: FieldType;
  label: string;
  placeholder?: string;
  defaultValue?: any;

  // Validação e requisitos
  required?: boolean;
  disabled?: boolean;
  readOnly?: boolean;

  // Opções (para select, radio, etc)
  options?: FieldOption[] | (() => Promise<FieldOption[]>);

  // File upload
  fileConfig?: FileConfig;

  // Máscaras e formatação
  mask?: string;
  format?: (value: any) => any;
  parse?: (value: any) => any;

  // Layout
  width?: "full" | "half" | "third" | "quarter";
  order?: number;
  hidden?: boolean;

  // Condicionais
  condition?: (values: any) => boolean; // Mostrar campo condicionalmente

  // Descrição e ajuda
  description?: string;
  helpText?: ReactNode;

  // Customização
  className?: string;
  renderCustom?: (form: UseFormReturn<any>) => ReactNode;

  // Relacionamentos
  dependsOn?: string[]; // Campos que este campo depende
  onChange?: (value: any, form: UseFormReturn<any>) => void;

  // Validação customizada (além do Zod)
  validate?: (value: any) => string | boolean;
}

// ============================================
// FORM LAYOUT
// ============================================

export type FormLayout = "vertical" | "horizontal" | "grid";

export interface FormSection {
  title?: string;
  description?: string;
  fields: string[]; // Array de field names
  columns?: number; // Para layout grid
  collapsed?: boolean;
}

// ============================================
// FORM CONFIGURATION
// ============================================

export interface FormConfig {
  // Campos do formulário
  fields: FieldConfig[];

  // Schema de validação Zod
  schema?: ZodType<any, any, any>;

  // Layout
  layout?: FormLayout;
  sections?: FormSection[];
  columns?: number; // Número de colunas no grid

  // Comportamento
  resetOnSubmit?: boolean;
  validateOnChange?: boolean;
  validateOnBlur?: boolean;

  // Callbacks
  onSubmit?: (data: any) => void | Promise<void>;
  onChange?: (data: any) => void;

  // Customização
  className?: string;
  submitButtonText?: string;
  cancelButtonText?: string;
  showButtons?: boolean;
}

// ============================================
// DYNAMIC FORM PROPS
// ============================================

export interface DynamicFormProps {
  config: FormConfig;
  initialValues?: Record<string, any>;
  mode?: "create" | "edit";
  onSubmit: (data: any) => void | Promise<void>;
  onCancel?: () => void;
  loading?: boolean;
  submitButtonText?: string;
  cancelButtonText?: string;
  className?: string;
}

// ============================================
// MODAL CONFIGURATION
// ============================================

export interface ModalConfig {
  title: string;
  description?: string;
  formConfig: FormConfig;
  size?: "sm" | "md" | "lg" | "xl" | "full";

  // Textos customizados
  createTitle?: string;
  editTitle?: string;
  submitText?: string;
  cancelText?: string;

  // Callbacks
  onSuccess?: (data: any) => void;
  onError?: (error: any) => void;
}

// ============================================
// DYNAMIC MODAL PROPS
// ============================================

export interface DynamicModalProps {
  isOpen: boolean;
  onClose: () => void;
  config: ModalConfig;
  mode: "create" | "edit";
  initialValues?: Record<string, any>;
  onSubmit: (data: any) => Promise<void>;
  loading?: boolean;
}

// ============================================
// CRUD MODAL HOOK RETURN
// ============================================

export interface CRUDModalState<T> {
  // Estado do modal
  isOpen: boolean;
  mode: "create" | "edit";
  selectedItem: T | null;
  loading: boolean;

  // Ações
  openCreateModal: () => void;
  openEditModal: (item: T) => void;
  closeModal: () => void;

  // CRUD operations
  handleCreate: (data: any) => Promise<void>;
  handleUpdate: (data: any) => Promise<void>;
  handleDelete: (item: T) => Promise<void>;
}
