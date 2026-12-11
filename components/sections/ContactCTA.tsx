"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  Clock,
  Globe,
  Loader2,
  Video,
} from "lucide-react";
import { Container } from "@/components/ui/Container";

const TIMEZONES = [
  "Asia/Calcutta",
  "America/New_York",
  "America/Los_Angeles",
  "Europe/London",
  "Europe/Berlin",
  "Asia/Dubai",
  "Asia/Singapore",
  "Australia/Sydney",
];

const SLOTS_24H = [
  "09:00",
  "09:30",
  "10:00",
  "10:30",
  "11:00",
  "11:30",
  "12:00",
  "12:30",
  "13:00",
  "13:30",
  "14:00",
  "14:30",
  "15:00",
  "15:30",
  "16:00",
  "16:30",
  "17:00",
  "17:30",
];

function formatSlot(slot24: string, mode: "12h" | "24h") {
  if (mode === "24h") return slot24;
  const [hStr, m] = slot24.split(":");
  const h = Number(hStr);
  const period = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${m} ${period}`;
}

export function ContactCTA() {
  const [timezone, setTimezone] = useState("Asia/Calcutta");
  const [selectedDay, setSelectedDay] = useState<number>(14);
  const [timeFormat, setTimeFormat] = useState<"12h" | "24h">("24h");
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [step, setStep] = useState<"pick" | "details" | "confirmed">("pick");

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  // December 2026 starts on Tuesday (offset 2: Sun=0, Mon=1, Tue=2)
  const days = Array.from({ length: 31 }, (_, i) => i + 1);
  const leadingBlanks = [0, 1];

  const handleBook = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !selectedSlot) return;
    setSubmitting(true);
    setErrorMsg("");

    try {
      const res = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          notes,
          timezone,
          date: `2026-12-${String(selectedDay).padStart(2, "0")}`,
          time: selectedSlot,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setErrorMsg(data.error || "Unable to submit request.");
        setSubmitting(false);
        return;
      }
      setSubmitting(false);
      setStep("confirmed");
    } catch {
      setErrorMsg("Network error. Please try again.");
      setSubmitting(false);
    }
  };

  return (
    <section id="calendar" className="bg-[#f1f2f6] py-14 sm:py-20 px-4 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-[1160px] overflow-hidden rounded-[24px] border border-[#dde0e8] bg-brick-grid px-5 py-14 sm:px-10 sm:py-16 shadow-[0_6px_28px_rgba(0,0,0,0.03)]">
        {/* Bottom ambient blue-to-gold glow matching AgencyGTM */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-24 h-[340px] w-[420px] rounded-full bg-[#1374ff]/28 blur-[90px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 h-[340px] w-[420px] rounded-full bg-[#f5c240]/32 blur-[90px]"
        />

        <Container className="relative z-10 px-0">
          <div className="mx-auto flex max-w-[680px] flex-col items-center text-center">
            <span className="pill-gradient-border mb-4">
              For B2B Teams &amp; Startups
            </span>
            <h2 className="text-[30px] font-medium leading-[1.18] tracking-[-0.03em] text-[#111111] sm:text-[44px] lg:text-[48px] text-balance">
              Stop sketching your idea. Start shipping it.
            </h2>
            <p className="mt-4 max-w-[580px] text-[15.5px] leading-[1.55] text-[#4b5563] sm:text-[17px]">
              We build the AI agents, mobile apps, web apps, AI/ML, and IoT
              systems needed to turn your idea into working software your users
              rely on.
            </p>
          </div>

          {/* 3-Pane Inline Booking Widget */}
          <div className="mx-auto mt-10 max-w-[920px] overflow-hidden rounded-2xl border border-[#dde0e8] bg-white shadow-[0_14px_38px_rgba(8,20,57,0.08)]">
            {step === "confirmed" ? (
              <div className="p-10 text-center space-y-4">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#dcfce7] text-[#16a34a]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h3 className="text-[24px] font-medium text-[#111111]">
                  Time Requested — Dec {selectedDay}, 2026 at{" "}
                  {selectedSlot ? formatSlot(selectedSlot, timeFormat) : ""}
                </h3>
                <p className="mx-auto max-w-[460px] text-[15px] text-[#4b5563]">
                  Thanks, {name}. We have logged your request ({timezone}) and
                  will confirm your Google Meet link by email at{" "}
                  <span className="font-medium text-[#111111]">{email}</span>{" "}
                  within one business day.
                </p>
                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setStep("pick");
                      setSelectedSlot(null);
                      setNotes("");
                    }}
                    className="rounded-lg border border-[#c5c9d4] px-4 py-2 text-[14px] font-medium text-[#111111] hover:bg-[#f8f9fc]"
                  >
                    Book another time
                  </button>
                </div>
              </div>
            ) : step === "details" && selectedSlot ? (
              <div className="grid grid-cols-1 md:grid-cols-12">
                <div className="md:col-span-5 border-b md:border-b-0 md:border-r border-[#e8ebf0] bg-[#f8f9fc] p-6 space-y-4">
                  <button
                    type="button"
                    onClick={() => setStep("pick")}
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#4b5563] hover:text-[#111111]"
                  >
                    <ArrowLeft className="h-4 w-4" />
                    <span>Back to calendar</span>
                  </button>
                  <div className="flex items-center gap-2.5 pt-2">
                    <img
                      src="/images/lasya-logo.png"
                      alt="Lasya AI Tech"
                      width={28}
                      height={28}
                      className="h-7 w-7 rounded object-contain"
                    />
                    <span className="text-[14px] font-medium text-[#4b5563]">
                      Lasya AI Tech
                    </span>
                  </div>
                  <h3 className="text-[20px] font-semibold text-[#111111]">
                    30 Min Meeting
                  </h3>
                  <div className="space-y-2 text-[13.5px] text-[#4b5563]">
                    <div className="flex items-center gap-2">
                      <CalendarDays className="h-4 w-4 text-[#5b6cf9]" />
                      <span>
                        Dec {selectedDay}, 2026 ·{" "}
                        {formatSlot(selectedSlot, timeFormat)}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Clock className="h-4 w-4 text-[#5b6cf9]" />
                      <span>30 min</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Video className="h-4 w-4 text-[#5b6cf9]" />
                      <span>Video call</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Globe className="h-4 w-4 text-[#5b6cf9]" />
                      <span>{timezone}</span>
                    </div>
                  </div>
                </div>

                <form onSubmit={handleBook} className="md:col-span-7 p-6 space-y-4">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-[13.5px] font-medium text-[#111111]"
                    >
                      Your name *
                    </label>
                    <input
                      id="booking-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-1.5 w-full rounded-lg border border-[#dde0e8] px-3.5 py-2.5 text-[14.5px] text-[#111111] focus:border-[#5b6cf9] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-[13.5px] font-medium text-[#111111]"
                    >
                      Email address *
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-1.5 w-full rounded-lg border border-[#dde0e8] px-3.5 py-2.5 text-[14.5px] text-[#111111] focus:border-[#5b6cf9] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="booking-notes"
                      className="block text-[13.5px] font-medium text-[#111111]"
                    >
                      What do you want to build?
                    </label>
                    <textarea
                      id="booking-notes"
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="AI agent, web app, mobile app, IoT, or MVP..."
                      className="mt-1.5 w-full rounded-lg border border-[#dde0e8] px-3.5 py-2.5 text-[14.5px] text-[#111111] focus:border-[#5b6cf9] focus:outline-none"
                    />
                  </div>

                  {errorMsg && (
                    <p className="text-[13px] text-[#dc2626]">{errorMsg}</p>
                  )}

                  <div className="flex items-center justify-end gap-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setStep("pick")}
                      className="rounded-lg border border-[#dde0e8] px-4 py-2.5 text-[14px] font-medium text-[#4b5563] hover:bg-[#f8f9fc]"
                    >
                      Back
                    </button>
                    <button
                      type="submit"
                      disabled={submitting}
                      className="btn-agency-primary px-5 py-2.5 text-[14px]"
                    >
                      {submitting ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" />
                          <span>Requesting...</span>
                        </>
                      ) : (
                        <>
                          <span>Request this time</span>
                          <ArrowRight className="h-4 w-4" />
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Pane: Host Info */}
                <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-[#e8ebf0] p-6 space-y-5">
                  <div className="flex items-center gap-2.5">
                    <img
                      src="/images/lasya-logo.png"
                      alt="Lasya AI Tech"
                      width={28}
                      height={28}
                      className="h-7 w-7 rounded-md object-contain"
                    />
                    <span className="text-[14px] font-medium text-[#4b5563]">
                      Lasya AI Tech
                    </span>
                  </div>

                  <div>
                    <h3 className="text-[20px] font-semibold text-[#111111]">
                      30 Min Meeting
                    </h3>
                    <p className="mt-2 text-[13.5px] leading-relaxed text-[#4b5563]">
                      Tell us what you want to build. Pick a time that suits you
                      and we confirm it by email.
                    </p>
                  </div>

                  <div className="space-y-2.5 text-[13.5px] text-[#4b5563]">
                    <div className="flex items-center gap-2.5">
                      <Clock className="h-4 w-4 text-[#5b6cf9]" />
                      <span>30 min</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Video className="h-4 w-4 text-[#5b6cf9]" />
                      <span>Video call</span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <Globe className="h-4 w-4 text-[#5b6cf9]" />
                      <select
                        aria-label="Select timezone"
                        value={timezone}
                        onChange={(e) => setTimezone(e.target.value)}
                        className="w-full rounded-md border border-[#dde0e8] bg-[#f8f9fc] px-2.5 py-1.5 text-[13px] text-[#111111] focus:border-[#5b6cf9] focus:outline-none"
                      >
                        {TIMEZONES.map((tz) => (
                          <option key={tz} value={tz}>
                            {tz}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                </div>

                {/* Middle Pane: Month Grid */}
                <div className="lg:col-span-5 border-b lg:border-b-0 lg:border-r border-[#e8ebf0] p-6">
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-[15px] font-semibold text-[#111111]">
                      December 2026
                    </span>
                    <span className="text-[12px] text-[#6b7280]">
                      Select a day
                    </span>
                  </div>

                  <div className="grid grid-cols-7 gap-1 text-center text-[11.5px] font-medium text-[#6b7280] mb-2">
                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(
                      (d) => (
                        <div key={d} className="py-1">
                          {d}
                        </div>
                      )
                    )}
                  </div>

                  <div className="grid grid-cols-7 gap-1.5 text-center">
                    {leadingBlanks.map((b) => (
                      <div key={`b-${b}`} />
                    ))}
                    {days.map((day) => {
                      const active = day === selectedDay;
                      const isPast = day < 11;
                      return (
                        <button
                          key={day}
                          type="button"
                          disabled={isPast}
                          onClick={() => setSelectedDay(day)}
                          className={`h-9 rounded-lg text-[13.5px] font-medium transition-colors ${
                            active
                              ? "bg-[#081439] text-white"
                              : isPast
                                ? "text-[#cbd5e1] cursor-not-allowed"
                                : "bg-[#f8f9fc] text-[#111111] hover:bg-[#edefff] hover:text-[#5b6cf9]"
                          }`}
                        >
                          {day}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Right Pane: Time Slots */}
                <div className="lg:col-span-3 p-6 flex flex-col">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[14px] font-semibold text-[#111111]">
                      Dec {selectedDay}
                    </span>
                    <div className="inline-flex rounded-md border border-[#dde0e8] bg-[#f8f9fc] p-0.5 text-[11.5px]">
                      <button
                        type="button"
                        onClick={() => setTimeFormat("12h")}
                        className={`rounded px-2 py-0.5 font-medium ${
                          timeFormat === "12h"
                            ? "bg-white text-[#111111] shadow-2xs"
                            : "text-[#6b7280]"
                        }`}
                      >
                        12h
                      </button>
                      <button
                        type="button"
                        onClick={() => setTimeFormat("24h")}
                        className={`rounded px-2 py-0.5 font-medium ${
                          timeFormat === "24h"
                            ? "bg-white text-[#111111] shadow-2xs"
                            : "text-[#6b7280]"
                        }`}
                      >
                        24h
                      </button>
                    </div>
                  </div>

                  <p className="mb-3 text-[11.5px] text-[#6b7280]">
                    Request a time. We confirm by email.
                  </p>

                  <div className="grid grid-cols-2 lg:grid-cols-1 gap-2 max-h-[240px] overflow-y-auto pr-1">
                    {SLOTS_24H.map((slot) => (
                      <button
                        key={slot}
                        type="button"
                        onClick={() => {
                          setSelectedSlot(slot);
                          setStep("details");
                        }}
                        className="rounded-lg border border-[#dde0e8] bg-white px-3 py-2 text-[13px] font-medium text-[#111111] transition-colors hover:border-[#5b6cf9] hover:bg-[#edefff] hover:text-[#5b6cf9]"
                      >
                        {formatSlot(slot, timeFormat)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="mt-6 text-center text-[13.5px] text-[#6b7280]">
            Prefer a detailed project scope?{" "}
            <Link
              href="/get-a-free-quote"
              className="font-medium text-[#111111] underline decoration-[#c5c9d4] underline-offset-4 hover:text-[#5b6cf9]"
            >
              Request a free written quote →
            </Link>
          </div>
        </Container>
      </div>
    </section>
  );
}
