"use client";

import React from "react";

type ButtonProps = {
  children: React.ReactNode;
  type?: "primary" | "secondary" | "danger";
  onClick?: () => void;
  disabled?: boolean;
  buttonType?: "button" | "submit" | "reset";
};

export default function Button({
  children,
  type = "primary",
  onClick,
  disabled = false,
  buttonType = "button",
}: ButtonProps) {
  const base =
    "px-4 py-2 rounded-lg font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed";

  const styles = {
    primary: "bg-brand text-white hover:bg-brand-dark",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
    danger: "bg-red-600 text-white hover:bg-red-700",
  };

  return (
    <button
      type={buttonType}
      onClick={onClick}
      disabled={disabled}
      className={`${base} ${styles[type]}`}
    >
      {children}
    </button>
  );
}