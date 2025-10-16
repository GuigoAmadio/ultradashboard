import React from "react";
import { ImageConfig } from "../DataTable.types";
import { Package } from "lucide-react";

interface ImageCellProps {
  value: string | string[] | null | undefined;
  imageConfig?: ImageConfig;
  className?: string;
}

export function ImageCell({
  value,
  imageConfig = {},
  className = "",
}: ImageCellProps) {
  const {
    fallbackIcon = <Package className="w-8 h-8 text-gray-400" />,
    className: configClassName = "w-16 h-16",
    rounded = true,
    multiple = false,
  } = imageConfig;

  const roundedClass = rounded ? "rounded-lg" : "";

  // Se não tem valor
  if (!value) {
    return (
      <div
        className={`flex items-center justify-center bg-gray-100 ${configClassName} ${roundedClass} ${className}`}
      >
        {fallbackIcon}
      </div>
    );
  }

  // Se é múltiplas imagens
  if (multiple && Array.isArray(value)) {
    if (value.length === 0) {
      return (
        <div
          className={`flex items-center justify-center bg-gray-100 ${configClassName} ${roundedClass} ${className}`}
        >
          {fallbackIcon}
        </div>
      );
    }

    return (
      <div className="flex gap-2">
        {value.slice(0, 3).map((img, idx) => (
          <img
            key={idx}
            src={img}
            alt={`Image ${idx + 1}`}
            className={`object-cover ${configClassName} ${roundedClass} ${className}`}
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = "none";
            }}
          />
        ))}
        {value.length > 3 && (
          <div
            className={`flex items-center justify-center bg-gray-100 ${configClassName} ${roundedClass} text-sm text-gray-600`}
          >
            +{value.length - 3}
          </div>
        )}
      </div>
    );
  }

  // Se é uma única imagem
  const imageUrl = Array.isArray(value) ? value[0] : value;

  return (
    <img
      src={imageUrl}
      alt="Image"
      className={`object-cover ${configClassName} ${roundedClass} ${className}`}
      onError={(e) => {
        const target = e.target as HTMLImageElement;
        target.style.display = "none";
        const fallback = document.createElement("div");
        fallback.className = `flex items-center justify-center bg-gray-100 ${configClassName} ${roundedClass}`;
        target.parentElement?.appendChild(fallback);
      }}
    />
  );
}
