import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { ProductsCatalog } from "@/components/sections/Products";
import { ContactCTA } from "@/components/sections/ContactCTA";

export const metadata: Metadata = {
  title: "Products | Lasya AI Tech",
  description:
    "26 websites, web apps, and mobile apps designed, built, and operated by Lasya AI Tech.",
};

export default function ProductsPage() {
  return (
    <>
      <section className="bg-brick-grid pt-[134px] pb-16 sm:pt-[152px] sm:pb-20 border-b border-[#dde0e8]">
        <Container>
          <div className="mx-auto max-w-[760px] text-center">
            <span className="pill-gradient-border mb-5">Our Products</span>
            <h1 className="text-[34px] font-medium leading-[1.15] tracking-[-0.035em] text-[#111111] sm:text-[50px] lg:text-[58px] text-balance">
              Products we have built and run.
            </h1>
            <p className="mt-5 text-[16px] leading-[1.6] text-[#4b5563] sm:text-[18px]">
              Websites, web apps and mobile apps we designed, built and run,
              from everyday utilities to full SaaS platforms.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-agency-primary">
                <span>Build Something Like This</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#browse-all"
                className="inline-flex items-center gap-2 rounded-lg border border-[#c5c9d4] bg-white px-5 py-3 text-[15px] font-medium text-[#111111] hover:bg-[#f8f9fc]"
              >
                <span>Browse All 26</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div className="mt-12 grid grid-cols-2 gap-6 text-center sm:grid-cols-4 max-w-[820px] mx-auto">
            {[
              { value: "26", label: "Products we have built" },
              { value: "25", label: "Available on the web" },
              { value: "17", label: "With a mobile version" },
              { value: "3", label: "Listed for Mac" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-[#dde0e8] bg-white p-5"
              >
                <div className="text-[32px] font-medium text-[#5b6cf9]">
                  {stat.value}
                </div>
                <div className="mt-1 text-[13px] text-[#4b5563]">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <div className="py-20">
        <ProductsCatalog />
      </div>

      <ContactCTA />
    </>
  );
}
