"use client";

import React, { useState } from "react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";

export function RoiCalculator() {
  const [tasks, setTasks] = useState<number>(1000);
  const [manualMins, setManualMins] = useState<number>(6);
  const [autoMins, setAutoMins] = useState<number>(1);

  const safeTasks = Number.isFinite(tasks) && tasks >= 0 ? tasks : 0;
  const safeManual =
    Number.isFinite(manualMins) && manualMins >= 0 ? manualMins : 0;
  const safeAuto = Number.isFinite(autoMins) && autoMins >= 0 ? autoMins : 0;

  const hoursToday = Math.round((safeTasks * safeManual) / 60);
  const hoursAuto = Math.round((safeTasks * safeAuto) / 60);
  const hoursSaved = Math.max(
    0,
    Math.round((safeTasks * Math.max(0, safeManual - safeAuto)) / 60)
  );
  const annualHoursSaved = Math.round((hoursSaved * 12) / 100) * 100;

  return (
    <section id="roi-calculator" className="py-20 sm:py-24">
      <Container>
        <SectionHeader
          badge="The Real Cost"
          title="Your manual workload, in plain numbers."
          subtitle="Enter your own numbers. See roughly how many hours manual work takes from your team each month."
        />

        <div className="mt-12 frame-gradient-full shadow-[0_12px_36px_rgba(19,116,255,0.08)]">
          <div className="rounded-[16px] bg-white p-6 sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10 items-center">
              {/* Left Inputs */}
              <div className="lg:col-span-6 space-y-6 lg:border-r lg:border-[#e8ebf0] lg:pr-10">
                <div>
                  <label
                    htmlFor="roi-tasks"
                    className="block text-[14px] font-medium text-[#111111]"
                  >
                    Tasks Handled Per Month
                  </label>
                  <input
                    id="roi-tasks"
                    type="number"
                    min={0}
                    max={1000000}
                    step={50}
                    value={tasks}
                    onChange={(e) => setTasks(Number(e.target.value))}
                    className="mt-2 w-full rounded-lg border border-[#dde0e8] bg-white px-4 py-3 text-[16px] font-medium text-[#111111] focus:border-[#5b6cf9] focus:outline-none"
                  />
                  <p className="mt-1.5 text-[12px] text-[#6b7280]">
                    Emails, tickets, invoices, leads or reports your team processes
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="roi-manual"
                    className="block text-[14px] font-medium text-[#111111]"
                  >
                    Minutes Per Task Today
                  </label>
                  <div className="relative mt-2">
                    <input
                      id="roi-manual"
                      type="number"
                      min={0}
                      max={600}
                      step={0.5}
                      value={manualMins}
                      onChange={(e) => setManualMins(Number(e.target.value))}
                      className="w-full rounded-lg border border-[#dde0e8] bg-white px-4 py-3 pr-12 text-[16px] font-medium text-[#111111] focus:border-[#5b6cf9] focus:outline-none"
                    />
                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[13px] text-[#9ca3af]">
                      min
                    </span>
                  </div>
                  <p className="mt-1.5 text-[12px] text-[#6b7280]">
                    Your own estimate of the time one task takes by hand
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="roi-auto"
                    className="block text-[14px] font-medium text-[#111111]"
                  >
                    Minutes Per Task With Automation
                  </label>
                  <div className="relative mt-2">
                    <input
                      id="roi-auto"
                      type="number"
                      min={0}
                      max={600}
                      step={0.5}
                      value={autoMins}
                      onChange={(e) => setAutoMins(Number(e.target.value))}
                      className="w-full rounded-lg border border-[#dde0e8] bg-white px-4 py-3 pr-12 text-[16px] font-medium text-[#111111] focus:border-[#5b6cf9] focus:outline-none"
                    />
                    <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[13px] text-[#9ca3af]">
                      min
                    </span>
                  </div>
                  <p className="mt-1.5 text-[12px] text-[#6b7280]">
                    Your own assumption for the review time left per task
                  </p>
                </div>
              </div>

              {/* Right Outputs */}
              <div className="lg:col-span-6 space-y-6">
                <div className="border-b border-[#e8ebf0] pb-5">
                  <div className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#6b7280]">
                    HOURS SPENT TODAY
                  </div>
                  <div className="mt-1.5 text-[28px] font-medium tracking-tight text-[#111111] sm:text-[32px]">
                    {hoursToday.toLocaleString()} per month
                  </div>
                  <p className="mt-1 text-[13px] text-[#6b7280]">
                    Tasks multiplied by your minutes by hand
                  </p>
                </div>

                <div className="border-b border-[#e8ebf0] pb-5">
                  <div className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#6b7280]">
                    HOURS WITH AUTOMATION
                  </div>
                  <div className="mt-1.5 text-[28px] font-medium tracking-tight text-[#5b6cf9] sm:text-[32px]">
                    {hoursAuto.toLocaleString()} per month
                  </div>
                  <p className="mt-1 text-[13px] text-[#6b7280]">
                    Based on the review time you assumed
                  </p>
                </div>

                <div className="rounded-xl border-l-[3px] border-l-[#dc2626] bg-[#fee2e2]/75 p-5">
                  <div className="text-[11.5px] font-semibold uppercase tracking-[0.06em] text-[#6b7280]">
                    HOURS YOU COULD GET BACK
                  </div>
                  <div className="mt-1.5 text-[30px] font-semibold tracking-tight text-[#dc2626] sm:text-[34px]">
                    {hoursSaved.toLocaleString()} / month
                  </div>
                  <p className="mt-1 text-[13px] text-[#4b5563]">
                    About {annualHoursSaved.toLocaleString()} a year. An estimate
                    from your inputs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
