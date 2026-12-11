"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, MapPin, ShieldCheck, Sparkles, Users, Award } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { CLIENT_METRICS, STUDIO_PRINCIPLES } from "@/lib/data/site";
import { HOME_PRODUCT_STRIP } from "@/lib/data/products";

function AnimatedCounter({
  target,
  suffix,
}: {
  target: number;
  suffix: string;
}) {
  // Start with the real target so SSR & first paint never show "0"
  const [count, setCount] = useState(target);
  const hasAnimated = useRef(false);
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = elRef.current;
    if (!node || hasAnimated.current) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const start = Math.max(1, Math.floor(target * 0.4));
          const duration = 700;
          const startTime = performance.now();

          const step = (now: number) => {
            const progress = Math.min(1, (now - startTime) / duration);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(start + (target - start) * eased));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div
      ref={elRef}
      className="text-[36px] font-medium leading-none tracking-[-0.03em] text-[#5b6cf9] sm:text-[44px]"
    >
      {count}
      {suffix && (
        <span className={suffix.length > 2 ? "ml-1 text-[28px] sm:text-[34px]" : ""}>
          {suffix}
        </span>
      )}
    </div>
  );
}

export function ClientsMetricsSection() {
  return (
    <section id="clients" className="bg-[#e9ebf0]/75 py-16 sm:py-20 border-b border-[#dde0e8]">
      <Container>
        <p className="text-center text-[14.5px] font-medium text-[#6b7280]">
          Products we have designed, built and run
        </p>

        {/* 4x3 Clean Grid matching AgencyGTM client logo grid */}
        <div className="relative mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-[#dde0e8] bg-[#dde0e8] sm:grid-cols-3 lg:grid-cols-4">
          {HOME_PRODUCT_STRIP.map((prod) => (
            <a
              key={prod.name}
              href={`${prod.url}?utm_source=lasyaaitech.com&utm_medium=referral&utm_campaign=products&utm_content=home-product-list`}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex h-[88px] items-center justify-center bg-[#f6f7fb] px-4 transition-colors hover:bg-white"
            >
              <span className="text-[16px] font-semibold tracking-tight text-[#8b93a5] transition-colors group-hover:text-[#111111]">
                {prod.name}
              </span>
              {prod.hasCase && (
                <span className="absolute bottom-2 right-2.5 rounded border border-[#c7d2fe] bg-[#eef2ff] px-1.5 py-0.5 text-[10px] font-medium text-[#5b6cf9]">
                  Live
                </span>
              )}
              <ArrowUpRight className="ml-1 h-3.5 w-3.5 text-[#9ca3af] opacity-0 transition-opacity group-hover:opacity-100" />
            </a>
          ))}
        </div>

        {/* 4-Column Metrics Row */}
        <div className="mt-12 grid grid-cols-2 gap-8 text-center lg:grid-cols-4">
          {CLIENT_METRICS.map((metric) => (
            <div key={metric.label} className="flex flex-col items-center gap-2">
              <AnimatedCounter target={metric.value} suffix={metric.suffix} />
              <p className="max-w-[190px] text-[13.5px] leading-snug text-[#4b5563]">
                {metric.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function StudioPrinciplesSection() {
  const icons = [Sparkles, ShieldCheck, Users, Award];

  return (
    <section id="team" className="py-20 sm:py-24">
      <Container>
        <SectionHeader
          badge={STUDIO_PRINCIPLES.eyebrow}
          title={STUDIO_PRINCIPLES.heading}
        />

        {/* Top Split Studio Card matching Founder Spotlight in AgencyGTM */}
        <div className="mt-12 rounded-[20px] border border-[#dde0e8] bg-white p-6 shadow-[0_4px_20px_rgba(0,0,0,0.03)] sm:p-10">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7 flex flex-col justify-between gap-8">
              <p className="text-[16px] leading-[1.65] text-[#4b5563] sm:text-[17.5px]">
                {STUDIO_PRINCIPLES.body}
              </p>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 border-t border-[#e8ebf0] pt-6">
                {STUDIO_PRINCIPLES.stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-[28px] font-medium tracking-[-0.02em] text-[#5b6cf9] sm:text-[32px]">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-[13.5px] text-[#4b5563]">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="frame-gradient-full">
                <div className="relative overflow-hidden rounded-[16px] bg-gradient-to-br from-[#081439] via-[#102259] to-[#1e3a8a] p-6 text-white min-h-[260px] flex flex-col justify-between">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-[12px] font-medium text-white/90 backdrop-blur-sm">
                      <MapPin className="h-3.5 w-3.5 text-[#f5c240]" />
                      HITEC City, Hyderabad
                    </span>
                    <img
                      src="/images/lasya-logo.png"
                      alt="Lasya AI Tech"
                      width={28}
                      height={28}
                      className="h-7 w-7 rounded-md bg-white p-0.5 object-contain"
                    />
                  </div>

                  <div className="my-6 space-y-2">
                    <p className="text-[22px] font-medium leading-snug tracking-tight">
                      One senior engineering squad. Zero outsourcing hand-offs.
                    </p>
                    <p className="text-[13.5px] text-white/75">
                      Reply to every inquiry in under one business day.
                    </p>
                  </div>

                  <div className="rounded-xl bg-white px-4 py-3 text-[#111111] shadow-md flex items-center justify-between">
                    <div>
                      <div className="text-[14px] font-semibold">Lasya AI Tech</div>
                      <div className="text-[12px] text-[#6b7280]">
                        Hyderabad, India · Global Delivery
                      </div>
                    </div>
                    <Link
                      href="/about"
                      className="text-[12.5px] font-medium text-[#5b6cf9] hover:underline"
                    >
                      Our Story →
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Rules Grid */}
        <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STUDIO_PRINCIPLES.rules.map((rule, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={rule.title}
                className="group relative overflow-hidden rounded-2xl border border-[#dde0e8] bg-gradient-to-b from-[#111827] via-[#0c152d] to-[#030817] p-6 text-white min-h-[220px] flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/10 text-[#93c5fd]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <span className="text-[11px] font-medium uppercase tracking-wider text-white/50">
                    0{idx + 1}
                  </span>
                </div>

                <div>
                  <div className="text-[11.5px] font-medium text-[#93c5fd]">
                    {rule.role}
                  </div>
                  <h3 className="mt-1 text-[18px] font-medium tracking-tight text-white">
                    {rule.title}
                  </h3>
                  <p className="mt-1.5 text-[13.5px] leading-relaxed text-white/75">
                    {rule.subtitle}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
