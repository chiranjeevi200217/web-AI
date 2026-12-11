"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CASE_STUDIES } from "@/lib/data/case-studies";
import { ContactCTA } from "@/components/sections/ContactCTA";

export default function CaseStudiesPage() {
  const categories = [
    "All",
    "AI Agent Development",
    "AI/ML Solutions",
    "Web & Marketplace",
    "Mobile Apps",
    "IoT & Digital Twin",
  ];
  const [selected, setSelected] = useState("All");

  const filtered =
    selected === "All"
      ? CASE_STUDIES
      : CASE_STUDIES.filter((c) => {
          if (selected === "AI Agent Development")
            return c.category.includes("Agent") || c.client === "MCP";
          if (selected === "AI/ML Solutions")
            return c.category.includes("AI/ML") || c.category.includes("AI");
          if (selected === "Web & Marketplace")
            return (
              c.category.includes("Web") || c.category.includes("FinTech")
            );
          if (selected === "Mobile Apps") return c.category.includes("Mobile");
          if (selected === "IoT & Digital Twin")
            return c.category.includes("IoT");
          return true;
        });

  return (
    <>
      <section className="bg-brick-grid pt-[134px] pb-16 sm:pt-[152px] sm:pb-20 border-b border-[#dde0e8]">
        <Container>
          <div className="mx-auto max-w-[760px] text-center">
            <span className="pill-gradient-border mb-5">Case Studies</span>
            <h1 className="text-[34px] font-medium leading-[1.15] tracking-[-0.035em] text-[#111111] sm:text-[50px] lg:text-[58px]">
              35 systems built and shipped.
            </h1>
            <p className="mt-5 text-[16px] leading-[1.6] text-[#4b5563] sm:text-[18px]">
              Explore how Lasya AI Tech partners with startups and enterprises
              across AI agents, MCP integrations, web platforms, mobile apps,
              and IoT telemetry.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelected(cat)}
                className={`rounded-lg border px-4 py-2 text-[13.5px] font-medium transition-colors ${
                  selected === cat
                    ? "border-[#081439] bg-[#081439] text-white"
                    : "border-[#dde0e8] bg-white text-[#4b5563] hover:text-[#111111]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {filtered.map((study) => (
              <article
                key={study.slug}
                className="group flex flex-col justify-between overflow-hidden rounded-[20px] border border-[#dde0e8] bg-white shadow-[0_4px_16px_rgba(0,0,0,0.03)] transition-shadow hover:shadow-[0_12px_28px_rgba(8,20,57,0.08)]"
              >
                <div>
                  <div className="h-[220px] w-full overflow-hidden bg-[#e9ebf0]">
                    <img
                      src={study.image}
                      alt={study.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6 sm:p-7">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex rounded-full bg-[#8b93a5] px-3 py-1 text-[11.5px] font-semibold text-white">
                        {study.client}
                      </span>
                      <span className="text-[12px] font-medium text-[#5b6cf9]">
                        {study.category}
                      </span>
                    </div>
                    <h2 className="mt-4 text-[21px] font-medium leading-[1.25] tracking-tight text-[#111111]">
                      {study.title}
                    </h2>
                    <p className="mt-2.5 text-[14.5px] leading-[1.55] text-[#4b5563]">
                      {study.summary}
                    </p>

                    <div className="mt-5 grid grid-cols-2 gap-4 border-t border-[#f1f2f6] pt-4">
                      {study.metrics.slice(0, 2).map((m) => (
                        <div key={m.label}>
                          <div className="text-[20px] font-medium text-[#111111]">
                            {m.value}
                          </div>
                          <div className="text-[12px] text-[#6b7280]">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                <Link
                  href={`/casestudies/${study.slug}`}
                  className="flex items-center gap-2 border-t border-[#e8ebf0] bg-[#f1f3f8] px-6 py-4 text-[14px] font-medium text-[#111111] transition-colors hover:bg-[#e7ebf4] hover:text-[#5b6cf9]"
                >
                  <span>Read Case Study</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
