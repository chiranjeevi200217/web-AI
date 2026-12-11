import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { SITE_INFO } from "@/lib/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy — Lasya AI Tech",
};

export default function PrivacyPolicyPage() {
  return (
    <section className="pt-[134px] pb-20 sm:pt-[152px]">
      <Container size="narrow">
        <span className="pill-gradient-border mb-4">Legal</span>
        <h1 className="text-[34px] font-medium tracking-[-0.03em] text-[#111111] sm:text-[44px]">
          Privacy Policy
        </h1>
        <p className="mt-3 text-[16px] text-[#4b5563]">
          How Lasya AI Tech collects, uses and protects your personal data.
        </p>

        <div className="mt-10 space-y-7 rounded-2xl border border-[#dde0e8] bg-white p-6 sm:p-10 text-[15px] leading-[1.7] text-[#4b5563]">
          <p>
            At Lasya AI Tech, we are committed to protecting your privacy and
            ensuring transparency in how we collect, use, and safeguard your
            personal data. By using our website and services, you agree to the
            terms outlined in this policy.
          </p>
          <div>
            <h2 className="text-[20px] font-medium text-[#111111]">
              Information We Collect
            </h2>
            <p className="mt-2">
              We collect standard technical telemetry (browser type, device
              details) to maintain performance and security, plus personal details
              you voluntarily provide through contact forms, meeting requests,
              quote requests, or newsletter signups.
            </p>
          </div>
          <div>
            <h2 className="text-[20px] font-medium text-[#111111]">
              How We Use Your Data
            </h2>
            <p className="mt-2">
              User-submitted information is used solely to respond to inquiries,
              schedule consultations, deliver requested quotes, or send our
              monthly engineering teardown if subscribed. We do not sell personal
              data or train third-party AI models on your confidential inputs.
            </p>
          </div>
          <div>
            <h2 className="text-[20px] font-medium text-[#111111]">
              Your Rights &amp; Contact
            </h2>
            <p className="mt-2">
              You may request access, correction, or deletion of your personal
              data at any time by writing to{" "}
              <a
                href={SITE_INFO.socials.email}
                className="font-medium text-[#5b6cf9] hover:underline"
              >
                {SITE_INFO.email}
              </a>
              .
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
