"use client";

import { useRef } from "react";
import { Crown, MessageSquare } from "lucide-react";
import { EASE, STAGGER, gsap, reveal, useGSAP, withMotion } from "@/lib/motion";
import { NotifyButton } from "@/components/ui/NotifyButton";

export function BottomCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () =>
      withMotion(() => {
        reveal(".cta-text > *", sectionRef.current, { y: 20, duration: 0.6, stagger: 0.1 }, "top 75%");

        // GSAP owns the .cta-depth wrappers (entrance + parallax); the cards inside keep their CSS
        // hover tilt. Animating the cards themselves made their CSS transform transition chase every
        // GSAP frame, lagging up to ~10deg behind and smearing the elastic landing.

        // Rare, end-of-page moment: the only place on the page with a bouncy entrance
        gsap.from(".cta-depth", {
          scrollTrigger: { trigger: sectionRef.current, start: "top 60%", once: true },
          y: 60,
          rotation: (i) => [-14, 10, -6][i] ?? 0,
          opacity: 0,
          duration: 1,
          stagger: STAGGER.loose,
          ease: "elastic.out(1, 0.75)",
        });

        // Depth while scrolling through: each card drifts at its own speed, all from one trigger
        const drift = gsap.timeline({
          scrollTrigger: { trigger: sectionRef.current, start: "top bottom", end: "bottom top", scrub: true },
        });
        gsap.utils.toArray<HTMLElement>(".cta-depth").forEach((el, i) => {
          drift.to(el, { yPercent: [-30, -60, -15][i] ?? -20, ease: EASE.scrub }, 0);
        });
      }),
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="py-32 lg:py-44 bg-card relative overflow-hidden border-b border-border">
      <div
        className="absolute -right-32 -bottom-32 text-[400px] font-serif font-bold text-foreground/5 leading-none select-none pointer-events-none"
        aria-hidden="true"
      >
        YN
      </div>
      <div className="absolute -top-40 left-1/3 w-[30rem] h-[30rem] rounded-full bg-accent/15 blur-[120px] pointer-events-none" />

      <div className="container px-4 md:px-6 mx-auto max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-8 items-center">
          <div className="cta-text space-y-10">
            <h2 className="text-5xl md:text-7xl font-serif font-bold tracking-tight text-foreground leading-[1.05] pb-1">
              Make your next night out <span className="text-highlight italic pr-2">legendary.</span>
            </h2>
            <p className="text-lg text-muted-foreground max-w-md">
              Get the APK the day it&apos;s ready, set up your group, and let Saturday keep score.
            </p>
            <div>
              <NotifyButton size="xl" />
            </div>
          </div>

          <div className="relative min-h-[360px] hidden lg:block" aria-hidden="true">
            <div className="cta-depth will-change-transform absolute top-4 left-6 z-20">
              <div className="cta-floating mockup bg-background border border-border p-4 rounded-xl shadow-2xl shadow-black/50 w-64 -rotate-12 hover:-rotate-6 transition-transform duration-500 ease-out-strong">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-accent text-accent-foreground flex items-center justify-center">
                    <Crown className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-bold text-sm">Laura won MVP</p>
                    <p className="text-xs text-muted-foreground">Marc&apos;s Birthday &middot; 3 votes</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="cta-depth will-change-transform absolute top-[38%] right-4 z-30">
              <div className="cta-floating mockup bg-background border border-border p-4 rounded-xl shadow-2xl shadow-black/50 w-auto rotate-6 hover:rotate-2 transition-transform duration-500 ease-out-strong">
                <div className="flex items-center gap-3">
                  <MessageSquare className="w-4 h-4 text-highlight shrink-0" />
                  <p className="text-sm font-bold whitespace-nowrap">Summary posted to the chat</p>
                </div>
              </div>
            </div>

            <div className="cta-depth will-change-transform absolute bottom-2 left-20 z-10">
              <div className="cta-floating mockup bg-background border border-border p-4 rounded-xl shadow-2xl shadow-black/50 w-64 -rotate-3 hover:rotate-0 transition-transform duration-500 ease-out-strong">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-bold text-sm">Group drinks tonight</span>
                  <span className="text-highlight font-serif font-bold tabular-nums">41</span>
                </div>
                <div className="flex items-end gap-1 h-8">
                  {[3, 5, 8, 11, 9, 6, 3].map((h, i) => (
                    <span key={i} className="flex-1 rounded-sm bg-accent/70" style={{ height: `${h * 9}%` }} />
                  ))}
                </div>
                <p className="mt-2 text-[10px] uppercase tracking-widest text-muted-foreground">Peak time 01:30</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
