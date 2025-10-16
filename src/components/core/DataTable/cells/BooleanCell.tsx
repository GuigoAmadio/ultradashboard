import React from "react";
import { CheckCircle, XCircle } from "lucide-react";

interface BooleanCellProps {
  value: boolean | null | undefined;
  trueLabel?: string;
  falseLabel?: string;
  align?: "left" | "center" | "right";
  className?: string;
}

export function BooleanCell({
  value,
  trueLabel = "Sim",
  falseLabel = "Não",
  align = "center",
  className = "",
}: BooleanCellProps) {
  const alignClass = {
    left: "justify-start",
    center: "justify-center",
    right: "justify-end",
  }[align];

  if (value === null || value === undefined) {
    return <div className={`flex ${alignClass} ${className}`}>-</div>;
  }

  return (
    <div className={`flex items-center gap-2 ${alignClass} ${className}`}>
      {value ? (
        <>
          <CheckCircle className="w-4 h-4 text-green-600" />
          <span className="text-green-600">{trueLabel}</span>
        </>
      ) : (
        <>
          <XCircle className="w-4 h-4 text-red-600" />
          <span className="text-red-600">{falseLabel}</span>
        </>
      )}
    </div>
  );
}
