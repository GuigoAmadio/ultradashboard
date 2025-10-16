import React, { useState } from "react";
import { UseFormReturn } from "react-hook-form";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { FieldConfig } from "../DynamicForm.types";
import { Upload, X, Image as ImageIcon } from "lucide-react";

interface FileInputProps {
  field: FieldConfig;
  form: UseFormReturn<any>;
}

export function FileInput({ field, form }: FileInputProps) {
  const {
    setValue,
    watch,
    formState: { errors },
  } = form;

  const [previews, setPreviews] = useState<string[]>([]);
  const value = watch(field.name);
  const error = errors[field.name]?.message as string | undefined;

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    
    if (!files.length) return;

    const config = field.fileConfig;
    const maxFiles = config?.maxFiles || 1;
    const selectedFiles = files.slice(0, maxFiles);

    // Gerar previews para imagens
    if (config?.preview) {
      selectedFiles.forEach((file) => {
        const reader = new FileReader();
        reader.onloadend = () => {
          setPreviews((prev) => [...prev, reader.result as string]);
        };
        reader.readAsDataURL(file);
      });
    }

    setValue(field.name, config?.multiple ? selectedFiles : selectedFiles[0], {
      shouldValidate: true,
    });
  };

  const removeFile = (index: number) => {
    const files = Array.isArray(value) ? value : [value];
    const newFiles = files.filter((_, i) => i !== index);
    setPreviews((prev) => prev.filter((_, i) => i !== index));
    setValue(field.name, field.fileConfig?.multiple ? newFiles : null);
  };

  return (
    <div className="space-y-2">
      <Label htmlFor={field.name}>
        {field.label}
        {field.required && <span className="text-red-500 ml-1">*</span>}
      </Label>

      <div className="space-y-3">
        {/* Upload Button */}
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            onClick={() => document.getElementById(field.name)?.click()}
            disabled={field.disabled}
          >
            <Upload className="w-4 h-4 mr-2" />
            {value ? "Alterar arquivo" : "Selecionar arquivo"}
          </Button>
          <input
            id={field.name}
            type="file"
            accept={field.fileConfig?.accept}
            multiple={field.fileConfig?.multiple}
            onChange={handleFileChange}
            className="hidden"
            disabled={field.disabled}
          />
        </div>

        {/* Previews */}
        {previews.length > 0 && (
          <div className="grid grid-cols-3 gap-3">
            {previews.map((preview, idx) => (
              <div key={idx} className="relative group">
                <img
                  src={preview}
                  alt={`Preview ${idx + 1}`}
                  className="w-full h-24 object-cover rounded-lg border"
                />
                <button
                  type="button"
                  onClick={() => removeFile(idx)}
                  className="absolute top-1 right-1 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="w-3 h-3" />
                </button>
              </div>
            ))}
          </div>
        )}

        {/* File info */}
        {value && !field.fileConfig?.preview && (
          <div className="text-sm text-gray-600">
            {Array.isArray(value)
              ? `${value.length} arquivo(s) selecionado(s)`
              : value.name}
          </div>
        )}
      </div>

      {field.description && (
        <p className="text-sm text-gray-500">{field.description}</p>
      )}
      {error && <p className="text-sm text-red-600">{error}</p>}
    </div>
  );
}

