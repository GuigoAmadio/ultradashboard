"use client";

import React, { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { DynamicFormProps, FieldConfig } from "./DynamicForm.types";
import {
  TextInput,
  NumberInput,
  CurrencyInput,
  SelectInput,
  DateInput,
  TextAreaInput,
  CheckboxInput,
  SwitchInput,
  FileInput,
} from "./fields";
import { Button } from "@/components/ui/button";
import { Loader2 } from "lucide-react";

export function DynamicForm({
  config,
  initialValues = {},
  mode = "create",
  onSubmit,
  onCancel,
  loading = false,
  submitButtonText,
  cancelButtonText,
  className = "",
}: DynamicFormProps) {
  
  // Configurar default values
  const defaultValues = useMemo(() => {
    const defaults: Record<string, any> = {};
    config.fields.forEach((field) => {
      if (initialValues[field.name] !== undefined) {
        defaults[field.name] = initialValues[field.name];
      } else if (field.defaultValue !== undefined) {
        defaults[field.name] = field.defaultValue;
      }
    });
    return defaults;
  }, [config.fields, initialValues]);

  // React Hook Form
  const form = useForm({
    defaultValues,
    resolver: config.schema ? zodResolver(config.schema) : undefined,
    mode: config.validateOnChange
      ? "onChange"
      : config.validateOnBlur
        ? "onBlur"
        : "onSubmit",
  });

  const { handleSubmit, formState, watch } = form;
  const allValues = watch();

  // Organizar campos por seções
  const sections = useMemo(() => {
    if (config.sections) {
      return config.sections;
    }
    
    // Sem seções, criar uma seção padrão
    return [
      {
        fields: config.fields.map((f) => f.name),
        columns: config.columns || 1,
      },
    ];
  }, [config]);

  // Filtrar campos visíveis baseado em condições
  const getVisibleFields = (fieldNames: string[]) => {
    return config.fields.filter((field) => {
      if (!fieldNames.includes(field.name)) return false;
      if (field.hidden) return false;
      if (field.condition && !field.condition(allValues)) return false;
      return true;
    });
  };

  // Renderizar campo
  const renderField = (field: FieldConfig) => {
    // Custom render
    if (field.renderCustom) {
      return (
        <div key={field.name} className={getFieldWidth(field)}>
          {field.renderCustom(form)}
        </div>
      );
    }

    const fieldProps = { field, form };

    let FieldComponent;
    switch (field.type) {
      case "text":
      case "email":
      case "password":
        FieldComponent = <TextInput {...fieldProps} />;
        break;
      case "number":
        FieldComponent = <NumberInput {...fieldProps} />;
        break;
      case "currency":
        FieldComponent = <CurrencyInput {...fieldProps} />;
        break;
      case "select":
        FieldComponent = <SelectInput {...fieldProps} />;
        break;
      case "date":
      case "datetime":
      case "time":
        FieldComponent = <DateInput {...fieldProps} />;
        break;
      case "textarea":
        FieldComponent = <TextAreaInput {...fieldProps} />;
        break;
      case "checkbox":
        FieldComponent = <CheckboxInput {...fieldProps} />;
        break;
      case "switch":
        FieldComponent = <SwitchInput {...fieldProps} />;
        break;
      case "file":
        FieldComponent = <FileInput {...fieldProps} />;
        break;
      default:
        FieldComponent = <TextInput {...fieldProps} />;
    }

    return (
      <div key={field.name} className={getFieldWidth(field)}>
        {FieldComponent}
      </div>
    );
  };

  // Calcular largura do campo
  const getFieldWidth = (field: FieldConfig) => {
    if (!field.width) return "";
    
    const widthMap = {
      full: "col-span-full",
      half: "col-span-6",
      third: "col-span-4",
      quarter: "col-span-3",
    };
    
    return widthMap[field.width] || "";
  };

  // Submit handler
  const onFormSubmit = async (data: any) => {
    try {
      await onSubmit(data);
      if (config.resetOnSubmit) {
        form.reset();
      }
    } catch (error) {
      console.error("Form submission error:", error);
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onFormSubmit)}
      className={`space-y-6 ${className}`}
    >
      {/* Renderizar seções */}
      {sections.map((section, sectionIdx) => {
        const visibleFields = getVisibleFields(section.fields);
        if (visibleFields.length === 0) return null;

        return (
          <div key={sectionIdx} className="space-y-4">
            {/* Section header */}
            {section.title && (
              <div className="border-b pb-2">
                <h3 className="text-lg font-semibold text-gray-900">
                  {section.title}
                </h3>
                {section.description && (
                  <p className="text-sm text-gray-600 mt-1">
                    {section.description}
                  </p>
                )}
              </div>
            )}

            {/* Fields */}
            <div
              className={`grid gap-4 ${
                section.columns
                  ? `grid-cols-${section.columns}`
                  : config.layout === "grid"
                    ? `grid-cols-${config.columns || 2}`
                    : "grid-cols-1"
              }`}
            >
              {visibleFields.map(renderField)}
            </div>
          </div>
        );
      })}

      {/* Buttons */}
      {config.showButtons !== false && (
        <div className="flex items-center justify-end gap-3 pt-4 border-t">
          {onCancel && (
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              disabled={loading}
            >
              {cancelButtonText || config.cancelButtonText || "Cancelar"}
            </Button>
          )}
          <Button type="submit" disabled={loading || formState.isSubmitting}>
            {loading || formState.isSubmitting ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Salvando...
              </>
            ) : (
              submitButtonText ||
              config.submitButtonText ||
              (mode === "create" ? "Criar" : "Salvar")
            )}
          </Button>
        </div>
      )}
    </form>
  );
}

