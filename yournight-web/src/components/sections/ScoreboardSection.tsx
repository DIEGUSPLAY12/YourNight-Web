"use client";

import { useRef } from "react";
import { Crown, Wine, Zap, Vote, CalendarDays } from "lucide-react";
import { DUR, EASE, STAGGER, gsap, reveal, useGSAP, withMotion } from "@/lib/motion";
import { SectionHeader } from "@/components/ui/SectionHeader";

// Default scoring from the product brief. Groups can change every value, even to zero.
const rules = [
  { icon: Crown, label: "MVP", detail: "Most votes from the group", pts: 3 },
  { icon: Wine, label: "Most drinks", detail: "Automatic, from the counter", pts: 2 },
  { icon: Zap, label: "Most shots", detail: "Automatic, only if anyone had one", pts: 2 },
  { icon: Vote, label: "Each MVP vote", detail: "For every vote you receive", pts: 1 },
];

// Marc's birthday: 6 went, 5 voted. Laura 3 votes, Marc 1, Sergio 1.
const MAX = 8;
const results = [
  { name: "Laura", parts: ["MVP +3", "Most drinks +2", "3 votes +3"], total: 8 },
  { name: "Marc", parts: ["Most shots +2", "1 vote +1"], total: 3 },
  { name: "Sergio", parts: ["1 vote +1"], total: 1 },
];

const kings = [
  { title: "Best of the month", who: "Laura", value: "24 pts" },
  { title: "Drank the most", who: "Marc", value: "37 drinks" },
  { title: "MVP the most times", who: "Laura", value: "3 times" },
];

