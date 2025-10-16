"use client";

import React from "react";
import { DynamicForm } from "../DynamicForm";
import { DynamicModalProps } from "../DynamicForm/DynamicForm.types";
import { X } from "lucide-react";

export function DynamicModal({
  isOpen,
  onClose,
  config,
  mode,
  initialValues,
  onSubmit,
  loading = false,
}: DynamicModalProps) {
  if (!isOpen) return null;

  const title = mode === "create" 
    ? (config.createTitle || config.title)
    : (config.editTitle || `Editar ${config.title}`);

  const sizeClasses = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
    full: "max-w-7xl",
  };

  const sizeClass = sizeClasses[config.size || "md"];

  const handleSubmit = async (data: any) => {
    try {
      await onSubmit(data);
      config.onSuccess?.(data);
      onClose();
    } catch (error) {
      console.error("Modal submit error:", error);
      config.onError?.(error);
    }
  };

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 pointer-events-none">
        <div
          className={`bg-white rounded-lg shadow-xl ${sizeClass} w-full max-h-[90vh] overflow-hidden pointer-events-auto`}
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">{title}</h2>
              {config.description && (
                <p className="text-sm text-gray-600 mt-1">
                  {config.description}
                </p>
              )}
            </div>
            <button
              onClick={onClose}
              disabled={loading}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 overflow-y-auto max-h-[calc(90vh-140px)]">
            <DynamicForm
              config={config.formConfig}
              initialValues={initialValues}
              mode={mode}
              onSubmit={handleSubmit}
              onCancel={onClose}
              loading={loading}
              submitButtonText={config.submitText}
              cancelButtonText={config.cancelText}
            />
          </div>
        </div>
      </div>
    </>
  );
}

