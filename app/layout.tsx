import type { Metadata } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";

export const metadata: Metadata = {
  title: "Lasya AI Tech — AI Agents, Mobile Apps & Web Apps We Deliver",
  description:
    "Lasya AI Tech designs and builds AI agents, mobile apps, web apps, AI/ML solutions, IoT systems, UI/UX design, and startup software on any stack from Hyderabad, India.",
  keywords: [
    "Lasya AI Tech",
    "AI Agent Development",
    "Web Development",
    "Mobile App Development",
    "AI/ML Solutions",
    "IoT Development",
    "UI/UX Design",
    "Startup Services",
    "Hyderabad software studio",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable}`}>
      <body className="min-h-screen bg-[#f1f2f6] text-[#111111] antialiased selection:bg-[#5b6cf9]/15 selection:text-[#081439]">
        <Header />
        <main className="min-h-screen">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
