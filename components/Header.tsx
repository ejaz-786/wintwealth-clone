import React from "react";
import Image from "next/image";

interface HeaderProps {
  variant?: "dark" | "light";
}

export default function Header({ variant = "dark" }: HeaderProps) {
  const textColor = variant === "dark" ? "text-white" : "text-black";
  const buttonStyle =
    variant === "dark"
      ? "bg-black text-white border-white hover:bg-gray-900"
      : "bg-black text-white border-black hover:bg-gray-800";

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 w-full ${variant === "dark" ? "bg-black/80 backdrop-blur-md" : "bg-white/95 backdrop-blur-md"}`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-4 md:py-6 flex justify-between items-center">
        <div className="flex items-center gap-2">
        <Image
          src="/images/WintLogoDark.svg"
          alt="Wint Wealth Logo"
          width={120}
          height={28}
          className="h-6 md:h-8 w-auto"
          priority
        />
        </div>
        <button
          className={`${buttonStyle} px-4 md:px-6 py-2 md:py-3 rounded-lg border transition-all duration-300 text-sm md:text-base hover:shadow-lg hover:-translate-y-0.5`}
        >
          Get Started
        </button>
      </div>
    </header>
  );
}
