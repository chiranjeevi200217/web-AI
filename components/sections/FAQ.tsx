"use client";

import React, { useState } from "react";
import { Plus, X } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FAQS } from "@/lib/data/site";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section
      id="faQ"
      className="bg-[#e9ebf0] py-20 sm:py-24 border-t border-[#dde0e8]"
    >
      <Container size="narrow">
        <SectionHeader
          badge="Frequently Asked Questions"
          title="Common queries"
        />

        <div className="mt-12 space-y-3.5">
          {FAQS.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.question}
                className="overflow-hidden rounded-xl border border-[#dde0e8] bg-white transition-shadow hover:shadow-[0_4px_14px_rgba(0,0,0,0.03)]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenIndex(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                >
                  <span className="text-[16.5px] font-medium text-[#111111]">
                    {item.question}
                  </span>
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[#4b5563]">
                    {isOpen ? (
                      <X className="h-4.5 w-4.5" />
                    ) : (
                      <Plus className="h-4.5 w-4.5" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 pt-0 text-[15px] leading-[1.6] text-[#4b5563]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
