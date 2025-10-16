import React from "react";
import { format } from "date-fns";
import { ptBR } from "date-fns/locale";

interface DateCellProps {
  value: string | Date | null | undefined;
  formatStr?: string;
  showTime?: boolean;
  align?: "left" | "center" | "right";
  className?: string;
}

export function DateCell({
  value,
  formatStr,
  showTime = false,
  align = "left",
  className = "",
}: DateCellProps) {
  const alignClass = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  }[align];

  if (!value) {
    return <div className={`${alignClass} ${className}`}>-</div>;
  }

  try {
    const date = typeof value === "string" ? new Date(value) : value;
    const defaultFormat = showTime ? "dd/MM/yyyy HH:mm" : "dd/MM/yyyy";
    const formatted = format(date, formatStr || defaultFormat, {
      locale: ptBR,
    });

    return <div className={`${alignClass} ${className}`}>{formatted}</div>;
  } catch (error) {
    return <div className={`${alignClass} ${className}`}>Data inválida</div>;
  }
}
