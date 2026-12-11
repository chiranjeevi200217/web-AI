"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, ArrowUpRight } from "lucide-react";
import { NAV_ITEMS } from "@/lib/data/site";

interface NavigationProps {
  variant: "desktop" | "mobile";
  mobileOpen?: boolean;
  onCloseMobile?: () => void;
}

export function Navigation({
  variant,
  mobileOpen = false,
  onCloseMobile,
}: NavigationProps) {
  const pathname = usePathname();
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setServicesOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setServicesOpen(false);
        onCloseMobile?.();
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onCloseMobile]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  if (variant === "desktop") {
    return (
      <nav
        aria-label="Main navigation"
        className="hidden lg:flex items-center gap-5 xl:gap-6"
      >
        {NAV_ITEMS.map((item) => {
          if (item.children) {
            return (
              <div
                key={item.label}
                ref={dropdownRef}
                className="relative"
                onMouseEnter={() => setServicesOpen(true)}
                onMouseLeave={() => setServicesOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setServicesOpen((prev) => !prev)}
                  aria-expanded={servicesOpen}
                  aria-haspopup="true"
                  className={`inline-flex items-center gap-1 py-2 text-[14px] font-medium transition-colors ${
                    isActive(item.href)
                      ? "text-[#111111]"
                      : "text-[#6b7280] hover:text-[#111111]"
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform duration-150 ${
                      servicesOpen ? "rotate-180 text-[#111111]" : ""
                    }`}
                  />
                </button>

                {servicesOpen && (
                  <div className="absolute left-1/2 top-full pt-2 -translate-x-1/2 w-[360px] z-50">
                    <div className="rounded-2xl border border-[#dde0e8] bg-white p-2 shadow-[0_14px_34px_rgba(8,20,57,0.12)]">
                      <div className="flex items-center justify-between px-3 py-2 border-b border-[#f1f2f6] mb-1">
                        <span className="text-[11px] font-semibold uppercase tracking-wider text-[#5b6cf9]">
                          Our Capabilities
                        </span>
                        <Link
                          href="/services"
                          onClick={() => setServicesOpen(false)}
                          className="inline-flex items-center gap-1 text-[12px] font-medium text-[#111111] hover:text-[#5b6cf9]"
                        >
                          All Services <ArrowUpRight className="h-3 w-3" />
                        </Link>
                      </div>
                      <div className="grid gap-0.5">
                        {item.children.map((child) => (
                          <Link
                            key={child.href}
                            href={child.href}
                            onClick={() => setServicesOpen(false)}
                            className="group rounded-xl px-3 py-2 transition-colors hover:bg-[#f1f3f8]"
                          >
                            <div className="text-[13.5px] font-medium text-[#111111] group-hover:text-[#5b6cf9]">
                              {child.label}
                            </div>
                            <div className="text-[12px] leading-snug text-[#6b7280]">
                              {child.description}
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          }

          return (
            <Link
              key={item.label}
              href={item.href}
              className={`py-2 text-[14px] font-medium whitespace-nowrap transition-colors ${
                isActive(item.href)
                  ? "text-[#111111]"
                  : "text-[#6b7280] hover:text-[#111111]"
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>
    );
  }

  if (!mobileOpen) return null;

  return (
    <nav
      aria-label="Mobile navigation"
      className="lg:hidden mt-3 rounded-2xl border border-[#dde0e8] bg-white p-4 shadow-[0_14px_32px_rgba(0,0,0,0.12)]"
    >
      <div className="flex flex-col gap-1">
        {NAV_ITEMS.map((item) => {
          if (item.children) {
            return (
              <div key={item.label} className="flex flex-col">
                <button
                  type="button"
                  onClick={() => setMobileServicesOpen((prev) => !prev)}
                  aria-expanded={mobileServicesOpen}
                  className="flex items-center justify-between rounded-xl px-3 py-2.5 text-left text-[15px] font-medium text-[#111111] hover:bg-[#f1f3f8]"
                >
                  <span>{item.label}</span>
                  <ChevronDown
                    className={`h-4 w-4 text-[#6b7280] transition-transform ${
                      mobileServicesOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {mobileServicesOpen && (
                  <div className="ml-3 mt-1 mb-2 flex flex-col gap-1 border-l border-[#dde0e8] pl-3">
                    <Link
                      href="/services"
                      onClick={onCloseMobile}
                      className="rounded-lg px-2.5 py-1.5 text-[13.5px] font-medium text-[#5b6cf9] hover:bg-[#f1f3f8]"
                    >
                      All Services Overview
                    </Link>
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={onCloseMobile}
                        className="rounded-lg px-2.5 py-1.5 text-[13.5px] text-[#4b5563] hover:bg-[#f1f3f8] hover:text-[#111111]"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          return (
            <Link
              key={item.label}
              href={item.href}
              onClick={onCloseMobile}
              className={`rounded-xl px-3 py-2.5 text-[15px] font-medium transition-colors ${
                isActive(item.href)
                  ? "bg-[#f1f3f8] text-[#111111]"
                  : "text-[#4b5563] hover:bg-[#f1f3f8] hover:text-[#111111]"
              }`}
            >
              {item.label}
            </Link>
          );
        })}

        <div className="mt-3 pt-3 border-t border-[#e8ebf0] flex flex-col gap-2">
          <Link
            href="/contact"
            onClick={onCloseMobile}
            className="btn-agency-primary w-full justify-center py-2.5 text-[14px]"
          >
            Book a Call →
          </Link>
          <Link
            href="/get-a-free-quote"
            onClick={onCloseMobile}
            className="inline-flex w-full items-center justify-center rounded-lg border border-[#c5c9d4] bg-white px-4 py-2.5 text-[14px] font-medium text-[#111111] hover:bg-[#f8f9fc]"
          >
            Get a Free Quote
          </Link>
        </div>
      </div>
    </nav>
  );
}
