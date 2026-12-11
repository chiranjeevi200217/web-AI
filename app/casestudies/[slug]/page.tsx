import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CASE_STUDIES, getCaseStudyBySlug } from "@/lib/data/case-studies";
import { ContactCTA } from "@/components/sections/ContactCTA";

export function generateStaticParams() {
  return CASE_STUDIES.map((c) => ({ slug: c.slug }));
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) notFound();

  return (
    <>
      <section className="bg-brick-grid pt-[134px] pb-14 sm:pt-[152px] border-b border-[#dde0e8]">
        <Container>
          <Link
            href="/casestudies"
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#4b5563] hover:text-[#111111]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Go back to Case Studies</span>
          </Link>

          <div className="mt-6 max-w-[820px]">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex rounded-full bg-[#081439] px-3 py-1 text-[12px] font-medium text-white">
                {study.client}
              </span>
              <span className="pill-gradient-border">{study.category}</span>
            </div>

            <h1 className="mt-5 text-[32px] font-medium leading-[1.18] tracking-[-0.03em] text-[#111111] sm:text-[46px]">
              {study.title}
            </h1>

            <p className="mt-4 text-[16.5px] leading-[1.6] text-[#4b5563]">
              {study.summary}
            </p>
          </div>

          {/* Top Metrics Bar */}
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {study.metrics.map((m) => (
              <div
                key={m.label}
                className="rounded-2xl border border-[#dde0e8] bg-white p-6"
              >
                <div className="text-[32px] font-medium tracking-tight text-[#5b6cf9]">
                  {m.value}
                </div>
                <div className="mt-1 text-[14px] text-[#4b5563]">{m.label}</div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Sidebar Navigation & Metadata */}
            <aside className="lg:col-span-4 space-y-6">
              <div className="rounded-2xl border border-[#dde0e8] bg-white p-6 space-y-4">
                <h2 className="text-[13px] font-semibold uppercase tracking-wider text-[#5b6cf9]">
                  Sections
                </h2>
                <nav className="flex flex-col gap-2 text-[14px] font-medium text-[#4b5563]">
                  <a href="#introduction" className="hover:text-[#111111]">
                    Introduction
                  </a>
                  <a href="#challenge" className="hover:text-[#111111]">
                    The Challenge
                  </a>
                  <a href="#solution" className="hover:text-[#111111]">
                    The Solution
                  </a>
                  <a href="#results" className="hover:text-[#111111]">
                    Results &amp; Deliverables
                  </a>
                </nav>

                <div className="border-t border-[#e8ebf0] pt-4 space-y-2.5 text-[13.5px]">
                  <div className="flex justify-between">
                    <span className="text-[#6b7280]">Industry</span>
                    <span className="font-medium text-[#111111]">
                      {study.industry}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6b7280]">Team</span>
                    <span className="font-medium text-[#111111]">
                      {study.teamSize}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#6b7280]">Timeline</span>
                    <span className="font-medium text-[#111111]">
                      {study.duration}
                    </span>
                  </div>
                  {study.partnership && (
                    <div className="flex justify-between">
                      <span className="text-[#6b7280]">Partnership</span>
                      <span className="font-medium text-[#111111]">
                        {study.partnership}
                      </span>
                    </div>
                  )}
                </div>

                <div className="border-t border-[#e8ebf0] pt-4">
                  <div className="text-[12px] font-medium text-[#6b7280] mb-2">
                    Technologies Used
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {study.techStack.map((t) => (
                      <span
                        key={t}
                        className="rounded-md border border-[#dde0e8] bg-[#f8f9fc] px-2.5 py-1 text-[12px] font-medium text-[#111111]"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </aside>

            {/* Main Content */}
            <div className="lg:col-span-8 space-y-8">
              <div
                id="introduction"
                className="overflow-hidden rounded-2xl border border-[#dde0e8] bg-white"
              >
                <img
                  src={study.image}
                  alt={study.title}
                  className="h-[320px] w-full object-cover"
                />
              </div>

              <div
                id="challenge"
                className="rounded-2xl border border-[#dde0e8] bg-white p-6 sm:p-8"
              >
                <h2 className="text-[24px] font-medium text-[#111111]">
                  The Challenge
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.65] text-[#4b5563]">
                  {study.challenge}
                </p>
              </div>

              <div
                id="solution"
                className="rounded-2xl border border-[#dde0e8] bg-white p-6 sm:p-8"
              >
                <h2 className="text-[24px] font-medium text-[#111111]">
                  The Solution
                </h2>
                <p className="mt-3 text-[15.5px] leading-[1.65] text-[#4b5563]">
                  {study.solution}
                </p>
              </div>

              <div
                id="results"
                className="rounded-2xl border border-[#dde0e8] bg-white p-6 sm:p-8 space-y-6"
              >
                <div>
                  <h2 className="text-[24px] font-medium text-[#111111]">
                    The Result
                  </h2>
                  <ul className="mt-4 space-y-2.5">
                    {study.results.map((r) => (
                      <li key={r} className="flex items-start gap-2.5">
                        <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[#5b6cf9]" />
                        <span className="text-[15.5px] text-[#4b5563]">{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="border-t border-[#e8ebf0] pt-6">
                  <h3 className="text-[18px] font-medium text-[#111111]">
                    What we delivered
                  </h3>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {study.deliverables.map((d) => (
                      <span
                        key={d}
                        className="rounded-lg border border-[#dde0e8] bg-[#f8f9fc] px-3 py-1.5 text-[13.5px] font-medium text-[#111111]"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-2">
                  <Link href="/contact" className="btn-agency-primary">
                    <span>Build Something Similar</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
