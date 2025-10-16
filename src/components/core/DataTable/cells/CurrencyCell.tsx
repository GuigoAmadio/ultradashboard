import React from "react";

interface CurrencyCellProps {
  value: number | null | undefined;
  currency?: "BRL" | "USD" | "EUR";
  align?: "left" | "center" | "right";
  className?: string;
}

export function CurrencyCell({
  value,
  currency = "BRL",
  align = "right",
  className = "",
}: CurrencyCellProps) {
  const alignClass = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  }[align];

  if (value === null || value === undefined) {
    return <div className={`${alignClass} ${className}`}>-</div>;
  }

  const formatted = value.toLocaleString("pt-BR", {
    style: "currency",
    currency: currency,
  });

  return (
    <div className={`font-medium ${alignClass} ${className}`}>{formatted}</div>
  );
}
