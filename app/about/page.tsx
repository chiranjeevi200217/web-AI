import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { StudioPrinciplesSection } from "@/components/sections/About";
import { BeliefsSection } from "@/components/sections/BeliefsSection";
import { FAQ } from "@/components/sections/FAQ";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "About Lasya AI Tech — AI Agents, Mobile Apps & Web Apps",
  description:
    "Lasya AI Tech is an engineering studio in Hyderabad building AI agents, mobile apps, web apps, AI/ML, IoT, and startup software.",
};

export default function AboutPage() {
  return (
    <>
      <section className="bg-brick-grid pt-[134px] pb-16 sm:pt-[152px] sm:pb-20 border-b border-[#dde0e8]">
        <Container>
          <div className="mx-auto max-w-[760px] text-center">
            <span className="pill-gradient-border mb-5">About Lasya AI Tech</span>
            <h1 className="text-[34px] font-medium leading-[1.15] tracking-[-0.035em] text-[#111111] sm:text-[50px] lg:text-[58px] text-balance">
              Your engineering partner, built to outperform.
            </h1>
            <p className="mt-5 text-[16px] leading-[1.6] text-[#4b5563] sm:text-[18px]">
              AI agents, mobile apps, web applications, AI/ML, IoT and custom
              software on any technology—delivered by one senior team in
              Hyderabad.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-agency-primary">
                <span>Book a Discovery Call</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/casestudies"
                className="inline-flex items-center gap-2 rounded-lg border border-[#c5c9d4] bg-white px-5 py-3 text-[15px] font-medium text-[#111111] hover:bg-[#f8f9fc]"
              >
                <span>View Case Studies</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Story Card */}
          <div className="mt-14 rounded-[20px] border border-[#dde0e8] bg-white p-6 shadow-xs sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="lg:col-span-7 space-y-4">
                <span className="text-[12.5px] font-semibold uppercase tracking-[0.06em] text-[#5b6cf9]">
                  Our Story
                </span>
                <h2 className="text-[26px] font-medium leading-[1.2] tracking-[-0.025em] text-[#111111] sm:text-[32px]">
                  Senior engineering without layers, stalls, or lock-in.
                </h2>
                <p className="text-[15.5px] leading-[1.65] text-[#4b5563]">
                  Lasya AI Tech designs and builds AI agents, mobile apps, web
                  applications and custom software on any technology stack.
                  HRMS, CRM, ERP, e-commerce, SaaS platforms, dashboards and
                  enterprise systems are all delivered by one senior team in
                  Hyderabad that holds itself to a higher standard.
                </p>
                <p className="text-[15.5px] leading-[1.65] text-[#4b5563]">
                  We start by measuring the work you want to improve, agree the
                  plan in writing, then build it and test it on your real cases.
                  Beyond client work we build and run our own 26+ live websites
                  and apps, from calculators and PDF tools to finance, voice and
                  productivity apps.
                </p>
              </div>

              <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                {[
                  { value: "26", label: "Products on our products page" },
                  { value: "35", label: "Case studies in our portfolio" },
                  { value: "24Hrs", label: "To a first working AI agent" },
                  { value: "30Days", label: "Tuning window after go-live" },
                ].map((s) => (
                  <div
                    key={s.label}
                    className="rounded-2xl border border-[#e8ebf0] bg-[#f8f9fc] p-5 flex flex-col justify-center"
                  >
                    <div className="text-[30px] font-medium tracking-tight text-[#5b6cf9]">
                      {s.value}
                    </div>
                    <div className="mt-1.5 text-[13px] leading-snug text-[#4b5563]">
                      {s.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Container>
      </section>

      <StudioPrinciplesSection />
      <BeliefsSection />
      <FAQ />
      <ContactCTA />
    </>
  );
}
