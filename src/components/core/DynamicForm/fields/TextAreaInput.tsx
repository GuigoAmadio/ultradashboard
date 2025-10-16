import React from "react";
import { UseFormReturn } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { FieldConfig } from "../DynamicForm.types";

interface TextAreaInputProps {
  field: FieldConfig;
  form: UseFormReturn<any>;
}

export function TextAreaInput({ field, form }: TextAreaInputProps) {
  const {
    register,
    formState: { errors },
  } = form;

  const error = errors[field.name]?.message as string | undefined;

  return (
    <div className="space-y-2">
      <Label htmlFor={field.name}>
        {field.label}
        {field.required && <span className="text-red-500 ml-1">*</span>}
      </Label>
      <textarea
        id={field.name}
        placeholder={field.placeholder}
        disabled={field.disabled}
        readOnly={field.readOnly}
        rows={4}
        className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 resize-y ${
          error ? "border-red-500" : "border-gray-300"
        } ${field.className || ""}`}
        {...register(field.name)}
      />
      {field.description && (
        <p className="text-sm text-gray-500">{field.description}</p>
      )}
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

