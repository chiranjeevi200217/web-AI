import React from "react";
import { Hero } from "@/components/sections/Hero";
import {
  ClientsMetricsSection,
  StudioPrinciplesSection,
} from "@/components/sections/About";
import { ProblemsSection } from "@/components/sections/ProblemsSection";
import { Services } from "@/components/sections/Services";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { BeliefsSection } from "@/components/sections/BeliefsSection";
import { RoiCalculator } from "@/components/sections/RoiCalculator";
import { Testimonials } from "@/components/sections/Testimonials";
import { ComparisonSection } from "@/components/sections/ComparisonSection";
import { Process } from "@/components/sections/Process";
import { TechStackSection } from "@/components/sections/TechStackSection";
import { FAQ } from "@/components/sections/FAQ";
import { ContactCTA } from "@/components/sections/ContactCTA";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ClientsMetricsSection />
      <ProblemsSection />
      <Services />
      <CaseStudies />
      <BeliefsSection />
      <RoiCalculator />
      <Testimonials />
      <ComparisonSection />
      <Process />
      <TechStackSection />
      <StudioPrinciplesSection />
      <FAQ />
      <ContactCTA />
    </>
  );
}
