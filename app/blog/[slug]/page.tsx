import React from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { BLOG_POSTS, getBlogBySlug } from "@/lib/data/blogs";
import { ContactCTA } from "@/components/sections/ContactCTA";

export function generateStaticParams() {
  return BLOG_POSTS.map((p) => ({ slug: p.slug }));
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogBySlug(slug);
  if (!post) notFound();

  return (
    <>
      <article className="pt-[134px] pb-16 sm:pt-[152px]">
        <Container size="narrow">
          <Link
            href="/blog"
            className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#4b5563] hover:text-[#111111]"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>Go back to Blogs</span>
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-[13px]">
            <span className="pill-gradient-border">{post.category}</span>
            <span className="text-[#6b7280]">
              {post.date} · {post.readTime}
            </span>
          </div>

          <h1 className="mt-4 text-[30px] font-medium leading-[1.2] tracking-[-0.03em] text-[#111111] sm:text-[42px]">
            {post.title}
          </h1>

          <p className="mt-4 text-[17px] leading-[1.6] text-[#4b5563]">
            {post.excerpt}
          </p>

          <div className="mt-8 overflow-hidden rounded-2xl border border-[#dde0e8]">
            <img
              src={post.image}
              alt={post.title}
              className="h-[340px] w-full object-cover"
            />
          </div>

          <div className="mt-10 space-y-8 rounded-2xl border border-[#dde0e8] bg-white p-6 sm:p-10">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-3">
                <h2 className="text-[22px] font-medium tracking-tight text-[#111111]">
                  {section.heading}
                </h2>
                {section.paragraphs.map((p) => (
                  <p
                    key={p}
                    className="text-[15.5px] leading-[1.7] text-[#4b5563]"
                  >
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>
        </Container>
      </article>

      <ContactCTA />
    </>
  );
}
