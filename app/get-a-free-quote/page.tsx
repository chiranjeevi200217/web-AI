"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, Loader2 } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SITE_INFO } from "@/lib/data/site";

const SERVICE_OPTIONS = [
  "Web application",
  "Mobile app",
  "AI agent or automation",
  "AI/ML or IoT solution",
  "UI/UX design",
  "HRMS, CRM or ERP",
  "Startup MVP",
];

const BUDGET_OPTIONS = [
  "Under $10k",
  "$10k – $20k",
  "$20k – $50k",
  "$50k+",
  "Not sure yet",
];

const TIMELINE_OPTIONS = [
  "As soon as possible",
  "1 – 3 months",
  "3 – 6 months",
  "Flexible",
];

export default function FreeQuotePage() {
  const [selectedServices, setSelectedServices] = useState<string[]>([
    "AI agent or automation",
  ]);
  const [budget, setBudget] = useState("Not sure yet");
  const [timeline, setTimeline] = useState("1 – 3 months");
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const toggleService = (svc: string) => {
    setSelectedServices((prev) =>
      prev.includes(svc) ? prev.filter((s) => s !== svc) : [...prev, svc]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          phone,
          description: `[Services: ${selectedServices.join(", ")} | Budget: ${budget} | Timeline: ${timeline}] ${message}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Please complete required fields.");
        return;
      }
      setStatus("success");
      setFeedback(data.message);
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  };

  return (
    <section className="pt-[134px] pb-20 sm:pt-[152px]">
      <Container size="narrow">
        <div className="space-y-4">
          <span className="pill-gradient-border">
            Form Q-01 · Free · No obligation
          </span>
          <h1 className="text-[36px] font-medium leading-[1.15] tracking-[-0.03em] text-[#111111] sm:text-[48px]">
            Get a free quote.
          </h1>
          <p className="text-[16px] leading-[1.6] text-[#4b5563]">
            Tell us what you want to build. We review every request and reply
            with a clear plan and estimate within one business day.
          </p>
          <div className="flex flex-wrap gap-6 text-[13.5px] text-[#4b5563] pt-1">
            <span>
              Email: <strong className="text-[#111111]">{SITE_INFO.email}</strong>
            </span>
            <span>
              Office: <strong className="text-[#111111]">{SITE_INFO.location}</strong>
            </span>
            <span>
              Reply: <strong className="text-[#111111]">{SITE_INFO.replySla}</strong>
            </span>
          </div>
        </div>

        <div className="mt-10 frame-gradient-full">
          <div className="rounded-[16px] bg-white p-6 sm:p-10">
            {status === "success" ? (
              <div className="py-10 text-center space-y-3">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#dcfce7] text-[#16a34a]">
                  <CheckCircle2 className="h-6 w-6" />
                </div>
                <h2 className="text-[22px] font-medium text-[#111111]">
                  Quote request submitted
                </h2>
                <p className="text-[15px] text-[#4b5563]">{feedback}</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* 01 Services */}
                <div>
                  <label className="block text-[14px] font-semibold text-[#111111]">
                    01 · What do you need?
                  </label>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {SERVICE_OPTIONS.map((svc) => {
                      const active = selectedServices.includes(svc);
                      return (
                        <button
                          key={svc}
                          type="button"
                          onClick={() => toggleService(svc)}
                          className={`rounded-lg border px-3.5 py-2 text-[13.5px] font-medium transition-colors ${
                            active
                              ? "border-[#5b6cf9] bg-[#edefff] text-[#5b6cf9]"
                              : "border-[#dde0e8] bg-[#f8f9fc] text-[#4b5563] hover:text-[#111111]"
                          }`}
                        >
                          {svc}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* 02 Details */}
                <div>
                  <label
                    htmlFor="quote-message"
                    className="block text-[14px] font-semibold text-[#111111]"
                  >
                    02 · Tell us about the project
                  </label>
                  <textarea
                    id="quote-message"
                    required
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="What are you building, who is it for, and what should it do?"
                    className="mt-2.5 w-full rounded-lg border border-[#dde0e8] bg-[#f8f9fc] px-4 py-3 text-[15px] text-[#111111] focus:border-[#5b6cf9] focus:bg-white focus:outline-none"
                  />
                </div>

                {/* 03 Budget */}
                <div>
                  <label className="block text-[14px] font-semibold text-[#111111]">
                    03 · Budget
                  </label>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {BUDGET_OPTIONS.map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setBudget(b)}
                        className={`rounded-lg border px-3.5 py-2 text-[13.5px] font-medium ${
                          budget === b
                            ? "border-[#081439] bg-[#081439] text-white"
                            : "border-[#dde0e8] bg-white text-[#4b5563]"
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 04 Timeline */}
                <div>
                  <label className="block text-[14px] font-semibold text-[#111111]">
                    04 · Timeline
                  </label>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {TIMELINE_OPTIONS.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setTimeline(t)}
                        className={`rounded-lg border px-3.5 py-2 text-[13.5px] font-medium ${
                          timeline === t
                            ? "border-[#081439] bg-[#081439] text-white"
                            : "border-[#dde0e8] bg-white text-[#4b5563]"
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 05 Contact Details */}
                <div>
                  <div className="text-[14px] font-semibold text-[#111111] mb-3">
                    05 · Your details
                  </div>
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name *"
                      className="rounded-lg border border-[#dde0e8] bg-[#f8f9fc] px-4 py-3 text-[14.5px] text-[#111111] focus:border-[#5b6cf9] focus:bg-white focus:outline-none"
                    />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Work email *"
                      className="rounded-lg border border-[#dde0e8] bg-[#f8f9fc] px-4 py-3 text-[14.5px] text-[#111111] focus:border-[#5b6cf9] focus:bg-white focus:outline-none"
                    />
                    <input
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Company name"
                      className="rounded-lg border border-[#dde0e8] bg-[#f8f9fc] px-4 py-3 text-[14.5px] text-[#111111] focus:border-[#5b6cf9] focus:bg-white focus:outline-none"
                    />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone (optional)"
                      className="rounded-lg border border-[#dde0e8] bg-[#f8f9fc] px-4 py-3 text-[14.5px] text-[#111111] focus:border-[#5b6cf9] focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                {status === "error" && (
                  <p className="text-[13.5px] text-[#dc2626]">{feedback}</p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="btn-agency-primary w-full justify-center"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Get my free quote</span>
                      <ArrowUpRight className="h-4 w-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
