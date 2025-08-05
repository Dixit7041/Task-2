// src/components/ui/button.js
import React from "react";

export const Button = ({ children, onClick, className = "", variant }) => {
  const baseStyle =
    "px-4 py-2 rounded text-white font-semibold transition duration-200";
  const variantStyle = {
    default: "bg-blue-600 hover:bg-blue-700",
    destructive: "bg-red-600 hover:bg-red-700",
  };

  return (
    <button
      onClick={onClick}
      className={`${baseStyle} ${variantStyle[variant] || variantStyle.default} ${className}`}
    >
      {children}
    </button>
  );
};
