import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  Play,
  AlertTriangle,
  CheckCircle2,
  ShieldCheck,
  Bot,
  Cpu,
  Smartphone,
  Globe,
  Layers,
} from "lucide-react";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-brick-grid pt-[126px] pb-16 sm:pt-[144px] sm:pb-20 border-b border-[#dde0e8]"
    >
      {/* Ambient left-blue and right-amber glows matching AgencyGTM */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-[420px] w-[480px] rounded-full bg-[#1374ff]/25 blur-[95px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-[420px] w-[480px] rounded-full bg-[#f5c240]/30 blur-[95px]"
      />

      <div className="relative z-10 mx-auto max-w-[1180px] px-4 sm:px-6 lg:px-8">
        {/* Centered Hero Header Copy */}
        <div className="mx-auto flex max-w-[740px] flex-col items-center text-center">
          <span className="pill-gradient-border mb-5">
            AI · Web · Mobile · IoT
          </span>

          <h1 className="text-[34px] font-medium leading-[1.15] tracking-[-0.035em] text-[#111111] sm:text-[50px] lg:text-[64px] text-balance">
            AI agents, mobile apps &amp; web apps we deliver.
          </h1>

          <p className="mt-5 max-w-[600px] text-[15.5px] leading-[1.55] text-[#4b5563] sm:text-[17.5px]">
            Lasya AI Tech designs and builds AI agents, mobile apps, web apps,
            AI/ML, IoT and custom software on any stack, delivered by one senior
            team from Hyderabad.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/contact" className="btn-agency-primary">
              <span>Get Started</span>
              <ArrowRight className="h-4 w-4" />
            </Link>

            <Link
              href="/#system"
              className="inline-flex items-center gap-2 rounded-lg px-4 py-3 text-[15px] font-medium text-[#111111] transition-colors hover:text-[#5b6cf9]"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>Our Process</span>
            </Link>
          </div>
        </div>

        {/* Lower 5-Card Split Showcase with Center Frosted Divider */}
        <div className="relative mt-14 sm:mt-16">
          {/* Center vertical divider + emblem (desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-0 bottom-0 z-20 hidden lg:flex -translate-x-1/2 flex-col items-center justify-center"
          >
            <div className="h-full w-[3px] rounded-full bg-gradient-to-b from-[#cbdcec]/60 via-[#5b6cf9] to-[#60a5fa]/70" />
            <div className="absolute flex h-12 w-12 items-center justify-center rounded-full border-2 border-white bg-gradient-to-br from-[#3b82f6] via-[#cbdcec] to-[#f5c240] shadow-[0_6px_20px_rgba(19,116,255,0.3)]">
              <img
                src="/images/lasya-logo.png"
                alt="Lasya AI Tech mark"
                width={26}
                height={26}
                className="h-6 w-6 rounded-full object-contain bg-white/90 p-0.5"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5 items-stretch">
            {/* Card 1: Fragmented state (faded edge) */}
            <div className="hidden lg:flex flex-col justify-between rounded-2xl border border-[#dde0e8] bg-white/80 p-5 shadow-sm backdrop-blur-sm opacity-75">
              <div className="flex items-center justify-between text-[12px] text-[#6b7280]">
                <span className="font-medium text-[#111111]">Siloed Tools</span>
                <span className="rounded bg-[#f1f3f8] px-2 py-0.5 text-[11px]">
                  Manual
                </span>
              </div>
              <div className="my-4 flex flex-col items-center gap-2 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#e5e7eb] text-[#6b7280]">
                  <Layers className="h-5 w-5" />
                </div>
                <p className="text-[12.5px] text-[#6b7280]">
                  Copy-pasting between CRM, spreadsheets &amp; inbox
                </p>
              </div>
              <div className="flex flex-wrap gap-1.5">
                <span className="inline-flex items-center gap-1 rounded-md bg-[#fee2e2] px-2 py-1 text-[11px] font-medium text-[#dc2626]">
                  <AlertTriangle className="h-3 w-3" /> No owner
                </span>
                <span className="inline-flex items-center gap-1 rounded-md bg-[#fee2e2] px-2 py-1 text-[11px] font-medium text-[#dc2626]">
                  <AlertTriangle className="h-3 w-3" /> No audit
                </span>
              </div>
            </div>

            {/* Card 2: Manual Work bottleneck */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#dde0e8] bg-white/95 p-5 shadow-[0_6px_20px_rgba(0,0,0,0.04)] backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-[#f1f2f6] pb-3">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#f1f3f8] text-[12px] font-semibold text-[#111111]">
                    OP
                  </div>
                  <span className="text-[13px] font-medium text-[#111111]">
                    Operations Lead
                  </span>
                </div>
                <CheckCircle2 className="h-4 w-4 text-[#9ca3af]" />
              </div>

              <div className="my-3 rounded-xl bg-[#fee2e2]/65 p-3 text-[12.5px] leading-relaxed text-[#4b5563]">
                “Hi, I sent this last week. Has anyone checked the order and
                updated the CRM yet?”
              </div>

              <div className="space-y-1.5 text-[12px] text-[#4b5563]">
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-3.5 w-3.5 text-[#ef4444]" />
                  <span>Waits days for reply</span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-3.5 w-3.5 text-[#ef4444]" />
                  <span>No clear audit trail</span>
                </div>
                <div className="flex items-center gap-2">
                  <AlertTriangle className="h-3.5 w-3.5 text-[#ef4444]" />
                  <span>Copied across tools by hand</span>
                </div>
              </div>
            </div>

            {/* Card 3: Center Split Card (Before Manual | After Lasya Automated) */}
            <div className="relative overflow-hidden rounded-2xl border border-[#dde0e8] bg-white shadow-[0_8px_24px_rgba(19,116,255,0.08)] grid grid-cols-2 min-h-[250px]">
              {/* Left half: Before */}
              <div className="flex flex-col justify-between bg-[#f4f6fa] p-4 pr-5">
                <span className="w-fit rounded-md bg-[#fee2e2] px-2 py-0.5 text-[10.5px] font-medium text-[#dc2626]">
                  Manual
                </span>
                <div className="my-auto flex flex-col items-start gap-1.5 py-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white text-[#6b7280] shadow-2xs">
                    <Layers className="h-4.5 w-4.5" />
                  </div>
                  <span className="text-[11.5px] font-medium text-[#4b5563]">
                    Ad-hoc scripts
                  </span>
                </div>
                <span className="inline-flex w-fit items-center gap-1 rounded-md bg-white px-2 py-1 text-[10.5px] font-medium text-[#dc2626] border border-[#fecaca]">
                  <AlertTriangle className="h-3 w-3" /> Unlogged
                </span>
              </div>

              {/* Right half: After */}
              <div className="flex flex-col justify-between bg-gradient-to-br from-[#eff5ff] via-[#f8fafc] to-[#fef3c7]/65 p-4 pl-5">
                <span className="ml-auto w-fit rounded-md bg-[#dcfce7] px-2 py-0.5 text-[10.5px] font-medium text-[#16a34a]">
                  Lasya AI
                </span>
                <div className="my-auto flex flex-col items-end gap-1.5 py-4 text-right">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#081439] text-white shadow-sm">
                    <Bot className="h-4.5 w-4.5" />
                  </div>
                  <span className="text-[11.5px] font-semibold text-[#111111]">
                    24h Prototype
                  </span>
                </div>
                <div className="flex flex-wrap justify-end gap-1">
                  <span className="inline-flex items-center gap-1 rounded-md bg-[#5b6cf9] px-2 py-1 text-[10.5px] font-medium text-white">
                    <ShieldCheck className="h-3 w-3" /> Audit log
                  </span>
                </div>
              </div>
            </div>

            {/* Card 4: Connected Tools Radial Node */}
            <div className="flex flex-col justify-between rounded-2xl border border-[#dde0e8] bg-white/95 p-5 shadow-[0_6px_20px_rgba(0,0,0,0.04)] backdrop-blur-sm">
              <div className="flex items-center justify-between text-[12px] text-[#6b7280]">
                <span className="font-medium text-[#111111]">Full-Stack Hub</span>
                <span className="rounded bg-[#edefff] px-2 py-0.5 text-[11px] font-medium text-[#5b6cf9]">
                  MCP + API
                </span>
              </div>

              <div className="my-4 grid grid-cols-3 items-center justify-items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#dde0e8] bg-[#f8f9fc] text-[#16a34a]">
                  <Globe className="h-4 w-4" />
                </div>
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#081439] text-white shadow-md">
                  <Cpu className="h-5 w-5" />
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#dde0e8] bg-[#f8f9fc] text-[#5b6cf9]">
                  <Smartphone className="h-4 w-4" />
                </div>
              </div>

              <div className="flex items-center justify-center gap-1.5 rounded-lg bg-[#5b6cf9] px-3 py-2 text-[12px] font-medium text-white">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>Connected Tools</span>
              </div>
            </div>

            {/* Card 5: Automated Resolution Card */}
            <div className="hidden sm:flex flex-col justify-between rounded-2xl border border-[#dde0e8] bg-white/95 p-5 shadow-[0_6px_20px_rgba(0,0,0,0.04)] backdrop-blur-sm">
              <div className="flex items-center justify-between border-b border-[#f1f2f6] pb-3">
                <div className="flex items-center gap-2">
                  <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#edefff] text-[12px] font-semibold text-[#5b6cf9]">
                    AI
                  </div>
                  <span className="text-[13px] font-medium text-[#111111]">
                    Operations Agent
                  </span>
                </div>
                <span className="h-2 w-2 rounded-full bg-[#16a34a]" />
              </div>

              <div className="my-3 rounded-xl bg-[#dcfce7]/75 p-3 text-[12.5px] leading-relaxed text-[#14532d]">
                “Checked order #4821, drafted the status update, and logged the
                ticket in CRM. Ready for approval.”
              </div>

              <div className="flex items-center justify-between rounded-lg bg-[#5b6cf9]/12 px-3 py-2 text-[12px] font-medium text-[#4554e8]">
                <span>Approved · Send reply</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
