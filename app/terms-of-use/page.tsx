import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SITE_INFO } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Terms of Service — Lasya AI Tech",
};

export default function TermsPage() {
  const sections = [
    {
      title: "Who We Are",
      body: "Lasya AI Tech is based in Hyderabad, India. We build AI agents, mobile apps, web applications and custom software.",
    },
    {
      title: "Using This Website",
      body: "Use the website only for lawful purposes. Do not try to disrupt it, gain unauthorised access to it, or submit false, harmful or automated entries through its forms.",
    },
    {
      title: "Services and Quotes",
      body: "Information on this website is general and is not an offer or a contract. Scope, timelines, deliverables, ownership and payment for any project are set out in a separate written agreement or proposal.",
    },
    {
      title: "Intellectual Property",
      body: "The text, branding, graphics and other material on this website belong to Lasya AI Tech or its licensors. Client project deliverables and source code ownership are governed by the executed project agreement.",
    },
    {
      title: "Governing Law & Contact",
      body: `These terms are governed by the laws of India. Questions may be sent to ${SITE_INFO.email}.`,
    },
  ];

  return (
    <section className="pt-[134px] pb-20 sm:pt-[152px]">
      <Container size="narrow">
        <span className="pill-gradient-border mb-4">Legal</span>
        <h1 className="text-[34px] font-medium tracking-[-0.03em] text-[#111111] sm:text-[44px]">
          Terms of Service
        </h1>
        <p className="mt-3 text-[16px] text-[#4b5563]">
          Terms for using the Lasya AI Tech website.
        </p>

        <div className="mt-10 space-y-6 rounded-2xl border border-[#dde0e8] bg-white p-6 sm:p-10 text-[15px] leading-[1.7] text-[#4b5563]">
          {sections.map((s) => (
            <div key={s.title}>
              <h2 className="text-[20px] font-medium text-[#111111]">
                {s.title}
              </h2>
              <p className="mt-2">{s.body}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
