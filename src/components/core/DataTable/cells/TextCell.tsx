import React from "react";

interface TextCellProps {
  value: any;
  align?: "left" | "center" | "right";
  className?: string;
}

export function TextCell({
  value,
  align = "left",
  className = "",
}: TextCellProps) {
  const alignClass = {
    left: "text-left",
    center: "text-center",
    right: "text-right",
  }[align];

  return <div className={`${alignClass} ${className}`}>{value ?? "-"}</div>;
}
