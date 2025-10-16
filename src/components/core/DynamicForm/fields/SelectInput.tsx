import React, { useState, useEffect } from "react";
import { UseFormReturn } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { FieldConfig, FieldOption } from "../DynamicForm.types";

interface SelectInputProps {
  field: FieldConfig;
  form: UseFormReturn<any>;
}

export function SelectInput({ field, form }: SelectInputProps) {
  const {
    register,
    formState: { errors },
  } = form;

  const [options, setOptions] = useState<FieldOption[]>([]);
  const [loading, setLoading] = useState(false);

  const error = errors[field.name]?.message as string | undefined;

  useEffect(() => {
    const loadOptions = async () => {
      if (typeof field.options === "function") {
        setLoading(true);
        try {
          const opts = await field.options();
          setOptions(opts);
        } catch (err) {
          console.error("Error loading options:", err);
        } finally {
          setLoading(false);
        }
      } else if (Array.isArray(field.options)) {
        setOptions(field.options);
      }
    };

    loadOptions();
  }, [field.options]);

  return (
    <div className="space-y-2">
      <Label htmlFor={field.name}>
        {field.label}
        {field.required && <span className="text-red-500 ml-1">*</span>}
      </Label>
      <select
        id={field.name}
        disabled={field.disabled || loading}
        className={`w-full px-3 py-2 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 ${
          error ? "border-red-500" : "border-gray-300"
        } ${field.className || ""}`}
        {...register(field.name)}
      >
        {!field.required && <option value="">Selecione...</option>}
        {options.map((option, idx) => (
          <option
            key={idx}
            value={String(option.value)}
            disabled={option.disabled}
          >
            {option.label}
          </option>
        ))}
      </select>
      {field.description && (
        <p className="text-sm text-gray-500">{field.description}</p>
      )}
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

