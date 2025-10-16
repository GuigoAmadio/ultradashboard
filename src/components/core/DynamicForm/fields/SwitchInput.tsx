import React from "react";
import { UseFormReturn } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { FieldConfig } from "../DynamicForm.types";

interface SwitchInputProps {
  field: FieldConfig;
  form: UseFormReturn<any>;
}

export function SwitchInput({ field, form }: SwitchInputProps) {
  const {
    register,
    watch,
    formState: { errors },
  } = form;

  const value = watch(field.name);
  const error = errors[field.name]?.message as string | undefined;

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <Label htmlFor={field.name} className="cursor-pointer">
          {field.label}
          {field.required && <span className="text-red-500 ml-1">*</span>}
        </Label>
        <button
          type="button"
          role="switch"
          aria-checked={value}
          onClick={() => form.setValue(field.name, !value)}
          disabled={field.disabled}
          className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
            value ? "bg-blue-600" : "bg-gray-200"
          } ${field.disabled ? "opacity-50 cursor-not-allowed" : "cursor-pointer"}`}
        >
          <span
            className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
              value ? "translate-x-6" : "translate-x-1"
            }`}
          />
        </button>
      </div>
      {field.description && (
        <p className="text-sm text-gray-500">{field.description}</p>
      )}
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

