import React from "react";
import { Activity, Sparkles, Database } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { OUR_POV } from "@/lib/data/site";

export function BeliefsSection() {
  const icons = [Activity, Sparkles, Database];

  return (
    <section id="belief" className="py-20 sm:py-24">
      <Container>
        <SectionHeader
          badge="Our POV"
          title="Three things software vendors rarely say out loud."
        />

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {OUR_POV.map((item, idx) => {
            const Icon = icons[idx % icons.length];
            return (
              <div
                key={item.title}
                className="relative rounded-[18px] p-[3px] bg-gradient-to-r from-[#3b82f6]/75 via-[#cbdcec]/65 to-[#f5c240]/75"
                style={{
                  maskImage: "linear-gradient(180deg, #000 62%, rgba(0,0,0,0.18) 100%)",
                  WebkitMaskImage:
                    "linear-gradient(180deg, #000 62%, rgba(0,0,0,0.18) 100%)",
                }}
              >
                <div className="h-full rounded-[15px] bg-white p-6 sm:p-7">
                  <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-[#edefff] text-[#5b6cf9]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-[20px] font-medium tracking-[-0.02em] text-[#111111]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.6] text-[#6b7280]">
                    {item.description}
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
