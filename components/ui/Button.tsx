import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

interface ButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  withArrow?: boolean;
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  external?: boolean;
}

export function Button({
  children,
  href,
  onClick,
  variant = "primary",
  size = "md",
  withArrow = false,
  className = "",
  type = "button",
  disabled = false,
  external = false,
}: ButtonProps) {
  const sizeClasses =
    size === "sm"
      ? "px-4 py-2 text-[14px]"
      : size === "lg"
        ? "px-6 py-3.5 text-[15px]"
        : "px-5 py-3 text-[15px]";

  const baseClasses =
    variant === "primary"
      ? `btn-agency-primary ${sizeClasses}`
      : variant === "outline"
        ? `inline-flex items-center justify-center gap-2 rounded-lg border border-[#c5c9d4] bg-white font-medium text-[#111111] transition-all hover:border-[#081439]/40 hover:bg-[#f8f9fc] ${sizeClasses}`
        : `inline-flex items-center justify-center gap-2 rounded-lg font-medium text-[#111111] transition-colors hover:text-[#5b6cf9] ${sizeClasses}`;

  const content = (
    <>
      <span>{children}</span>
      {withArrow && <ArrowRight className="h-4 w-4 shrink-0" />}
    </>
  );

  if (href) {
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className={`${baseClasses} ${className}`}
        >
          {content}
        </a>
      );
    }
    return (
      <Link href={href} className={`${baseClasses} ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseClasses} disabled:cursor-not-allowed disabled:opacity-60 ${className}`}
    >
      {content}
    </button>
  );
}
