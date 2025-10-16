import React from "react";
import { UseFormReturn } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { FieldConfig } from "../DynamicForm.types";

interface CheckboxInputProps {
  field: FieldConfig;
  form: UseFormReturn<any>;
}

export function CheckboxInput({ field, form }: CheckboxInputProps) {
  const {
    register,
    formState: { errors },
  } = form;

  const error = errors[field.name]?.message as string | undefined;

  return (
    <div className="space-y-2">
      <div className="flex items-center gap-2">
        <input
          id={field.name}
          type="checkbox"
          disabled={field.disabled}
          className="w-4 h-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500"
          {...register(field.name)}
        />
        <Label htmlFor={field.name} className="cursor-pointer">
          {field.label}
        </Label>
      </div>
      {field.description && (
        <p className="text-sm text-gray-500 ml-6">{field.description}</p>
      )}
      {error && <p className="text-sm text-red-600 ml-6">{error}</p>}
    </div>
  );
}

