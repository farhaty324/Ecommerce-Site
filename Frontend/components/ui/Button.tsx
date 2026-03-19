import React from "react"

interface ButtonProps {
  children: React.ReactNode
  onClick?: () => void
  variant?: "primary" | "outline" | "ghost"
  className?: string
  type?: "button" | "submit"
}

export default function Button({
  children,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
}: ButtonProps) {

  const baseStyle =
    "px-4 py-2 rounded-md text-sm font-medium transition-all duration-200"

  const variants = {
    primary:
      "bg-[#0D6EFD] text-white hover:bg-blue-700",

    outline:
      "border border-[#0D6EFD] text-[#0D6EFD] hover:bg-blue-50",

    ghost:
      "text-gray-600 hover:bg-gray-100",
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${baseStyle} ${variants[variant]} ${className}`}
    >
      {children}
    </button>
  )
}