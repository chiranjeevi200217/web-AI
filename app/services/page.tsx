import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CORE_SERVICES, STANDARD_DELIVERABLES } from "@/lib/data/services";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "Software & AI Development Services | Lasya AI Tech",
  description:
    "AI Agent Development, Web Development, Mobile App Development, AI/ML Solutions, IoT Development, UI/UX Design, and Startup Services.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="bg-brick-grid pt-[134px] pb-16 sm:pt-[152px] sm:pb-20 border-b border-[#dde0e8]">
        <Container>
          <div className="mx-auto max-w-[780px] text-center">
            <span className="pill-gradient-border mb-5">S-01 — Services</span>
            <h1 className="text-[34px] font-medium leading-[1.15] tracking-[-0.035em] text-[#111111] sm:text-[50px] lg:text-[58px] text-balance">
              Any application. Any technology.
            </h1>
            <p className="mt-5 text-[16px] leading-[1.6] text-[#4b5563] sm:text-[18px]">
              AI agents, web and mobile applications, AI/ML solutions, IoT
              platforms, UI/UX design and startup MVP delivery—built by one
              senior team.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/get-a-free-quote" className="btn-agency-primary">
                <span>Get a Free Quote</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-lg border border-[#c5c9d4] bg-white px-5 py-3 text-[15px] font-medium text-[#111111] hover:bg-[#f8f9fc]"
              >
                <span>Book a Call</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          {/* Quick Jump Strip */}
          <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_SERVICES.map((service) => (
              <a
                key={service.id}
                href={`#${service.id}`}
                className="flex items-center justify-between rounded-xl border border-[#dde0e8] bg-white px-4 py-3.5 text-left transition-all hover:border-[#5b6cf9] hover:shadow-xs"
              >
                <div>
                  <div className="text-[11px] font-semibold text-[#5b6cf9]">
                    {service.code}
                  </div>
                  <div className="text-[14px] font-medium text-[#111111]">
                    {service.title}
                  </div>
                </div>
                <span className="rounded bg-[#f1f3f8] px-2 py-0.5 text-[11.5px] font-medium text-[#4b5563]">
                  {service.timeline}
                </span>
              </a>
            ))}
          </div>
        </Container>
      </section>

      {/* Detailed Service Sheets */}
      <section className="py-20">
        <Container>
          <SectionHeader
            badge="Core Capabilities"
            title="Our services, built around you."
            subtitle="Web, mobile, AI/ML, IoT, UI/UX and startup delivery from one collaborative studio."
          />

          <div className="mt-12 space-y-6">
            {CORE_SERVICES.map((service) => (
              <article
                key={service.id}
                id={service.id}
                className="scroll-mt-28 rounded-[20px] border border-[#dde0e8] bg-white p-6 shadow-[0_4px_18px_rgba(0,0,0,0.03)] sm:p-10"
              >
                <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-7 space-y-4">
                    <div className="flex flex-wrap items-center gap-2.5">
                      <span className="rounded-md bg-[#edefff] px-2.5 py-1 text-[12px] font-semibold text-[#5b6cf9]">
                        {service.code}
                      </span>
                      <span className="rounded-md border border-[#dde0e8] bg-[#f8f9fc] px-2.5 py-1 text-[12px] font-medium text-[#4b5563]">
                        Timeline: {service.timeline}
                      </span>
                    </div>

                    <h2 className="text-[26px] font-medium tracking-[-0.02em] text-[#111111] sm:text-[32px]">
                      {service.title}
                    </h2>

                    <p className="text-[15.5px] leading-[1.6] text-[#4b5563]">
                      {service.summary}
                    </p>

                    <div className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2">
                      {service.capabilities.map((cap) => (
                        <div
                          key={cap}
                          className="flex items-start gap-2.5 rounded-xl border border-[#f1f2f6] bg-[#f8f9fc] px-3.5 py-2.5"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#5b6cf9]" />
                          <span className="text-[13.5px] font-medium text-[#111111]">
                            {cap}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl border border-[#e8ebf0] bg-[#f8f9fc] p-6">
                    <div className="space-y-3 text-[14px]">
                      <div className="flex justify-between border-b border-[#e8ebf0] pb-2.5">
                        <span className="text-[#6b7280]">Approach</span>
                        <span className="font-medium text-[#111111]">
                          {service.approach.approach}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-[#e8ebf0] pb-2.5">
                        <span className="text-[#6b7280]">Delivery</span>
                        <span className="font-medium text-[#111111]">
                          {service.approach.delivery}
                        </span>
                      </div>
                      <div className="flex justify-between border-b border-[#e8ebf0] pb-2.5">
                        <span className="text-[#6b7280]">Timeline</span>
                        <span className="font-medium text-[#111111]">
                          {service.approach.timeline}
                        </span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-[#6b7280]">Support</span>
                        <span className="font-medium text-[#111111]">
                          {service.approach.support}
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-[#e8ebf0]">
                      <div className="text-[12px] font-medium text-[#6b7280] mb-2">
                        Typical Stack
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {service.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#dde0e8] bg-white px-2.5 py-1 text-[12px] font-medium text-[#111111]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      {/* Six Standard Deliverables */}
      <section className="bg-[#e9ebf0] py-20 border-y border-[#dde0e8]">
        <Container>
          <SectionHeader
            badge="Every Build Includes"
            title="Six deliverables, whichever track you start with."
            subtitle="You own all code, prompts, specifications, and test suites."
          />

          <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {STANDARD_DELIVERABLES.map((item) => (
              <div
                key={item.code}
                className="rounded-2xl border border-[#dde0e8] bg-white p-6"
              >
                <span className="text-[12px] font-semibold text-[#5b6cf9]">
                  {item.code}
                </span>
                <h3 className="mt-2 text-[19px] font-medium text-[#111111]">
                  {item.title}
                </h3>
                <p className="mt-2 text-[14.5px] leading-[1.55] text-[#4b5563]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
