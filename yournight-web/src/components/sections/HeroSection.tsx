"use client";

import { useRef } from "react";
import { Smartphone, Trophy, Undo2 } from "lucide-react";
import { EASE, STAGGER, gsap, releaseIntro, useGSAP, withMotion } from "@/lib/motion";
import { NotifyButton } from "@/components/ui/NotifyButton";

// Marc's birthday, from the product brief: Laura won MVP with 3 votes and the most drinks.
const breakdown = [
  { label: "MVP", pts: 3 },
  { label: "Most drinks", pts: 2 },
  { label: "3 votes", pts: 3 },
];

const liveRanking = [
  { name: "Laura", drinks: 7 },
  { name: "Marc", drinks: 6 },
  { name: "Sergio", drinks: 5 },
];

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      releaseIntro();
      return withMotion(() => {
        const tl = gsap.timeline({ defaults: { ease: EASE.out } });
        tl.from(".hero-content > *", { y: 28, opacity: 0, duration: 0.8, stagger: 0.09, delay: 0.1 })
          .from(".hero-phone", { y: 40, rotation: 3, opacity: 0, duration: 1 }, "-=0.6")
          .from(".hero-chip", { y: 8, opacity: 0, duration: 0.4, stagger: STAGGER.base }, "-=0.3")
          .from(".hero-float", { y: 16, scale: 0.94, opacity: 0, duration: 0.6, stagger: 0.15, ease: EASE.pop }, "-=0.2");

        // Depth: floating cards drift at a different speed than the phone while the hero scrolls away.
        // One trigger drives both cards (Lenis feeds ScrollTrigger every frame, see SmoothScroll).
        gsap
          .timeline({ scrollTrigger: { trigger: sectionRef.current, start: "top top", end: "bottom top", scrub: true } })
          .to(".hero-float-a", { yPercent: -40, ease: EASE.scrub }, 0)
          .to(".hero-float-b", { yPercent: 30, ease: EASE.scrub }, 0);
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[100dvh] flex items-center justify-center pt-28 pb-24 overflow-hidden border-b border-border"
    >
      <div className="container px-4 md:px-6 relative z-10 mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          <div className="hero-content lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-8 md:space-y-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card text-foreground text-xs font-semibold tracking-widest uppercase">
              <Smartphone className="w-3.5 h-3.5 text-highlight" strokeWidth={2.5} aria-hidden="true" />
              <span>Coming soon to Android</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-serif text-foreground leading-[1.05] tracking-tight pb-1">
              The definitive <br className="hidden md:block" />
              <span className="text-highlight italic pr-2">night-out</span> journal.
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
              What used to be scattered across group chats and lost photos, kept in one private record. Track drinks,
              vote for the MVP, and settle the monthly ranking.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 pt-2 w-full sm:w-auto">
              <NotifyButton size="lg" className="w-full sm:w-auto" />
              <p className="text-sm text-muted-foreground font-medium">
                Free <span aria-hidden="true">&middot;</span> For friend groups, 18+
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 relative w-full max-w-md mx-auto lg:ml-auto">
            {/* Phone: an event, live */}
            <div
              className="hero-phone mockup p-3 rounded-[3rem] bg-card border border-border shadow-2xl shadow-black/40 -rotate-2"
              aria-hidden="true"
            >
              <div className="relative aspect-[9/16] w-full rounded-[calc(3rem-0.75rem)] bg-background border border-border overflow-hidden">
                <div className="absolute top-0 inset-x-0 border-b border-border bg-card/85 backdrop-blur-md px-6 py-4 z-20 flex items-start justify-between gap-3">
                  <div>
                    <p className="font-serif font-bold text-lg leading-tight">Marc&apos;s Birthday</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Twenties Barcelona &middot; 22:00-05:00</p>
                  </div>
                  <span className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-accent/20 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-highlight">
                    <span className="relative flex w-1.5 h-1.5">
                      <span className="absolute inline-flex h-full w-full rounded-full bg-highlight opacity-75 animate-ping" />
                      <span className="relative inline-flex rounded-full w-1.5 h-1.5 bg-highlight" />
                    </span>
                    Live
                  </span>
                </div>

                <div className="absolute inset-x-0 top-16 bottom-0 bg-[url('https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=75&w=900&auto=format&fit=crop')] bg-cover bg-center opacity-90 saturate-50 contrast-125" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent pointer-events-none" />

                {/* The result this night produces */}
                <div className="absolute bottom-6 left-5 right-5 bg-card/95 backdrop-blur-md p-5 rounded-2xl border border-border">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-full bg-accent/15 flex items-center justify-center">
                      <Trophy className="w-5 h-5 text-highlight" />
                    </div>
                    <div className="flex-1">
                      <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase">MVP of the night</p>
                      <p className="text-lg font-serif font-bold text-foreground">Laura H.</p>
                    </div>
                    <p className="font-serif font-bold text-2xl text-foreground tabular-nums">
                      8<span className="text-sm text-muted-foreground ml-1">pts</span>
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {breakdown.map((b) => (
                      <span
                        key={b.label}
                        className="hero-chip inline-flex items-center gap-1 rounded-md border border-border bg-background px-2 py-1 text-[11px] font-semibold text-muted-foreground"
                      >
                        {b.label} <span className="text-highlight tabular-nums">+{b.pts}</span>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Floating: the one-tap counter's confirmation, with undo */}
            <div className="hero-float hero-float-a will-change-transform mockup hidden md:flex absolute -right-8 top-[18%] items-center gap-3 bg-card border border-border pl-4 pr-3 py-3 rounded-xl shadow-xl shadow-black/40 rotate-3" aria-hidden="true">
              <span className="w-8 h-8 rounded-lg bg-accent text-accent-foreground flex items-center justify-center font-bold text-sm">+1</span>
              <div>
                <p className="text-sm font-bold text-foreground leading-tight">Shot added</p>
                <p className="text-[11px] text-muted-foreground">Marc &middot; 01:42</p>
              </div>
              <span className="ml-2 inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-[11px] font-semibold text-muted-foreground">
                <Undo2 className="w-3 h-3" /> Undo
              </span>
            </div>

            {/* Floating: live ranking during the event */}
            <div className="hero-float hero-float-b will-change-transform mockup hidden md:block absolute -left-14 bottom-[22%] w-52 bg-card border border-border p-4 rounded-xl shadow-xl shadow-black/40 -rotate-3" aria-hidden="true">
              <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mb-3">Live ranking &middot; drinks</p>
              <ol className="space-y-2">
                {liveRanking.map((r, i) => (
                  <li key={r.name} className="flex items-center gap-2 text-sm">
                    <span className={`w-4 font-serif font-bold ${i === 0 ? "text-highlight" : "text-muted-foreground"}`}>{i + 1}</span>
                    <span className="flex-1 font-semibold text-foreground">{r.name}</span>
                    <span className="h-1.5 rounded-full bg-accent origin-left" style={{ width: `${r.drinks * 7}px` }} />
                    <span className="w-4 text-right tabular-nums text-muted-foreground">{r.drinks}</span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
