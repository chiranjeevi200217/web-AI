"use client";

import React, { useState } from "react";
import { ArrowRight, CheckCircle2, Loader2, Mail, MapPin, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { FAQ } from "@/components/sections/FAQ";
import { SITE_INFO } from "@/lib/data/site";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, description }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Please check your inputs and try again.");
        return;
      }
      setStatus("success");
      setFeedback(data.message);
      setName("");
      setEmail("");
      setDescription("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please email hello@lasyaaitech.com.");
    }
  };

  return (
    <>
      <section className="pt-[134px] pb-16 sm:pt-[152px] sm:pb-20">
        <Container size="narrow">
          {/* AgencyGTM Contact Top Header */}
          <div className="space-y-4">
            <h1 className="text-[36px] font-medium leading-[1.15] tracking-[-0.03em] text-[#111111] sm:text-[48px]">
              Get In Touch
            </h1>
            <p className="max-w-[660px] text-[16px] leading-[1.6] text-[#4b5563]">
              We build AI agents, mobile apps, web applications, AI/ML, and IoT
              systems on any stack from Hyderabad, India. Tell us about your
              goals, and we will reply within one business day.
            </p>
            <div className="pt-1 flex flex-wrap items-center gap-4">
              <a href="#calendar" className="btn-agency-primary">
                <span>Or, Book a Call</span>
                <ArrowRight className="h-4 w-4" />
              </a>
              <div className="flex flex-wrap items-center gap-4 text-[13.5px] text-[#4b5563]">
                <span className="inline-flex items-center gap-1.5">
                  <Mail className="h-4 w-4 text-[#5b6cf9]" />
                  {SITE_INFO.email}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-[#5b6cf9]" />
                  {SITE_INFO.location}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-4 w-4 text-[#5b6cf9]" />
                  {SITE_INFO.replySla}
                </span>
              </div>
            </div>
          </div>

          {/* Gradient-Framed Contact Form matching AgencyGTM /contact */}
          <div className="mt-12 rounded-[22px] p-5 sm:p-8 bg-gradient-to-br from-[#3b82f6]/55 via-[#cbdcec]/65 to-[#f5c240]/60 shadow-[0_14px_40px_rgba(19,116,255,0.1)]">
            <div className="mx-auto max-w-[540px] rounded-2xl bg-white p-6 sm:p-8 shadow-sm">
              {status === "success" ? (
                <div className="py-8 text-center space-y-3">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#dcfce7] text-[#16a34a]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h2 className="text-[22px] font-medium text-[#111111]">
                    Inquiry received
                  </h2>
                  <p className="text-[14.5px] text-[#4b5563]">{feedback}</p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-2 rounded-lg border border-[#c5c9d4] px-4 py-2 text-[13.5px] font-medium text-[#111111]"
                  >
                    Send another message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-[14px] font-medium text-[#111111]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your full name"
                      className="mt-2 w-full rounded-lg border border-[#e5e7eb] bg-[#f4f5f7] px-4 py-3 text-[15px] text-[#111111] placeholder:text-[#9ca3af] focus:border-[#5b6cf9] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-[14px] font-medium text-[#111111]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="mt-2 w-full rounded-lg border border-[#e5e7eb] bg-[#f4f5f7] px-4 py-3 text-[15px] text-[#111111] placeholder:text-[#9ca3af] focus:border-[#5b6cf9] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-description"
                      className="block text-[14px] font-medium text-[#111111]"
                    >
                      Description
                    </label>
                    <textarea
                      id="contact-description"
                      required
                      rows={4}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Describe what you want to build, your timeline, or workflow..."
                      className="mt-2 w-full rounded-lg border border-[#e5e7eb] bg-[#f4f5f7] px-4 py-3 text-[15px] text-[#111111] placeholder:text-[#9ca3af] focus:border-[#5b6cf9] focus:bg-white focus:outline-none"
                    />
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
                        <span>Sending...</span>
                      </>
                    ) : (
                      <span>Submit</span>
                    )}
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* What Happens Next */}
          <div className="mt-14">
            <div className="text-[12.5px] font-semibold uppercase tracking-wider text-[#5b6cf9]">
              What Happens Next
            </div>
            <h2 className="mt-1 text-[26px] font-medium tracking-tight text-[#111111]">
              From message to build plan
            </h2>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {[
                {
                  num: "1",
                  title: "You tell us the goal",
                  desc: "Pick a time below or email hello@lasyaaitech.com. A few lines about what you want to build is enough.",
                },
                {
                  num: "2",
                  title: "We look at your workflow",
                  desc: "On a 30 minute call we challenge your assumptions and say what is worth building first.",
                },
                {
                  num: "3",
                  title: "You get a fixed scope",
                  desc: "Spec, data access and guardrails are agreed in writing, with the quote fixed, before we build.",
                },
              ].map((step) => (
                <div
                  key={step.num}
                  className="rounded-2xl border border-[#dde0e8] bg-white p-5"
                >
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-[#5b6cf9] text-[13px] font-semibold text-white">
                    {step.num}
                  </span>
                  <h3 className="mt-3 text-[16px] font-medium text-[#111111]">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-[#4b5563]">
                    {step.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <ContactCTA />
      <FAQ />
    </>
  );
}
