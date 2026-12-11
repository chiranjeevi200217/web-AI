import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { TECH_STACK_ROW_1, TECH_STACK_ROW_2 } from "@/lib/data/site";

function TechTile({
  name,
  category,
  short,
  color,
}: {
  name: string;
  category: string;
  short: string;
  color: string;
}) {
  return (
    <div className="flex h-[82px] w-[148px] shrink-0 flex-col items-center justify-center rounded-2xl border border-white/70 bg-white px-3 shadow-[0_6px_18px_rgba(8,20,57,0.08)]">
      <div className="flex items-center gap-2">
        <span
          style={{ backgroundColor: `${color}15`, color }}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-[12px] font-bold"
        >
          {short}
        </span>
        <span className="text-[14px] font-semibold text-[#111111] whitespace-nowrap">
          {name}
        </span>
      </div>
      <span className="mt-1 text-[10.5px] text-[#6b7280]">{category}</span>
    </div>
  );
}

export function TechStackSection() {
  return (
    <section id="tech-stack" className="py-20 sm:py-24 overflow-hidden">
      <Container>
        <SectionHeader
          badge="Tech Stack"
          title="Built on whichever stack suits your product."
        />
      </Container>

      {/* Full-width Soft Blue-Gold Gradient Band with Edge Fade Masks */}
      <div className="relative mx-auto mt-12 max-w-[1140px] px-4">
        <div
          className="relative overflow-hidden rounded-3xl py-8 space-y-5"
          style={{
            background:
              "linear-gradient(90deg, rgba(19,116,255,0.22) 0%, rgba(19,116,255,0.45) 28%, rgba(245,194,64,0.42) 65%, rgba(19,116,255,0.25) 100%)",
            maskImage:
              "linear-gradient(90deg, transparent 0%, #000 10%, #000 90%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(90deg, transparent 0%, #000 10%, #000 90%, transparent 100%)",
          }}
        >
          {/* Row 1 */}
          <div className="flex w-max gap-4 animate-marquee-left">
            {[...TECH_STACK_ROW_1, ...TECH_STACK_ROW_1].map((tech, idx) => (
              <TechTile key={`${tech.name}-${idx}`} {...tech} />
            ))}
          </div>

          {/* Row 2 */}
          <div className="flex w-max gap-4 animate-marquee-right">
            {[...TECH_STACK_ROW_2, ...TECH_STACK_ROW_2].map((tech, idx) => (
              <TechTile key={`${tech.name}-${idx}`} {...tech} />
            ))}
          </div>
        </div>
      </div>

      <div className="mt-10 flex justify-center">
        <Link href="/contact" className="btn-agency-primary">
          <span>Get Started</span>
          <ArrowRight className="h-4 w-4" />
        </Link>
      </div>
    </section>
  );
}