export function ScoreboardSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () =>
      withMotion(() => {
        reveal(".score-header", sectionRef.current, {}, "top 75%");
        reveal(".score-rule", ".score-rules", { x: -16, y: 0, stagger: STAGGER.base });

        const tl = gsap.timeline({ scrollTrigger: { trigger: ".score-board", start: "top 70%", once: true } });
        tl.from(".score-board", { y: 32, opacity: 0, duration: DUR.reveal, ease: EASE.out })
          .from(".score-row", { y: 12, opacity: 0, duration: DUR.item, stagger: STAGGER.loose, ease: EASE.out }, "-=0.3")
          .addLabel("bars", "<0.1")
          // Bars draw from the left with their rounded ends intact (scaleX squashed the caps)
          .fromTo(
            ".score-bar",
            { clipPath: "inset(0% 100% 0% 0% round 9999px)" },
            { clipPath: "inset(0% 0% 0% 0% round 9999px)", duration: DUR.hero, stagger: STAGGER.loose, ease: EASE.out, clearProps: "clipPath" },
            "bars",
          )
          .from(".score-chip", { opacity: 0, y: 4, duration: DUR.micro, stagger: 0.05, ease: EASE.soft }, "bars+=0.2");

        // Totals count up in step with their own bar (same start, duration and curve)
        const totals = gsap.utils.toArray<HTMLElement>(".score-total");
        tl.call(() => totals.forEach((el) => (el.textContent = "0")), [], 0);
        totals.forEach((el, i) => {
          const end = Number(el.dataset.value);
          const counter = { v: 0 };
          tl.to(counter, {
            v: end,
            duration: DUR.hero,
            ease: EASE.out,
            onUpdate: () => (el.textContent = String(Math.round(counter.v))),
          }, `bars+=${i * STAGGER.loose}`);
        });

        reveal(".king", ".kings", { y: 20, stagger: 0.1 });
      }),
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} id="scoring" className="py-32 bg-background border-b border-border overflow-hidden relative">
      <div className="absolute top-1/3 -left-40 w-[36rem] h-[36rem] rounded-full bg-accent/10 blur-[120px] pointer-events-none" />

      <div className="container px-4 md:px-6 mx-auto max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Rules */}
          <div className="lg:col-span-5 space-y-10">
            <SectionHeader
              animationClass="score-header"
              alignment="left"
              headingPrefix="Every point has a"
              accentText="reason."
              subtitle="Three awards per event, plus a point for every MVP vote. No arguing about the count: the rules are the same for everyone."
            />

            <ul className="score-rules divide-y divide-border border-y border-border">
              {rules.map((r) => {
                const Icon = r.icon;
                return (
                  <li key={r.label} className="score-rule flex items-center gap-4 py-4">
                    <Icon className="w-5 h-5 text-highlight shrink-0" aria-hidden="true" />
                    <div className="flex-1">
                      <p className="font-bold text-foreground">{r.label}</p>
                      <p className="text-sm text-muted-foreground">{r.detail}</p>
                    </div>
                    <span className="font-serif font-bold text-2xl text-foreground tabular-nums">+{r.pts}</span>
                  </li>
                );
              })}
            </ul>
            <p className="text-sm text-muted-foreground">
              These are the defaults. Each group can change every value, even to zero.
            </p>
          </div>

          {/* The night, scored */}
          <div className="lg:col-span-7 lg:pt-6">
            <div className="score-board rounded-[2rem] border border-border bg-card/60 p-2 shadow-2xl shadow-black/40">
              <div className="rounded-[calc(2rem-0.5rem)] border border-border bg-background p-6 md:p-8">
                <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-1">Example night</p>
                    <h3 className="font-serif font-bold text-2xl md:text-3xl text-foreground">Marc&apos;s Birthday, scored</h3>
                  </div>
                  <p className="text-sm text-muted-foreground tabular-nums">6 went &middot; 5 voted</p>
                </div>

                <ol className="space-y-6">
                  {results.map((r, i) => (
                    <li key={r.name} className="score-row">
                      <div className="flex items-baseline gap-4 mb-2">
                        <span className={`font-serif font-bold text-lg w-5 ${i === 0 ? "text-highlight" : "text-muted-foreground"}`}>
                          {i + 1}
                        </span>
                        <span className="font-bold text-lg text-foreground flex-1">
                          {r.name}
                          {i === 0 && <Crown className="inline w-4 h-4 ml-2 -mt-1 text-highlight" aria-label="MVP" />}
                        </span>
                        <span className="font-serif font-bold text-3xl text-foreground tabular-nums">
                          <span className="score-total" data-value={r.total}>{r.total}</span>
                          <span className="text-sm text-muted-foreground ml-1">pts</span>
                        </span>
                      </div>
                      <div className="pl-9">
                        <div
                          className="score-bar h-2 rounded-full bg-gradient-to-r from-accent to-highlight origin-left mb-3"
                          style={{ width: `${(r.total / MAX) * 100}%` }}
                          aria-hidden="true"
                        />
                        <div className="flex flex-wrap gap-1.5">
                          {r.parts.map((p) => (
                            <span
                              key={p}
                              className="score-chip rounded-md border border-border bg-card px-2 py-1 text-[11px] font-semibold text-muted-foreground"
                            >
                              {p}
                            </span>
                          ))}
                        </div>
                      </div>
                    </li>
                  ))}
                  <li className="score-row flex items-baseline gap-4 pt-4 border-t border-border text-muted-foreground">
                    <span className="font-serif font-bold w-5">4</span>
                    <span className="flex-1 text-sm">Ana, Pau and Iván</span>
                    <span className="font-serif font-bold tabular-nums">0 pts</span>
                  </li>
                </ol>

                <p className="mt-8 text-xs text-muted-foreground">
                  Points lock when the event closes. Ties for MVP share the award.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Then the month adds up */}
        <div className="mt-24 md:mt-32">
          <div className="flex items-center gap-3 mb-8">
            <CalendarDays className="w-5 h-5 text-highlight" aria-hidden="true" />
            <h3 className="font-serif font-bold text-2xl text-foreground">Then the month adds up.</h3>
          </div>
          <div className="kings grid md:grid-cols-3 gap-px rounded-2xl overflow-hidden border border-border bg-border">
            {kings.map((k) => (
              <div key={k.title} className="king bg-card p-6 md:p-8">
                <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4">{k.title}</p>
                <p className="font-serif font-bold text-3xl text-foreground">{k.who}</p>
                <p className="text-sm text-highlight font-semibold mt-1 tabular-nums">{k.value}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-sm text-muted-foreground max-w-2xl">
            Example month. On the 1st, once every event of the month has closed, the monthly summary posts to the chat. Ties on points go
            to whoever has more MVPs, then more votes. The ranking is always there by month, year or all time.
          </p>
        </div>
      </div>
    </section>
  );
}
