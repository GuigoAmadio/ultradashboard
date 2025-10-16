import React from "react";
import { Badge } from "@/components/ui/badge";
import { BadgeConfig } from "../DataTable.types";

interface BadgeCellProps {
  value: any;
  badgeConfig: BadgeConfig;
  align?: "left" | "center" | "right";
  className?: string;
}

export function BadgeCell({
  value,
  badgeConfig,
  align = "left",
  className = "",
}: BadgeCellProps) {
  const alignClass = {
    left: "justify-start",
    center: "justify-center",
    right: "justify-end",
  }[align];

  if (value === null || value === undefined) {
    return <div className={`flex ${alignClass} ${className}`}>-</div>;
  }

  // Converter valor para string para usar como chave
  const key = String(value);

  const color = badgeConfig.colorMap[key] || "bg-gray-100 text-gray-800";
  const text = badgeConfig.textMap?.[key] || value;
  const icon = badgeConfig.iconMap?.[key];

  return (
    <div className={`flex ${alignClass} ${className}`}>
      <Badge className={color}>
        <span className="flex items-center gap-1">
          {icon}
          {text}
        </span>
      </Badge>
    </div>
  );
}
