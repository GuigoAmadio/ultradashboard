import React from "react";

interface NumberCellProps {
  value: number | null | undefined;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  align?: "left" | "center" | "right";
  className?: string;
}

export function NumberCell({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  align = "right",
  className = "",
}: NumberCellProps) {
  const alignClass = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  }[align];

  if (value === null || value === undefined) {
    return <div className={`${alignClass} ${className}`}>-</div>;
  }

  const formatted = value
    .toFixed(decimals)
    .replace(/\B(?=(\d{3})+(?!\d))/g, ".");

  return (
    <div className={`${alignClass} ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </div>
  );
}
