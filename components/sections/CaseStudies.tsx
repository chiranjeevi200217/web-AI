import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CASE_STUDIES } from "@/lib/data/case-studies";

export function CaseStudies() {
  const featured = CASE_STUDIES.filter((c) => c.featuredOnHome).slice(0, 2);

  return (
    <section id="case-studies" className="py-20 sm:py-24">
      <Container>
        <SectionHeader
          badge="Case Studies"
          title="Real systems shipped for real teams."
        />

        <div className="mt-12 space-y-6">
          {featured.map((study) => (
            <article
              key={study.slug}
              className="group overflow-hidden rounded-[20px] border border-[#dde0e8] bg-white shadow-[0_4px_18px_rgba(0,0,0,0.03)] transition-shadow hover:shadow-[0_12px_30px_rgba(8,20,57,0.08)]"
            >
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Photo */}
                <div className="lg:col-span-5 relative min-h-[240px] lg:min-h-[340px] bg-[#e9ebf0] overflow-hidden">
                  <img
                    src={study.image}
                    alt={study.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                {/* Right Content */}
                <div className="lg:col-span-7 flex flex-col justify-between">
                  <div className="p-6 sm:p-8 lg:p-10">
                    <span className="inline-flex items-center rounded-full bg-[#8b93a5] px-3 py-1 text-[12px] font-semibold tracking-wide text-white">
                      {study.client}
                    </span>

                    <h3 className="mt-4 text-[24px] font-medium leading-[1.2] tracking-[-0.025em] text-[#111111] sm:text-[28px]">
                      {study.title}
                    </h3>

                    <p className="mt-3 text-[15px] leading-[1.55] text-[#4b5563]">
                      {study.summary}
                    </p>

                    <div className="mt-7 grid grid-cols-2 sm:grid-cols-3 gap-6 border-t border-[#f1f2f6] pt-6">
                      {study.metrics.slice(0, 3).map((m, i) => (
                        <div
                          key={m.label}
                          className={
                            i > 0 ? "sm:border-l sm:border-[#e8ebf0] sm:pl-5" : ""
                          }
                        >
                          <div className="text-[26px] font-medium tracking-tight text-[#111111] sm:text-[30px]">
                            {m.value}
                          </div>
                          <div className="mt-1 text-[13px] text-[#6b7280]">
                            {m.label}
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Bottom #f1f3f8 Footer Strip matching AgencyGTM */}
                  <Link
                    href={`/casestudies/${study.slug}`}
                    className="flex items-center gap-2 border-t border-[#e8ebf0] bg-[#f1f3f8] px-6 py-4 text-[14px] font-medium text-[#111111] transition-colors hover:bg-[#e7ebf4] hover:text-[#5b6cf9] sm:px-8 lg:px-10"
                  >
                    <span>Read Case Study</span>
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/casestudies"
            className="inline-flex items-center gap-2 rounded-lg border border-[#c5c9d4] bg-white px-5 py-3 text-[14.5px] font-medium text-[#111111] transition-all hover:border-[#081439] hover:bg-[#f8f9fc]"
          >
            <span>View All {CASE_STUDIES.length} Case Studies</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}
