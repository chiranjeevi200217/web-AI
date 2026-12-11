import React from "react";
import { CheckCircle2, TrendingUp, Users, Video } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { PROCESS_STEPS } from "@/lib/data/site";

export function Process() {
  const step1 = PROCESS_STEPS[0];
  const step2 = PROCESS_STEPS[1];
  const step3 = PROCESS_STEPS[2];

  return (
    <section id="process" className="py-20 sm:py-24">
      <Container>
        <SectionHeader
          badge="Seamless Process"
          title="Go live in under 3 weeks"
        />

        {/* 3-Column Preview Cards + Horizontal Number Rail */}
        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-3 lg:gap-6">
          {/* STEP 1 */}
          <div className="flex flex-col">
            <div className="frame-gradient-full">
              <div className="rounded-[16px] bg-white p-4 h-[210px] flex flex-col justify-between">
                <div className="flex items-center justify-between text-[12px] font-medium text-[#111111]">
                  <span className="inline-flex items-center gap-1.5">
                    <img
                      src="/images/lasya-logo.png"
                      alt=""
                      width={18}
                      height={18}
                      className="h-4.5 w-4.5 rounded object-contain"
                    />
                    Lasya AI Tech
                  </span>
                  <span className="text-[#6b7280]">Discovery Call</span>
                </div>

                <div className="grid grid-cols-2 gap-2.5 flex-1 mt-3">
                  <div className="relative rounded-xl bg-gradient-to-br from-[#e2e8f0] to-[#cbd5e1] p-3 flex flex-col justify-between">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[#081439] shadow-xs">
                      <Users className="h-4 w-4" />
                    </div>
                    <span className="text-[11px] font-medium text-[#111111]">
                      Your Process Owner
                    </span>
                  </div>
                  <div className="relative rounded-xl bg-gradient-to-br from-[#081439] to-[#1e3a8a] p-3 text-white flex flex-col justify-between">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/15 text-[#f5c240]">
                      <Video className="h-4 w-4" />
                    </div>
                    <span className="text-[11px] font-medium text-white/90">
                      Lasya Senior Lead
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 1 Number Marker */}
            <div className="mt-6 flex items-center gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#5b6cf9] text-[13px] font-semibold text-white">
                1
              </span>
              <div className="hidden lg:block h-[2px] flex-1 bg-gradient-to-r from-[#5b6cf9] to-[#f5c240]" />
            </div>

            <div className="mt-4">
              <h3 className="text-[20px] font-medium text-[#111111]">
                {step1.title}
              </h3>
              <span className="mt-2 inline-block rounded bg-gradient-to-r from-[#f5c240]/70 to-[#93c5fd]/70 px-2.5 py-0.5 text-[12px] font-medium text-[#111111]">
                {step1.duration}
              </span>
              <p className="mt-3 text-[14.5px] leading-[1.6] text-[#4b5563]">
                {step1.description}
              </p>
            </div>
          </div>

          {/* STEP 2 */}
          <div className="flex flex-col">
            <div className="frame-gradient-full">
              <div className="rounded-[16px] bg-white p-4 h-[210px] overflow-hidden flex flex-col justify-center">
                <div className="flex flex-wrap gap-2">
                  {step2.deliverables?.slice(0, 9).map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#e8ebf0] bg-[#f8f9fc] px-2.5 py-1.5 text-[11.5px] font-medium text-[#374151]"
                    >
                      <CheckCircle2 className="h-3 w-3 text-[#5b6cf9]" />
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 2 Number Marker */}
            <div className="mt-6 flex items-center gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#5b6cf9] text-[13px] font-semibold text-white">
                2
              </span>
              <div className="hidden lg:block h-[2px] flex-1 bg-gradient-to-r from-[#f5c240] to-[#5b6cf9]" />
            </div>

            <div className="mt-4">
              <h3 className="text-[20px] font-medium text-[#111111]">
                {step2.title}
              </h3>
              <span className="mt-2 inline-block rounded bg-gradient-to-r from-[#f5c240]/70 to-[#93c5fd]/70 px-2.5 py-0.5 text-[12px] font-medium text-[#111111]">
                {step2.duration}
              </span>
              <p className="mt-3 text-[14.5px] leading-[1.6] text-[#4b5563]">
                {step2.description}
              </p>
            </div>
          </div>

          {/* STEP 3 */}
          <div className="flex flex-col">
            <div className="frame-gradient-full">
              <div className="rounded-[16px] bg-white p-4 h-[210px] flex flex-col justify-between">
                <div className="flex items-center justify-between text-[12px] font-medium text-[#111111]">
                  <span className="inline-flex items-center gap-1.5">
                    <img
                      src="/images/lasya-logo.png"
                      alt=""
                      width={18}
                      height={18}
                      className="h-4.5 w-4.5 rounded object-contain"
                    />
                    Lasya AI Tech
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[#16a34a]">
                    <span className="h-2 w-2 rounded-full bg-[#16a34a]" />
                    Live System
                  </span>
                </div>

                <div className="space-y-2.5">
                  {step3.stats?.map((st) => (
                    <div
                      key={st.label}
                      className="flex items-center justify-between rounded-xl border border-[#e8ebf0] bg-[#f8f9fc] px-3.5 py-2.5"
                    >
                      <div>
                        <div className="text-[18px] font-semibold leading-none text-[#111111]">
                          {st.value}
                        </div>
                        <div className="mt-1 text-[11.5px] text-[#6b7280]">
                          {st.label}
                        </div>
                      </div>
                      <TrendingUp className="h-4 w-4 text-[#5b6cf9]" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Step 3 Number Marker */}
            <div className="mt-6 flex items-center gap-3">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-[#5b6cf9] text-[13px] font-semibold text-white">
                3
              </span>
              <div className="hidden lg:block h-[2px] flex-1 bg-gradient-to-r from-[#5b6cf9]/40 to-transparent" />
            </div>

            <div className="mt-4">
              <h3 className="text-[20px] font-medium text-[#111111]">
                {step3.title}
              </h3>
              <span className="mt-2 inline-block rounded bg-gradient-to-r from-[#f5c240]/70 to-[#93c5fd]/70 px-2.5 py-0.5 text-[12px] font-medium text-[#111111]">
                {step3.duration}
              </span>
              <p className="mt-3 text-[14.5px] leading-[1.6] text-[#4b5563]">
                {step3.description}
              </p>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
