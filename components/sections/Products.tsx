"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, Globe, Smartphone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import {
  ALL_PRODUCTS,
  FEATURED_PRODUCTS,
  ProductCategory,
} from "@/lib/data/products";

const CATEGORIES: ("All" | ProductCategory)[] = [
  "All",
  "Business",
  "Creator tools",
  "Productivity",
  "Health & habits",
  "On the go",
];

export function ProductsCatalog() {
  const [selectedCategory, setSelectedCategory] = useState<"All" | ProductCategory>("All");

  const filtered =
    selectedCategory === "All"
      ? ALL_PRODUCTS
      : ALL_PRODUCTS.filter((p) => p.category === selectedCategory);

  const countFor = (cat: "All" | ProductCategory) =>
    cat === "All"
      ? ALL_PRODUCTS.length
      : ALL_PRODUCTS.filter((p) => p.category === cat).length;

  return (
    <div className="space-y-20">
      {/* Featured 6 Products */}
      <section>
        <Container>
          <SectionHeader
            badge="Featured Products"
            title="Flagship apps built and operated by our studio."
            subtitle="Six live websites and mobile products our senior team uses to test new AI, web, and UX ideas in production."
          />

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {FEATURED_PRODUCTS.map((product) => (
              <div
                key={product.id}
                className="flex flex-col justify-between rounded-2xl border border-[#dde0e8] bg-white p-6 shadow-[0_4px_16px_rgba(0,0,0,0.03)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(8,20,57,0.07)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-md bg-[#edefff] px-2.5 py-1 text-[12px] font-medium text-[#5b6cf9]">
                      {product.tag}
                    </span>
                    <div className="flex items-center gap-1.5 text-[11.5px] text-[#6b7280]">
                      {product.platforms.includes("Web") && (
                        <Globe className="h-3.5 w-3.5" />
                      )}
                      {product.platforms.some((pl) => pl !== "Web") && (
                        <Smartphone className="h-3.5 w-3.5" />
                      )}
                      <span>{product.platforms.join(" · ")}</span>
                    </div>
                  </div>

                  <h3 className="mt-4 text-[22px] font-medium tracking-tight text-[#111111]">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-[14.5px] leading-[1.55] text-[#4b5563]">
                    {product.description}
                  </p>

                  {product.highlights && (
                    <ul className="mt-4 space-y-1.5 border-t border-[#f1f2f6] pt-4">
                      {product.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-center gap-2 text-[13px] text-[#4b5563]"
                        >
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#5b6cf9]" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <a
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center justify-between rounded-xl border border-[#dde0e8] bg-[#f8f9fc] px-4 py-2.5 text-[13.5px] font-medium text-[#111111] transition-colors hover:border-[#5b6cf9] hover:bg-[#edefff] hover:text-[#5b6cf9]"
                >
                  <span>{product.ctaLabel}</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* Filterable All Products Grid */}
      <section id="browse-all">
        <Container>
          <SectionHeader
            badge="All 20 Products"
            title="Explore every tool in the catalog."
          />

          <div className="mt-8 flex flex-wrap items-center justify-center gap-2">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-lg border px-4 py-2 text-[13.5px] font-medium transition-all ${
                    active
                      ? "border-[#081439] bg-[#081439] text-white"
                      : "border-[#dde0e8] bg-white text-[#4b5563] hover:border-[#c5c9d4] hover:text-[#111111]"
                  }`}
                >
                  {cat} ({countFor(cat)})
                </button>
              );
            })}
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((product) => (
              <div
                key={product.id}
                className="flex flex-col justify-between rounded-2xl border border-[#dde0e8] bg-white p-6 transition-shadow hover:shadow-[0_8px_24px_rgba(8,20,57,0.06)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md bg-[#f1f3f8] px-2.5 py-1 text-[12px] font-medium text-[#4b5563]">
                      {product.tag}
                    </span>
                    <span className="text-[11.5px] text-[#6b7280]">
                      {product.platforms.join(" · ")}
                    </span>
                  </div>
                  <h3 className="mt-3.5 text-[19px] font-medium tracking-tight text-[#111111]">
                    {product.name}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.55] text-[#4b5563]">
                    {product.description}
                  </p>
                </div>

                <a
                  href={product.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[#5b6cf9] hover:text-[#4554e8]"
                >
                  <span>{product.ctaLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
