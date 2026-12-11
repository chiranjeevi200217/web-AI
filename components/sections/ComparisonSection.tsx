import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { COMPARISON_DATA } from "@/lib/data/site";

export function ComparisonSection() {
  return (
    <section id="comparison" className="py-20 sm:py-24">
      <Container>
        <SectionHeader
          badge="Why Us?"
          title="The Difference Is in What Gets Built."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 max-w-[920px] mx-auto">
          {/* Left Card: Typical Vendors */}
          <div className="rounded-[20px] border border-[#dde0e8] bg-[#f8f9fc] p-3">
            <div className="rounded-xl border border-[#e8ebf0] bg-white px-5 py-3.5 text-center text-[17px] font-medium text-[#111111]">
              {COMPARISON_DATA.leftTitle}
            </div>
            <div className="mt-3 rounded-xl border border-[#e8ebf0] bg-white p-6 space-y-4">
              {COMPARISON_DATA.leftItems.map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <X className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#ef4444]" />
                  <span className="text-[15px] leading-snug text-[#4b5563]">
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Card: Lasya AI Tech (Blue-to-Gold Gradient Outer Frame) */}
          <div className="frame-gradient-full shadow-[0_14px_34px_rgba(19,116,255,0.12)]">
            <div className="rounded-[16px] bg-transparent">
              <div className="rounded-xl bg-white px-5 py-3.5 text-center text-[17px] font-semibold">
                <span className="bg-gradient-to-r from-[#5b6cf9] via-[#1374ff] to-[#d97706] bg-clip-text text-transparent">
                  {COMPARISON_DATA.rightTitle}
                </span>
              </div>
              <div className="mt-3 rounded-xl bg-white p-6 space-y-4">
                {COMPARISON_DATA.rightItems.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-[#5b6cf9]" />
                    <span className="text-[15px] leading-snug text-[#111111]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex justify-center">
          <Link href="/contact" className="btn-agency-primary">
            <span>Get Started</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
