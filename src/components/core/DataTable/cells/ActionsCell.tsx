import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { ActionButton } from "../DataTable.types";
import { MoreHorizontal } from "lucide-react";

interface ActionsCellProps<T> {
  row: T;
  actions: ActionButton<T>[];
  className?: string;
}

export function ActionsCell<T>({
  row,
  actions,
  className = "",
}: ActionsCellProps<T>) {
  const [loading, setLoading] = useState<string | null>(null);

  // Filtrar ações baseado em condições
  const visibleActions = actions.filter(
    (action) => !action.condition || action.condition(row)
  );

  if (visibleActions.length === 0) {
    return <div className={className}>-</div>;
  }

  const handleAction = async (action: ActionButton<T>) => {
    // Se tem mensagem de confirmação
    if (action.confirmMessage) {
      if (!window.confirm(action.confirmMessage)) {
        return;
      }
    }

    try {
      setLoading(action.label);
      await action.onClick(row);
    } catch (error) {
      console.error("Error executing action:", error);
    } finally {
      setLoading(null);
    }
  };

  // Se tem poucas ações, mostrar todas
  if (visibleActions.length <= 2) {
    return (
      <div className={`flex items-center gap-2 ${className}`}>
        {visibleActions.map((action, idx) => (
          <Button
            key={idx}
            variant={action.variant || "outline"}
            size="sm"
            onClick={() => handleAction(action)}
            disabled={loading === action.label}
            className={action.className || action.color}
            title={action.label}
          >
            {action.icon}
            <span className="ml-1 hidden sm:inline">{action.label}</span>
          </Button>
        ))}
      </div>
    );
  }

  // Se tem muitas ações, usar dropdown
  return (
    <div className={`flex items-center justify-end ${className}`}>
      <div className="relative group">
        <Button variant="ghost" size="sm">
          <MoreHorizontal className="w-4 h-4" />
        </Button>
        <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border hidden group-hover:block z-10">
          <div className="py-1">
            {visibleActions.map((action, idx) => (
              <button
                key={idx}
                onClick={() => handleAction(action)}
                disabled={loading === action.label}
                className={`w-full flex items-center gap-2 px-4 py-2 text-sm text-left hover:bg-gray-100 ${action.color || ""}`}
              >
                {action.icon}
                {action.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
