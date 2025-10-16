import React from "react";
import { UseFormReturn } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { FieldConfig } from "../DynamicForm.types";

interface CurrencyInputProps {
  field: FieldConfig;
  form: UseFormReturn<any>;
}

export function CurrencyInput({ field, form }: CurrencyInputProps) {
  const {
    register,
    formState: { errors },
    watch,
    setValue,
  } = form;

  const error = errors[field.name]?.message as string | undefined;
  const value = watch(field.name);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value.replace(/\D/g, "");
    const numValue = parseFloat(rawValue) / 100;
    setValue(field.name, numValue, { shouldValidate: true });
  };

  const displayValue = value
    ? (value as number).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      })
    : "";

  return (
    <div className="space-y-2">
      <Label htmlFor={field.name}>
        {field.label}
        {field.required && <span className="text-red-500 ml-1">*</span>}
      </Label>
      <div className="relative">
        <Input
          id={field.name}
          type="text"
          placeholder={field.placeholder || "R$ 0,00"}
          disabled={field.disabled}
          readOnly={field.readOnly}
          className={field.className}
          value={displayValue}
          onChange={handleChange}
        />
      </div>
      {field.description && (
        <p className="text-sm text-gray-500">{field.description}</p>
      )}
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

