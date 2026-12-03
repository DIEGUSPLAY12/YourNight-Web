"use client";

import { useRef } from "react";
import { Check } from "lucide-react";
import { EASE, gsap, reveal, useGSAP, withMotion } from "@/lib/motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { NotifyButton } from "@/components/ui/NotifyButton";

const included = [
  "Events, one-tap drink tracking and live ranking",
  "MVP voting, awards and monthly rankings",
  "Private group chat with automatic summaries",
  "Works offline, syncs when you're back",
  "Event photos for 30 days, cover photos forever",
];

export function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () =>
      withMotion(() => {
        reveal(".pricing-text", sectionRef.current, {}, "top 75%");
        gsap.from(".pricing-ticket", {
          scrollTrigger: { trigger: sectionRef.current, start: "top 60%", once: true },
          y: 40,
          rotation: -5,
          opacity: 0,
          duration: 0.8,
          ease: EASE.out,
        });
      }),
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="py-28 md:py-32 bg-background border-b border-border overflow-hidden">
      <div className="container px-4 md:px-6 mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          <div className="lg:col-span-5">
            <SectionHeader
              animationClass="pricing-text"
              alignment="left"
              accentText="Free."
              headingSuffix="The whole thing."
              subtitle="No subscriptions and no premium tier. Every group gets every feature."
            />
          </div>

          <div className="lg:col-span-6 lg:col-start-7 relative">
            <div className="absolute inset-0 bg-grid -rotate-3 rounded-3xl pointer-events-none [mask-image:none] opacity-80" />

            <div className="pricing-ticket relative z-10 max-w-md mx-auto lg:ml-auto p-8 rounded-xl bg-card border border-border shadow-2xl shadow-black/50 rotate-2">
              <div className="flex justify-between items-start border-b border-dashed border-border pb-6 mb-6">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-foreground mb-1">Your crew&apos;s pass</h3>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Android &middot; 18+</p>
                </div>
                <div className="bg-accent text-accent-foreground font-bold text-sm px-3 py-1 rounded-full">Free</div>
              </div>

              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-6xl font-serif font-bold text-foreground">€0</span>
                <span className="text-muted-foreground font-medium">for the whole group</span>
              </div>

              <ul className="space-y-4 mb-8 text-sm font-medium">
                {included.map((item) => (
                  <li key={item} className="flex items-center gap-4 text-foreground">
                    <div className="w-5 h-5 rounded-full bg-accent/15 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-highlight" strokeWidth={3} aria-hidden="true" />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="border-t border-dashed border-border pt-6 mt-2 flex items-center justify-between gap-4">
                <div className="flex flex-col gap-1" aria-hidden="true">
                  <div className="flex gap-1">
                    {[1, 0, 1, 1, 0, 1, 0, 0, 1, 1, 1, 0, 1].map((bar, i) => (
                      <div key={i} className={`h-8 ${bar ? "w-1.5" : "w-0.5"} bg-foreground rounded-sm`} />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase text-center">Admit all</span>
                </div>
                <NotifyButton size="sm" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
