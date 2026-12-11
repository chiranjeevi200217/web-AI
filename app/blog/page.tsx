"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { BLOG_CATEGORIES, BLOG_POSTS } from "@/lib/data/blogs";
import { ContactCTA } from "@/components/sections/ContactCTA";

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filtered =
    selectedCategory === "All"
      ? BLOG_POSTS
      : BLOG_POSTS.filter((p) => p.category === selectedCategory);

  return (
    <>
      <section className="bg-brick-grid pt-[134px] pb-16 sm:pt-[152px] sm:pb-20 border-b border-[#dde0e8]">
        <Container>
          <div className="mx-auto max-w-[760px] text-center">
            <span className="pill-gradient-border mb-5">Insights &amp; Blog</span>
            <h1 className="text-[34px] font-medium leading-[1.15] tracking-[-0.035em] text-[#111111] sm:text-[50px] lg:text-[58px]">
              Practical notes on AI, apps, and product delivery.
            </h1>
            <p className="mt-5 text-[16px] leading-[1.6] text-[#4b5563] sm:text-[18px]">
              Guides from our senior engineering studio in HITEC City,
              Hyderabad.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap justify-center gap-2">
            {BLOG_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-lg border px-3.5 py-2 text-[13px] font-medium transition-colors ${
                  selectedCategory === cat
                    ? "border-[#081439] bg-[#081439] text-white"
                    : "border-[#dde0e8] bg-white text-[#4b5563] hover:text-[#111111]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[#dde0e8] bg-white shadow-[0_2px_12px_rgba(0,0,0,0.03)] transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(8,20,57,0.08)]"
              >
                <div>
                  <div className="h-[190px] w-full overflow-hidden bg-[#e9ebf0]">
                    <img
                      src={post.image}
                      alt={post.title}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between text-[12px]">
                      <span className="rounded-md bg-[#edefff] px-2.5 py-0.5 font-medium text-[#5b6cf9]">
                        {post.category}
                      </span>
                      <span className="text-[#6b7280]">{post.readTime}</span>
                    </div>
                    <h2 className="mt-3.5 text-[19px] font-medium leading-[1.3] tracking-tight text-[#111111] group-hover:text-[#5b6cf9]">
                      {post.title}
                    </h2>
                    <p className="mt-2.5 text-[14px] leading-[1.55] text-[#4b5563] line-clamp-3">
                      {post.excerpt}
                    </p>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-[#f1f2f6] bg-[#f8f9fc] px-6 py-3.5 text-[13px] font-medium text-[#111111]">
                  <span className="text-[#6b7280]">{post.date}</span>
                  <span className="inline-flex items-center gap-1 group-hover:text-[#5b6cf9]">
                    Read article <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <ContactCTA />
    </>
  );
}
