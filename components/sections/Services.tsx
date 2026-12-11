"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ArrowRight,
  CheckSquare,
  Bot,
  Cpu,
  Smartphone,
  Sparkles,
} from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CORE_SERVICES, SYSTEM_TABS } from "@/lib/data/services";

export function Services() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentTab = SYSTEM_TABS[activeIndex];

  return (
    <section id="system" className="py-20 sm:py-24">
      <Container>
        <SectionHeader
          badge="Services & System"
          title="We build the full-stack applications & AI systems."
        />

        {/* 4-Column Segmented Tab Bar matching AgencyGTM */}
        <div
          role="tablist"
          aria-label="Lasya AI Tech system capabilities"
          className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {SYSTEM_TABS.map((tab, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={`relative rounded-xl p-[2px] text-left transition-all ${
                  isActive
                    ? "bg-gradient-to-r from-[#1374ff] via-[#a5c4f4] to-[#f5c240] shadow-[0_6px_18px_rgba(19,116,255,0.12)]"
                    : "bg-[#dde0e8] hover:bg-[#c5c9d4]"
                }`}
              >
                <div
                  className={`flex h-full items-center justify-center rounded-[10px] px-4 py-3.5 text-[14.5px] font-medium transition-colors ${
                    isActive
                      ? "bg-white text-[#111111]"
                      : "bg-[#f4f5f9] text-[#4b5563] hover:bg-white/90"
                  }`}
                >
                  {tab.tabLabel}
                </div>
              </button>
            );
          })}
        </div>

        {/* Large 50/50 White Rounded Split Card */}
        <div
          role="tabpanel"
          className="mt-6 rounded-[20px] border border-[#dde0e8] bg-white p-6 shadow-[0_6px_24px_rgba(0,0,0,0.03)] sm:p-10"
        >
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Step, Statement, Bullets */}
            <div className="lg:col-span-6 flex flex-col justify-between gap-8">
              <div>
                <span className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#5b6cf9]">
                  {currentTab.stepLabel}
                </span>
                <h3 className="mt-3 text-[26px] font-medium leading-[1.2] tracking-[-0.025em] text-[#111111] sm:text-[32px]">
                  {currentTab.headline}
                </h3>
              </div>

              <div className="space-y-3.5">
                {currentTab.bullets.map((bullet) => (
                  <div key={bullet} className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#5b6cf9]" />
                    <span className="text-[15px] leading-snug text-[#4b5563]">
                      {bullet}
                    </span>
                  </div>
                ))}
              </div>

              <div>
                <Link
                  href={currentTab.serviceSlug}
                  className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#5b6cf9] hover:text-[#4554e8]"
                >
                  <span>Explore service deliverables</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right Column: Gradient Backdrop + Interactive UI Card Mockup */}
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#0f6fff] via-[#7eb1f8] to-[#f4ca5c] p-6 sm:p-8 min-h-[340px] flex items-center justify-center">
                {activeIndex === 0 && (
                  <div className="w-full max-w-[360px] rounded-2xl bg-white p-5 shadow-[0_18px_40px_rgba(8,20,57,0.18)]">
                    <div className="flex items-center gap-3 pb-4 border-b border-[#f1f2f6]">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#edefff] text-[#5b6cf9]">
                        <Bot className="h-5 w-5" />
                      </div>
                      <div>
                        <div className="text-[14.5px] font-semibold text-[#111111]">
                          Operations &amp; AI Agent
                        </div>
                        <div className="text-[12px] text-[#6b7280]">
                          OpenAI · MCP · RAG · Guardrails
                        </div>
                      </div>
                    </div>
                    <div className="my-4 space-y-2.5 text-[13px] text-[#111111]">
                      {[
                        "Scope & spec agreed",
                        "Confidence threshold set",
                        "Human hand-off tested",
                      ].map((row) => (
                        <div
                          key={row}
                          className="flex items-center justify-between"
                        >
                          <span>{row}</span>
                          <CheckSquare className="h-4 w-4 text-[#16a34a]" />
                        </div>
                      ))}
                    </div>
                    <div className="mb-4 flex flex-wrap gap-1.5">
                      {["Clear scope", "Zero retention", "You own it"].map(
                        (pill) => (
                          <span
                            key={pill}
                            className="rounded-md bg-[#dcfce7] px-2 py-0.5 text-[11px] font-medium text-[#15803d]"
                          >
                            {pill}
                          </span>
                        )
                      )}
                    </div>
                    <Link
                      href="/contact"
                      className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#081439] px-4 py-2.5 text-[13px] font-medium text-white hover:bg-[#0f225c]"
                    >
                      <span>Start the build</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                )}

                {activeIndex === 1 && (
                  <div className="w-full max-w-[380px] rounded-2xl bg-white p-5 shadow-[0_18px_40px_rgba(8,20,57,0.18)]">
                    <div className="rounded-lg bg-[#f1f3f8] px-3.5 py-2.5 text-[12.5px]">
                      <div className="text-[#6b7280]">team@yourproject.com</div>
                      <div className="font-medium text-[#111111]">
                        Your latest build is ready to review
                      </div>
                    </div>
                    <p className="mt-3.5 text-[13px] leading-relaxed text-[#4b5563]">
                      Hi team, the Next.js portal, Flutter mobile app, and API
                      reports screens are live on staging. Test them and share
                      any changes.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      <span className="rounded-md bg-[#dcfce7] px-2 py-0.5 text-[11px] font-medium text-[#15803d]">
                        On staging
                      </span>
                      <span className="rounded-md bg-[#dcfce7] px-2 py-0.5 text-[11px] font-medium text-[#15803d]">
                        iOS &amp; Android
                      </span>
                    </div>
                    <Link
                      href="/services#web-development"
                      className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#081439] px-4 py-2.5 text-[13px] font-medium text-white hover:bg-[#0f225c]"
                    >
                      <span>Review Build</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                )}

                {activeIndex === 2 && (
                  <div className="w-full max-w-[380px] space-y-3">
                    {[
                      {
                        icon: Bot,
                        label: "Order status via MCP & CRM",
                        status: "Passed",
                        tone: "green",
                      },
                      {
                        icon: Cpu,
                        label: "IoT factory sensor telemetry",
                        status: "Passed",
                        tone: "green",
                      },
                      {
                        icon: Smartphone,
                        label: "High-value refund exception",
                        status: "Held for human",
                        tone: "amber",
                      },
                    ].map((step) => {
                      const Icon = step.icon;
                      return (
                        <div
                          key={step.label}
                          className="flex items-center justify-between rounded-xl bg-white px-4 py-3.5 shadow-md"
                        >
                          <div className="flex items-center gap-2.5">
                            <Icon className="h-4 w-4 text-[#5b6cf9]" />
                            <span className="text-[13px] font-medium text-[#111111]">
                              {step.label}
                            </span>
                          </div>
                          <span
                            className={`rounded-md px-2 py-0.5 text-[11px] font-medium ${
                              step.tone === "green"
                                ? "bg-[#dcfce7] text-[#15803d]"
                                : "bg-[#fef3c7] text-[#b45309]"
                            }`}
                          >
                            {step.status}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}

                {activeIndex === 3 && (
                  <div className="w-full max-w-[380px] space-y-3">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="rounded-xl bg-white p-4 shadow-md">
                        <div className="text-[24px] font-semibold text-[#111111]">
                          12d
                        </div>
                        <div className="text-[12px] text-[#6b7280]">
                          UI/UX design sprint
                        </div>
                      </div>
                      <div className="rounded-xl bg-white p-4 shadow-md">
                        <div className="text-[24px] font-semibold text-[#5b6cf9]">
                          100%
                        </div>
                        <div className="text-[12px] text-[#6b7280]">
                          Code &amp; IP yours
                        </div>
                      </div>
                    </div>
                    <div className="rounded-xl bg-white p-4 shadow-md">
                      <div className="flex items-center justify-between text-[12px] font-medium text-[#111111] mb-3">
                        <span className="inline-flex items-center gap-1.5">
                          <Sparkles className="h-3.5 w-3.5 text-[#5b6cf9]" />
                          Startup MVP Velocity
                        </span>
                        <span className="text-[#5b6cf9]">Launch Ready</span>
                      </div>
                      <div className="flex items-end gap-2.5 h-24 pt-2">
                        {[28, 42, 36, 74, 96].map((h, i) => (
                          <div
                            key={i}
                            className="flex-1 h-full flex flex-col items-center justify-end gap-1"
                          >
                            <div
                              style={{ height: `${h}%` }}
                              className={`w-full rounded-t-md ${
                                i >= 3 ? "bg-[#5b6cf9]" : "bg-[#d1d5db]"
                              }`}
                            />
                            <span className="text-[10px] text-[#6b7280]">
                              0{i + 1}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* All 7 Core Lasya AI Tech Services Strip */}
        <div className="mt-6 rounded-2xl border border-[#dde0e8] bg-white/80 p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-[13px] font-medium text-[#6b7280]">
              Core Capabilities:
            </span>
            <div className="flex flex-wrap gap-2">
              {CORE_SERVICES.map((svc) => (
                <Link
                  key={svc.id}
                  href={`/services#${svc.id}`}
                  className="rounded-lg border border-[#dde0e8] bg-[#f8f9fc] px-3 py-1.5 text-[13px] font-medium text-[#111111] transition-colors hover:border-[#5b6cf9] hover:bg-[#edefff] hover:text-[#5b6cf9]"
                >
                  {svc.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
