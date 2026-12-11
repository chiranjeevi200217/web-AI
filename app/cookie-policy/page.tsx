import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SITE_INFO } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Cookie Policy | Lasya AI Tech",
};

export default function CookiePolicyPage() {
  return (
    <section className="pt-[134px] pb-20 sm:pt-[152px]">
      <Container size="narrow">
        <span className="pill-gradient-border mb-4">Legal</span>
        <h1 className="text-[34px] font-medium tracking-[-0.03em] text-[#111111] sm:text-[44px]">
          Cookie Policy
        </h1>
        <p className="mt-3 text-[16px] text-[#4b5563]">
          How Lasya AI Tech uses essential and preference cookies.
        </p>

        <div className="mt-10 space-y-6 rounded-2xl border border-[#dde0e8] bg-white p-6 sm:p-10 text-[15px] leading-[1.7] text-[#4b5563]">
          <p>
            We keep cookie usage minimal. Essential session storage or cookies
            support form submissions, navigation preferences, and site security.
          </p>
          <p>
            You can control or clear cookies anytime through your browser
            settings. Questions regarding our cookie practices can be directed
            to{" "}
            <a
              href={SITE_INFO.socials.email}
              className="font-medium text-[#5b6cf9] hover:underline"
            >
              {SITE_INFO.email}
            </a>
            .
          </p>
        </div>
      </Container>
    </section>
  );
}
