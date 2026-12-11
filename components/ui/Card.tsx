import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "gradient" | "gradient-fade" | "inset";
}

export function Card({
  children,
  className = "",
  variant = "default",
}: CardProps) {
  if (variant === "gradient") {
    return (
      <div className="frame-gradient-full">
        <div className={`rounded-[16px] bg-white ${className}`}>{children}</div>
      </div>
    );
  }

  if (variant === "gradient-fade") {
    return (
      <div className="relative rounded-[18px] p-[3px] bg-gradient-to-b from-[#3b82f6]/55 via-[#cbdcec]/35 to-transparent">
        <div className={`rounded-[15px] bg-white ${className}`}>{children}</div>
      </div>
    );
  }

  if (variant === "inset") {
    return (
      <div
        className={`rounded-2xl border border-[#dde0e8] bg-[#f1f3f8] ${className}`}
      >
        {children}
      </div>
    );
  }

  return (
    <div
      className={`rounded-2xl border border-[#dde0e8] bg-white shadow-[0_2px_10px_rgba(0,0,0,0.03)] ${className}`}
    >
      {children}
    </div>
  );
}
