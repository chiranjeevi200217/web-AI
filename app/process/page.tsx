import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Process } from "@/components/sections/Process";
import { ProblemsSection } from "@/components/sections/ProblemsSection";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { FAQ } from "@/components/sections/FAQ";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "Our Process | Lasya AI Tech",
  description:
    "Live in 21 days, not 21 weeks. A fixed four-stage build with a working agent at the end of week two.",
};

export default function ProcessPage() {
  const weeks = [
    {
      id: "survey",
      code: "Week 0 · Survey",
      title: "Measure the manual workload before writing code.",
      body: "We audit your repetitive tasks, hand-offs, edge cases, and data access requirements so we know exactly what is worth automating or building first.",
      pills: ["As-is process map", "Volume & cost baseline", "Risk & guardrail notes"],
    },
    {
      id: "draft",
      code: "Week 1 · Draft",
      title: "Agent spec, data access and guardrails agreed in writing.",
      body: "No vague retainers. You receive a plain-language specification sheet, interface wireframes, hand-off thresholds, and a fixed quote.",
      pills: ["Fixed quote", "Spec sheet (Agreed in writing)", "UI/UX wireframes"],
    },
    {
      id: "build",
      code: "Week 2 · Build",
      title: "Built in your stack and tested on 200+ real cases.",
      body: "We connect tools via API and MCP, implement reasoning, memory, and human approval layers, and replay real historical cases before go-live.",
      pills: ["01 Interface", "02 Reasoning", "03 Memory", "04 Tools", "Test report"],
    },
    {
      id: "commission",
      code: "Week 3 · Commission",
      title: "Go-live, team training and a 30-day tuning window.",
      body: "Your software goes live with a real-time monitoring dashboard and full runbook. You only sign off when the numbers hold.",
      pills: ["Live agents & apps", "Monitoring dashboard", "30-day tuning window"],
    },
  ];

  return (
    <>
      <section className="bg-brick-grid pt-[134px] pb-16 sm:pt-[152px] sm:pb-20 border-b border-[#dde0e8]">
        <Container>
          <div className="mx-auto max-w-[760px] text-center">
            <span className="pill-gradient-border mb-5">Our Process</span>
            <h1 className="text-[34px] font-medium leading-[1.15] tracking-[-0.035em] text-[#111111] sm:text-[50px] lg:text-[58px] text-balance">
              Live in 21 days, not 21 weeks.
            </h1>
            <p className="mt-5 text-[16px] leading-[1.6] text-[#4b5563] sm:text-[18px]">
              A fixed four-stage build. You see a working agent or staging build
              at the end of week two, and you only sign off when the numbers
              hold.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-agency-primary">
                <span>Book a Call</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#timeline"
                className="inline-flex items-center gap-2 rounded-lg border border-[#c5c9d4] bg-white px-5 py-3 text-[15px] font-medium text-[#111111] hover:bg-[#f8f9fc]"
              >
                <span>See the Timeline</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Container>
      </section>

      <ProblemsSection />

      {/* 4-Week Detailed Breakdown */}
      <section id="timeline" className="py-20 bg-[#e9ebf0] border-b border-[#dde0e8]">
        <Container>
          <SectionHeader
            badge="Four-Stage Delivery"
            title="From discovery to live production in four clear stages."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {weeks.map((wk) => (
              <div
                key={wk.id}
                id={wk.id}
                className="rounded-2xl border border-[#dde0e8] bg-white p-6 sm:p-8 flex flex-col justify-between"
              >
                <div>
                  <span className="text-[12.5px] font-semibold uppercase tracking-wider text-[#5b6cf9]">
                    {wk.code}
                  </span>
                  <h3 className="mt-2 text-[22px] font-medium tracking-tight text-[#111111]">
                    {wk.title}
                  </h3>
                  <p className="mt-3 text-[15px] leading-[1.6] text-[#4b5563]">
                    {wk.body}
                  </p>
                </div>
                <div className="mt-6 flex flex-wrap gap-2 pt-4 border-t border-[#f1f2f6]">
                  {wk.pills.map((p) => (
                    <span
                      key={p}
                      className="rounded-lg border border-[#dde0e8] bg-[#f8f9fc] px-3 py-1 text-[12.5px] font-medium text-[#111111]"
                    >
                      {p}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* 24-Hour AI Agent Track */}
          <div className="mt-10 frame-gradient-full">
            <div className="rounded-[16px] bg-white p-6 sm:p-10">
              <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6">
                <div>
                  <span className="pill-gradient-border mb-3">
                    AI agents · 24-hour build
                  </span>
                  <h3 className="text-[26px] font-medium tracking-tight text-[#111111]">
                    A working AI agent in a single day.
                  </h3>
                  <p className="mt-2 max-w-[560px] text-[15px] text-[#4b5563]">
                    For focused single-job workflows, we scope, build, test, and
                    deploy a working human-in-the-loop agent in 24 hours—with full
                    ownership handed to you.
                  </p>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 shrink-0">
                  {[
                    { hrs: "Hour 0–2", label: "Scope" },
                    { hrs: "Hour 2–10", label: "Build" },
                    { hrs: "Hour 10–18", label: "Test" },
                    { hrs: "Hour 18–24", label: "Go live" },
                  ].map((slot) => (
                    <div
                      key={slot.hrs}
                      className="rounded-xl border border-[#dde0e8] bg-[#f8f9fc] p-3.5 text-center"
                    >
                      <div className="text-[12px] font-semibold text-[#5b6cf9]">
                        {slot.hrs}
                      </div>
                      <div className="mt-1 text-[14px] font-medium text-[#111111]">
                        {slot.label}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Process />
      <TechStackSection />
      <FAQ />
      <ContactCTA />
    </>
  );
}
