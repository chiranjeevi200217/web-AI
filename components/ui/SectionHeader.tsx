import React from "react";

interface SectionHeaderProps {
  badge?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  className?: string;
}

export function SectionHeader({
  badge,
  title,
  subtitle,
  align = "center",
  className = "",
}: SectionHeaderProps) {
  const alignment =
    align === "center" ? "items-center text-center mx-auto" : "items-start text-left";

  return (
    <div className={`flex max-w-[740px] flex-col gap-4 ${alignment} ${className}`}>
      {badge && <span className="pill-gradient-border">{badge}</span>}
      <h2 className="text-[28px] font-medium leading-[1.18] tracking-[-0.03em] text-[#111111] sm:text-[38px] lg:text-[46px] text-balance">
        {title}
      </h2>
      {subtitle && (
        <p className="max-w-[620px] text-[15px] leading-[1.55] text-[#4b5563] sm:text-[17px]">
          {subtitle}
        </p>
      )}
    </div>
  );
}
