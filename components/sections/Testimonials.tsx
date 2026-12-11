"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, ChevronLeft, ChevronRight, Quote, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { FEATURED_PRODUCTS } from "@/lib/data/products";
import { CLIENT_QUOTES } from "@/lib/data/site";

export function Testimonials() {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const topFour = [
    FEATURED_PRODUCTS[0], // Mediaextractr
    FEATURED_PRODUCTS[1], // SpendixAI
    FEATURED_PRODUCTS[2], // Sociquza
    FEATURED_PRODUCTS[5], // Keycrew
  ];

  const activeQuote = CLIENT_QUOTES[quoteIdx];

  const prevQuote = () =>
    setQuoteIdx((i) => (i - 1 + CLIENT_QUOTES.length) % CLIENT_QUOTES.length);
  const nextQuote = () =>
    setQuoteIdx((i) => (i + 1) % CLIENT_QUOTES.length);

  return (
    <section
      id="testimonials"
      className="bg-[#e9ebf0] py-20 sm:py-24 border-y border-[#dde0e8]"
    >
      <Container>
        <SectionHeader
          badge="Our Products"
          title="26+ products we have built and run"
        />

        {/* Row 1: 4-Column Product Showcase Cards matching AgencyGTM 4-card portrait grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {topFour.map((product) => (
            <a
              key={product.id}
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-[280px] flex-col justify-between overflow-hidden rounded-2xl border border-[#dde0e8] bg-gradient-to-b from-[#ffffff] via-[#f1f3f8] to-[#081439] p-5 shadow-sm transition-transform duration-200 hover:-translate-y-1"
            >
              {/* Top-left gradient-bordered icon badge */}
              <div className="flex items-start justify-between">
                <div className="rounded-xl p-[2px] bg-gradient-to-br from-[#3b82f6] to-[#f5c240] shadow-sm">
                  <div className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-white text-[14px] font-bold text-[#081439]">
                    {product.name.slice(0, 2).toUpperCase()}
                  </div>
                </div>

                <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-[#4b5563] border border-[#dde0e8]">
                  {product.platforms.join(" · ")}
                </span>
              </div>

              {/* Center subtle product summary */}
              <p className="my-auto text-[13px] leading-relaxed text-[#4b5563] line-clamp-3">
                {product.description}
              </p>

              {/* Bottom dark scrim footer matching AgencyGTM video portrait cards */}
              <div className="relative z-10 -mx-5 -mb-5 flex items-end justify-between bg-gradient-to-t from-[#030817] via-[#081439]/90 to-transparent px-5 pb-5 pt-8 text-white">
                <div>
                  <div className="text-[16px] font-medium">{product.name}</div>
                  <div className="text-[12.5px] text-white/75">{product.tag}</div>
                </div>
                <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/25 bg-white/10 transition-colors group-hover:bg-white group-hover:text-[#081439]">
                  <ArrowUpRight className="h-4 w-4" />
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* Row 2: 65% / 35% Bento Split */}
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left 65% Quote Carousel Card */}
          <div className="lg:col-span-8 relative overflow-hidden rounded-2xl border border-[#dde0e8] bg-white p-7 sm:p-10 flex flex-col justify-between min-h-[260px]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-16 -right-10 h-[240px] w-[280px] rounded-full bg-gradient-to-tr from-[#3b82f6]/25 via-[#cbdcec]/35 to-[#f5c240]/30 blur-2xl"
            />

            <div className="relative z-10 max-w-[540px]">
              <Quote className="h-7 w-7 text-[#cbd5e1]" />
              <p className="mt-4 text-[20px] font-medium leading-[1.35] tracking-[-0.02em] text-[#111111] sm:text-[24px]">
                {activeQuote.quote}
              </p>
              <div className="mt-5">
                <div className="text-[14.5px] font-medium text-[#111111]">
                  {activeQuote.author}
                </div>
                <div className="text-[13px] text-[#6b7280]">
                  {activeQuote.role}
                </div>
              </div>
            </div>

            <div className="relative z-10 mt-6 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={prevQuote}
                  aria-label="Previous testimonial"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#dde0e8] bg-[#f1f3f8] text-[#4b5563] transition-colors hover:bg-[#081439] hover:text-white"
                >
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={nextQuote}
                  aria-label="Next testimonial"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-[#dde0e8] bg-[#f1f3f8] text-[#4b5563] transition-colors hover:bg-[#081439] hover:text-white"
                >
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              <span className="rounded-full border border-[#dde0e8] bg-[#f8f9fc] px-3 py-1 text-[12px] font-medium text-[#5b6cf9]">
                {activeQuote.metric}
              </span>
            </div>
          </div>

          {/* Right 35% Stats & Live Products Card */}
          <div className="lg:col-span-4 rounded-2xl border border-[#dde0e8] bg-[#f1f3f8] p-6 sm:p-7 flex flex-col justify-between">
            <div className="text-center">
              <div className="text-[38px] font-medium leading-none tracking-tight text-[#111111]">
                26+
              </div>
              <p className="mt-2 text-[13.5px] text-[#6b7280]">
                Products Built &amp; 35+ Projects Delivered
              </p>
            </div>

            <div className="my-5 grid grid-cols-2 gap-2.5">
              {[
                "SpendixAI",
                "Mediaextractr",
                "Sociquza",
                "Keycrew",
                "TryPDFKit",
                "Calcylator",
              ].map((name) => (
                <div
                  key={name}
                  className="flex items-center gap-2 rounded-xl border border-[#dde0e8] bg-white px-3 py-2 text-[12.5px] font-medium text-[#111111] shadow-2xs"
                >
                  <Sparkles className="h-3.5 w-3.5 shrink-0 text-[#5b6cf9]" />
                  <span className="truncate">{name}</span>
                </div>
              ))}
            </div>

            <Link
              href="/products"
              className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl border border-[#c5c9d4] bg-white px-4 py-2.5 text-[13.5px] font-medium text-[#111111] transition-colors hover:border-[#081439]"
            >
              <span>Browse All 26 Products</span>
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </Container>
    </section>
  );
}
