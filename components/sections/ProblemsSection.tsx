import React from "react";
import { AlertCircle, Clock, Mail, Layers, ArrowDownRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CLARITY_PROBLEMS } from "@/lib/data/site";

export function ProblemsSection() {
  return (
    <section id="problems" className="py-20 sm:py-24 border-b border-[#dde0e8]">
      <Container>
        {/* AgencyGTM Transition Statement */}
        <div className="mx-auto max-w-[740px] text-center">
          <p className="text-[28px] font-medium leading-[1.2] tracking-[-0.03em] text-[#9ca3af] sm:text-[40px] lg:text-[48px]">
            You do not have a talent problem.
          </p>
          <h2 className="mt-2 text-[30px] font-medium leading-[1.2] tracking-[-0.03em] text-[#111111] sm:text-[42px] lg:text-[50px]">
            You have a{" "}
            <span className="inline-block rounded-xl bg-gradient-to-r from-[#3b82f6]/20 via-[#cbdcec]/50 to-[#f5c240]/35 px-3 py-0.5 text-[#081439]">
              manual workflow
            </span>{" "}
            problem.
          </h2>
        </div>

        {/* 2x2 Clarity Problems Grid */}
        <div className="mt-14 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Card 1: Time Problem */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#dde0e8] bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] sm:p-7">
            <div className="rounded-xl border border-[#e8ebf0] bg-[#f8f9fc] p-4 space-y-2.5">
              {CLARITY_PROBLEMS[0].timeRows?.map((row) => (
                <div
                  key={row.team}
                  className="flex items-center justify-between rounded-lg border border-[#e8ebf0] bg-white px-3.5 py-2.5"
                >
                  <div>
                    <div className="text-[13.5px] font-medium text-[#111111]">
                      {row.team}
                    </div>
                    <div className="text-[12px] text-[#6b7280]">{row.detail}</div>
                  </div>
                  <span className="rounded-md bg-[#f1f3f8] px-2.5 py-1 text-[11.5px] font-medium text-[#4b5563]">
                    {row.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <div className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#5b6cf9]">
                <Clock className="h-3.5 w-3.5" />
                <span>{CLARITY_PROBLEMS[0].tag}</span>
              </div>
              <h3 className="mt-1.5 text-[22px] font-medium tracking-[-0.02em] text-[#111111]">
                {CLARITY_PROBLEMS[0].title}
              </h3>
            </div>
          </div>

          {/* Card 2: Response Problem */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#dde0e8] bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] sm:p-7">
            <div className="rounded-xl border border-[#e8ebf0] bg-[#f8f9fc] p-4">
              <div className="rounded-lg border border-[#e8ebf0] bg-white p-4">
                <div className="flex items-center justify-between border-b border-[#f1f2f6] pb-2.5 text-[12px] text-[#6b7280]">
                  <span className="inline-flex items-center gap-1.5">
                    <Mail className="h-3.5 w-3.5" /> To: {CLARITY_PROBLEMS[1].emailTo}
                  </span>
                  <span className="rounded bg-[#fee2e2] px-2 py-0.5 text-[11px] font-medium text-[#dc2626]">
                    {CLARITY_PROBLEMS[1].badge}
                  </span>
                </div>
                <div className="mt-3 text-[13.5px] font-medium text-[#111111]">
                  {CLARITY_PROBLEMS[1].emailSubject}
                </div>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-[#6b7280]">
                  {CLARITY_PROBLEMS[1].emailBody}
                </p>
              </div>
            </div>

            <div className="mt-6">
              <div className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#5b6cf9]">
                <Mail className="h-3.5 w-3.5" />
                <span>{CLARITY_PROBLEMS[1].tag}</span>
              </div>
              <h3 className="mt-1.5 text-[22px] font-medium tracking-[-0.02em] text-[#111111]">
                {CLARITY_PROBLEMS[1].title}
              </h3>
            </div>
          </div>

          {/* Card 3: Cost Problem */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#dde0e8] bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] sm:p-7">
            <div className="rounded-xl border border-[#e8ebf0] bg-[#f8f9fc] p-4">
              <div className="grid grid-cols-3 gap-3">
                {CLARITY_PROBLEMS[2].stats?.map((st) => (
                  <div
                    key={st.label}
                    className={`rounded-lg border p-3.5 text-center ${
                      st.tone === "red"
                        ? "border-[#fecaca] bg-[#fee2e2]/70"
                        : st.tone === "indigo"
                          ? "border-[#c7d2fe] bg-[#edefff]"
                          : "border-[#e8ebf0] bg-white"
                    }`}
                  >
                    <div
                      className={`text-[22px] font-semibold tracking-tight ${
                        st.tone === "red"
                          ? "text-[#dc2626]"
                          : st.tone === "indigo"
                            ? "text-[#5b6cf9]"
                            : "text-[#111111]"
                      }`}
                    >
                      {st.value}
                    </div>
                    <div className="mt-1 text-[11.5px] text-[#4b5563]">
                      {st.label}
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-3 flex items-center justify-between rounded-lg bg-white px-3.5 py-2 text-[12px] text-[#6b7280] border border-[#e8ebf0]">
                <span>Example team capacity reclaimed</span>
                <span className="inline-flex items-center gap-1 font-medium text-[#16a34a]">
                  95% faster <ArrowDownRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </div>

            <div className="mt-6">
              <div className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#5b6cf9]">
                <AlertCircle className="h-3.5 w-3.5" />
                <span>{CLARITY_PROBLEMS[2].tag}</span>
              </div>
              <h3 className="mt-1.5 text-[22px] font-medium tracking-[-0.02em] text-[#111111]">
                {CLARITY_PROBLEMS[2].title}
              </h3>
            </div>
          </div>

          {/* Card 4: Tool Problem */}
          <div className="flex flex-col justify-between rounded-2xl border border-[#dde0e8] bg-white p-6 shadow-[0_2px_12px_rgba(0,0,0,0.03)] sm:p-7">
            <div className="rounded-xl border border-[#e8ebf0] bg-[#f8f9fc] p-4 space-y-2.5">
              {CLARITY_PROBLEMS[3].toolRows?.map((row) => (
                <div
                  key={row.label}
                  className="flex items-center justify-between rounded-lg border border-[#e8ebf0] bg-white px-3.5 py-2.5"
                >
                  <span className="text-[13px] font-medium text-[#4b5563]">
                    {row.label}
                  </span>
                  <span className="rounded bg-[#fee2e2] px-2 py-0.5 text-[11px] font-medium text-[#dc2626]">
                    {row.status}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6">
              <div className="inline-flex items-center gap-1.5 text-[12.5px] font-medium text-[#5b6cf9]">
                <Layers className="h-3.5 w-3.5" />
                <span>{CLARITY_PROBLEMS[3].tag}</span>
              </div>
              <h3 className="mt-1.5 text-[22px] font-medium tracking-[-0.02em] text-[#111111]">
                {CLARITY_PROBLEMS[3].title}
              </h3>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
