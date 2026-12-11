"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Linkedin, Instagram, Facebook, Mail, Check, Loader2 } from "lucide-react";
import { SITE_INFO } from "@/lib/data/site";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [feedback, setFeedback] = useState("");

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setStatus("loading");
    setFeedback("");

    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) {
        setStatus("error");
        setFeedback(data.error || "Please enter a valid work email.");
        return;
      }
      setStatus("success");
      setFeedback(data.message || "Subscribed! Look out for next month's teardown.");
      setEmail("");
    } catch {
      setStatus("error");
      setFeedback("Network error. Please try again.");
    }
  };

  return (
    <footer className="bg-[#f1f2f6] px-4 pb-10 pt-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-[1160px] rounded-[24px] border border-[#dde0e8] bg-brick-grid p-8 shadow-[0_6px_24px_rgba(0,0,0,0.03)] sm:p-12 lg:p-14">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Brand & Newsletter Column */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-6">
            <div>
              <Link href="/" className="inline-flex items-center gap-2.5">
                <img
                  src="/images/lasya-logo.png"
                  alt="Lasya AI Tech"
                  width={30}
                  height={30}
                  className="h-[30px] w-[30px] rounded-lg object-contain"
                />
                <span className="text-[20px] font-semibold tracking-[-0.02em] text-[#111111]">
                  {SITE_INFO.name}
                </span>
              </Link>
              <p className="mt-4 max-w-[380px] text-[14.5px] leading-[1.6] text-[#4b5563]">
                Lasya AI Tech builds AI agents, mobile apps, web apps, AI/ML, IoT
                and custom software on any technology stack, with one senior team
                based in Hyderabad, India.
              </p>
            </div>

            {/* Newsletter Box */}
            <div className="max-w-[380px]">
              <p className="mb-2.5 text-[13px] font-medium text-[#111111]">
                One teardown of a real automation, every month.
              </p>
              <form onSubmit={handleSubscribe} className="flex gap-2">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  aria-label="Work email for monthly automation teardown"
                  className="w-full rounded-lg border border-[#dde0e8] bg-white px-3.5 py-2.5 text-[14px] text-[#111111] placeholder:text-[#9ca3af] focus:border-[#5b6cf9] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#081439] px-4 py-2.5 text-[13.5px] font-medium text-white transition-colors hover:bg-[#0f225c] disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : status === "success" ? (
                    <>
                      <Check className="h-4 w-4 text-[#4ade80]" />
                      <span>Joined</span>
                    </>
                  ) : (
                    <span>Subscribe</span>
                  )}
                </button>
              </form>
              {feedback && (
                <p
                  className={`mt-2 text-[12.5px] ${
                    status === "error" ? "text-[#dc2626]" : "text-[#16a34a]"
                  }`}
                >
                  {feedback}
                </p>
              )}
            </div>

            <div className="space-y-1 text-[13.5px] text-[#6b7280]">
              <p>{SITE_INFO.copyright}</p>
              <p>
                Email:{" "}
                <a
                  href={SITE_INFO.socials.email}
                  className="font-medium text-[#111111] hover:text-[#5b6cf9]"
                >
                  {SITE_INFO.email}
                </a>{" "}
                · {SITE_INFO.location}
              </p>
            </div>
          </div>

          {/* Menu Column */}
          <div className="lg:col-span-3 lg:pl-8">
            <h3 className="text-[14px] font-medium text-[#9ca3af] mb-4">Menu</h3>
            <ul className="space-y-2.5 text-[14.5px] text-[#111111]">
              <li>
                <Link href="/" className="hover:text-[#5b6cf9] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-[#5b6cf9] transition-colors">
                  About
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-[#5b6cf9] transition-colors">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-[#5b6cf9] transition-colors">
                  Products
                </Link>
              </li>
              <li>
                <Link href="/process" className="hover:text-[#5b6cf9] transition-colors">
                  Process
                </Link>
              </li>
              <li>
                <Link href="/casestudies" className="hover:text-[#5b6cf9] transition-colors">
                  Case Studies
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-[#5b6cf9] transition-colors">
                  Blog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-[#5b6cf9] transition-colors">
                  Contact
                </Link>
              </li>
              <li>
                <Link
                  href="/get-a-free-quote"
                  className="hover:text-[#5b6cf9] transition-colors"
                >
                  Get a Free Quote
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal Column */}
          <div className="lg:col-span-2">
            <h3 className="text-[14px] font-medium text-[#9ca3af] mb-4">Legal</h3>
            <ul className="space-y-2.5 text-[14.5px] text-[#111111]">
              <li>
                <Link
                  href="/privacy-policy"
                  className="hover:text-[#5b6cf9] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-of-use"
                  className="hover:text-[#5b6cf9] transition-colors"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/cookie-policy"
                  className="hover:text-[#5b6cf9] transition-colors"
                >
                  Cookie Policy
                </Link>
              </li>
            </ul>
          </div>

          {/* Social Links 2x2 Grid */}
          <div className="lg:col-span-2">
            <h3 className="text-[14px] font-medium text-[#9ca3af] mb-4">Links</h3>
            <div className="grid grid-cols-4 lg:grid-cols-2 gap-2.5 w-fit">
              <a
                href={SITE_INFO.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Lasya AI Tech on LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#dde0e8] bg-[#f8f9fc] text-[#4b5563] transition-all hover:border-[#5b6cf9] hover:text-[#5b6cf9]"
              >
                <Linkedin className="h-4.5 w-4.5" />
              </a>
              <a
                href={SITE_INFO.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Lasya AI Tech on Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#dde0e8] bg-[#f8f9fc] text-[#4b5563] transition-all hover:border-[#5b6cf9] hover:text-[#5b6cf9]"
              >
                <Instagram className="h-4.5 w-4.5" />
              </a>
              <a
                href={SITE_INFO.socials.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Lasya AI Tech on Facebook"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#dde0e8] bg-[#f8f9fc] text-[#4b5563] transition-all hover:border-[#5b6cf9] hover:text-[#5b6cf9]"
              >
                <Facebook className="h-4.5 w-4.5" />
              </a>
              <a
                href={SITE_INFO.socials.email}
                aria-label="Email Lasya AI Tech"
                className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#dde0e8] bg-[#f8f9fc] text-[#4b5563] transition-all hover:border-[#5b6cf9] hover:text-[#5b6cf9]"
              >
                <Mail className="h-4.5 w-4.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
