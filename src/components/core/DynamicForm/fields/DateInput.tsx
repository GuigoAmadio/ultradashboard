import React from "react";
import { UseFormReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FieldConfig } from "../DynamicForm.types";

interface DateInputProps {
  field: FieldConfig;
  form: UseFormReturn<any>;
}

export function DateInput({ field, form }: DateInputProps) {
  const {
    register,
    formState: { errors },
  } = form;

  const error = errors[field.name]?.message as string | undefined;

  const inputType =
    field.type === "datetime"
      ? "datetime-local"
      : field.type === "time"
        ? "time"
        : "date";

  return (
    <div className="space-y-2">
      <Label htmlFor={field.name}>
        {field.label}
        {field.required && <span className="text-red-500 ml-1">*</span>}
      </Label>
      <Input
        id={field.name}
        type={inputType}
        placeholder={field.placeholder}
        disabled={field.disabled}
        readOnly={field.readOnly}
        className={field.className}
        {...register(field.name)}
      />
      {field.description && (
        <p className="text-sm text-gray-500">{field.description}</p>
      )}
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

