"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Menu, X } from "lucide-react";
import { Navigation } from "./Navigation";

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-3 sm:px-6 pointer-events-none">
      <div className="mx-auto max-w-[980px] pointer-events-auto">
        <div className="flex h-[68px] sm:h-[72px] items-center justify-between rounded-2xl border border-[#dde0e8]/90 bg-white/95 px-4 sm:px-6 shadow-[0_8px_18px_rgba(0,0,0,0.08)] backdrop-blur-md">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 shrink-0 group"
            onClick={() => setMobileOpen(false)}
          >
            <img
              src="/images/lasya-logo.png"
              alt="Lasya AI Tech logo"
              width={30}
              height={30}
              className="h-[30px] w-[30px] rounded-lg object-contain"
            />
            <span className="text-[16px] sm:text-[17px] font-semibold tracking-[-0.02em] text-[#111111] group-hover:text-[#081439]">
              Lasya AI Tech
            </span>
          </Link>

          {/* Center Navigation */}
          <Navigation variant="desktop" />

          {/* Right CTA + Mobile Toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-lg border border-[#c5c9d4] bg-white px-4 py-2 text-[14px] font-medium text-[#111111] transition-all hover:border-[#081439] hover:bg-[#f8f9fc]"
            >
              <span>Book a Call</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileOpen}
              className="inline-flex lg:hidden h-10 w-10 items-center justify-center rounded-xl border border-[#dde0e8] bg-white text-[#111111] transition-colors hover:bg-[#f1f3f8]"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        <Navigation
          variant="mobile"
          mobileOpen={mobileOpen}
          onCloseMobile={() => setMobileOpen(false)}
        />
      </div>
    </header>
  );
}
