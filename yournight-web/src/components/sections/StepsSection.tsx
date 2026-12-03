"use client";

import { useRef, useState } from "react";
import { CalendarClock, Wine, Crown, Trophy, ArrowDown, Check, Plus, Undo2, Lock, Droplets, MapPin } from "lucide-react";
import { ScrollTrigger, reveal, useGSAP, withMotion } from "@/lib/motion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { cn } from "@/lib/utils";

/** The life of one event, as the server clock runs it (product brief, "Automatic closing"). */
const phases = [
  {
    day: "Monday",
    time: "18:40",
    status: "Scheduled",
    rule: "Anyone in the group can create an event.",
    icon: CalendarClock,
    title: "Schedule the night",
    body: "Pick a start time, an end time and the venue. Each member decides if they're in, and only those who join count for drinks, votes and points.",
  },
  {
    day: "Saturday",
    time: "22:00",
    status: "Live",
    rule: "The event opens on its own at the start time.",
    icon: Wine,
    title: "Track every round",
    body: "One tap adds a drink, with a few seconds to undo. You can log a round for a friend too, and the app notes who added it.",
  },
  {
    day: "Sunday",
    time: "05:00",
    status: "Voting",
    rule: "At the end time it locks: no more drinks or photos.",
    icon: Crown,
    title: "Vote for the MVP",
    body: "A secret vote opens for 24 hours, or closes early once everyone has voted. You only see how many have voted, never who for.",
  },
  {
    day: "Monday",
    time: "05:00",
    status: "Final",
    rule: "24 hours later the vote closes and results are fixed for good.",
    icon: Trophy,
    title: "Results, locked in",
    body: "Awards and points are calculated, the summary posts to the group chat, and the night joins the monthly ranking.",
  },
] as const;

export function StepsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState(0);

  useGSAP(
    () => {
      // Which phase is in the middle of the screen drives the sticky night clock (state, not motion).
      const cards = queryAll(".phase-card", sectionRef.current);
      cards.forEach((card, i) =>
        ScrollTrigger.create({
          trigger: card,
          start: "top 55%",
          end: "bottom 55%",
          onToggle: (self) => self.isActive && setActive(i),
        }),
      );

      return withMotion(() => {
        reveal(".step-header", sectionRef.current, {}, "top 75%");
        cards.forEach((card) => reveal(card, card, { y: 40, duration: 0.8 }, "top 85%"));
      });
    },
    { scope: sectionRef },
  );

  const phase = phases[active];
  const PhaseIcon = phase.icon;

  return (
    <section
      ref={sectionRef}
      id="how-it-works"
      className="py-32 bg-background border-b border-border overflow-x-clip relative"
    >
      <div className="absolute inset-0 bg-grid pointer-events-none" />

      <div className="container px-4 md:px-6 mx-auto max-w-7xl relative z-10">
        <div className="mb-16 md:mb-24">
          <SectionHeader
            animationClass="step-header"
            alignment="left"
            eyebrow="How it works"
            headingPrefix="A night on"
            accentText="YourNight."
            subtitle="Every event runs on a schedule. The server clock opens it, closes it and counts the votes, so nobody has to remember to."
          />
        </div>

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          {/* Sticky night clock (desktop) */}
          <div className="hidden lg:block lg:col-span-5">
            <div className="sticky top-32">
              <div className="rounded-[2rem] border border-border bg-card/70 p-2 shadow-2xl shadow-black/40">
                <div className="rounded-[calc(2rem-0.5rem)] border border-border bg-background p-8 relative overflow-hidden">
                  <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-accent/20 blur-3xl pointer-events-none" />
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-6">
                    Marc&apos;s Birthday
                  </p>

                  <div key={active} className="animate-phase-in relative" aria-live="polite">
                    <div className="flex items-center gap-3 mb-2">
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-widest",
                          phase.status === "Live" ? "bg-accent text-accent-foreground" : "bg-accent/15 text-highlight",
                        )}
                      >
                        <PhaseIcon className="w-3.5 h-3.5" aria-hidden="true" />
                        {phase.status}
                      </span>
                    </div>
                    <p className="mt-4 text-sm font-semibold text-muted-foreground">{phase.day}</p>
                    <p className="font-serif font-bold text-7xl xl:text-8xl tracking-tight tabular-nums text-foreground leading-none py-1">
                      {phase.time}
                    </p>
                    <p className="text-muted-foreground mt-4 min-h-[3rem] leading-relaxed">{phase.rule}</p>
                  </div>

                  {/* Phase progress */}
                  <ol className="mt-8 grid grid-cols-4 gap-2" aria-label="Event phases">
                    {phases.map((p, i) => (
                      <li key={p.status}>
                        <span
                          className={cn(
                            "block h-1 rounded-full transition-colors duration-300",
                            i <= active ? "bg-accent" : "bg-border",
                          )}
                        />
                        <span
                          className={cn(
                            "mt-2 block text-[10px] font-bold uppercase tracking-wider transition-colors duration-300",
                            i === active ? "text-foreground" : "text-muted-foreground/70",
                          )}
                        >
                          {p.status}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </div>
          </div>

          {/* Phases */}
          <div className="lg:col-span-7 space-y-8 lg:space-y-[14vh]">
            {phases.map((p, i) => {
              const Icon = p.icon;
              return (
                <article
                  key={p.status}
                  className={cn(
                    "phase-card bg-card border p-6 md:p-8 rounded-2xl transition-colors duration-500",
                    i === active ? "border-accent/40" : "border-border",
                  )}
                >
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center">
                      <Icon className="w-4 h-4 text-highlight" aria-hidden="true" />
                    </div>
                    <h3 className="text-xl md:text-2xl font-serif font-bold text-foreground">{p.title}</h3>
                    <span className="lg:hidden ml-auto shrink-0 text-xs font-bold tabular-nums text-muted-foreground border border-border rounded-full px-2.5 py-1">
                      {p.day.slice(0, 3)} {p.time}
                    </span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed mb-6 max-w-prose">{p.body}</p>
                  {i === 0 && <RsvpDemo />}
                  {i === 1 && <CounterDemo />}
                  {i === 2 && <VoteDemo />}
                  {i === 3 && <ResultDemo />}
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

function queryAll(selector: string, scope: Element | null) {
  return scope ? Array.from(scope.querySelectorAll<HTMLElement>(selector)) : [];
}

/* ---------- Phase demos: small, real interactions with the product's rules ---------- */

function DemoFrame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <div className="bg-background border border-border p-4 rounded-xl relative max-w-md" role="group" aria-label={label}>
      <span className="absolute -top-2.5 right-4 bg-background px-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground">
        Try it
      </span>
      {children}
    </div>
  );
}

function RsvpDemo() {
  const [going, setGoing] = useState(false);
  return (
    <DemoFrame label="RSVP demo">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h4 className="font-bold text-sm text-foreground">Marc&apos;s Birthday</h4>
          <p className="text-[11px] font-semibold text-muted-foreground mt-1 flex items-center gap-1">
            <MapPin className="w-3 h-3" aria-hidden="true" /> Twenties Barcelona &middot; Sat 22:00-05:00
          </p>
        </div>
      </div>
      <div className="flex items-center justify-between p-2.5 border border-border rounded-lg bg-card mb-2">
        <span className="font-bold text-xs">Going</span>
        <span className="font-serif font-bold text-xs text-highlight tabular-nums" aria-live="polite">
          {going ? 7 : 6} of 9
        </span>
      </div>
      <button
        type="button"
        onClick={() => setGoing((g) => !g)}
        aria-pressed={going}
        className={cn(
          "w-full py-2.5 font-bold text-xs rounded-lg flex items-center justify-center gap-2 transition-[background-color,border-color,color,scale] duration-200 active:scale-[0.98]",
          going ? "bg-card border border-accent/50 text-highlight" : "bg-accent text-accent-foreground hover:bg-[#7C3AED]",
        )}
      >
        {going ? (
          <>
            <Check className="w-3.5 h-3.5" aria-hidden="true" /> You&apos;re in
          </>
        ) : (
          "I'm in"
        )}
      </button>
    </DemoFrame>
  );
}

const REMINDER_AT = 8;

function CounterDemo() {
  const [counts, setCounts] = useState({ Beer: 3, "Mixed drink": 2, Shot: 1 });
  const [last, setLast] = useState<{ name: keyof typeof counts; key: number } | null>(null);
  const total = Object.values(counts).reduce((a, b) => a + b, 0);

  const add = (name: keyof typeof counts) => {
    setCounts((c) => ({ ...c, [name]: c[name] + 1 }));
    setLast({ name, key: Date.now() });
  };
  const undo = () => {
    if (!last) return;
    setCounts((c) => ({ ...c, [last.name]: Math.max(0, c[last.name] - 1) }));
    setLast(null);
  };

  return (
    <DemoFrame label="Drink counter demo">
      <div className="flex items-center justify-between mb-3 border-b border-border pb-2">
        <h4 className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground">Your night</h4>
        <span className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground tabular-nums">
          {total} drinks
        </span>
      </div>
      <div className="space-y-2">
        {(Object.keys(counts) as (keyof typeof counts)[]).map((name) => (
          <div key={name} className="flex items-center justify-between p-2.5 border border-border rounded-lg bg-card">
            <span className="font-bold text-xs text-foreground">{name}</span>
            <div className="flex items-center gap-3">
              <span className="relative font-serif font-bold text-sm tabular-nums w-4 text-right">
                {counts[name]}
                {last?.name === name && (
                  <span key={last.key} className="animate-float-up absolute -top-3 -left-3 text-[10px] font-bold text-highlight" aria-hidden="true">
                    +1
                  </span>
                )}
              </span>
              <button
                type="button"
                onClick={() => add(name)}
                aria-label={`Add one ${name.toLowerCase()}`}
                className="w-8 h-8 rounded-md border border-border bg-background flex items-center justify-center hover:border-accent hover:text-highlight transition-[color,border-color,scale] duration-150 active:scale-90"
              >
                <Plus className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-3 min-h-[2.25rem]" aria-live="polite">
        {total >= REMINDER_AT ? (
          <p className="animate-phase-in flex items-center gap-2 rounded-lg bg-accent/10 border border-accent/30 px-3 py-2 text-xs text-foreground">
            <Droplets className="w-4 h-4 text-highlight shrink-0" aria-hidden="true" />
            You&apos;ve had {total}. Drink some water and take care getting home.
          </p>
        ) : last ? (
          <p key={last.key} className="animate-phase-in flex items-center justify-between rounded-lg border border-border px-3 py-2 text-xs text-muted-foreground">
            {last.name} added
            <button type="button" onClick={undo} className="inline-flex items-center gap-1 font-bold text-foreground hover:text-highlight transition-colors">
              <Undo2 className="w-3 h-3" aria-hidden="true" /> Undo
            </button>
          </p>
        ) : (
          <p className="px-1 py-2 text-xs text-muted-foreground">Tap + to add a round.</p>
        )}
      </div>
    </DemoFrame>
  );
}

const voters = ["Laura", "Marc", "Sergio", "Ana", "Pau"];

function VoteDemo() {
  const [vote, setVote] = useState<string | null>(null);
  return (
    <DemoFrame label="MVP vote demo">
      <div className="text-center mb-4">
        <div className="inline-flex w-10 h-10 rounded-full bg-accent/10 border border-border items-center justify-center mb-2">
          <Crown className="w-5 h-5 text-highlight" aria-hidden="true" />
        </div>
        <h4 className="font-serif font-bold text-sm">Who was the best of the night?</h4>
        <p className="text-[11px] text-muted-foreground mt-1 tabular-nums" aria-live="polite">
          {vote ? "6 of 6 have voted" : "5 of 6 have voted"}
        </p>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {voters.map((name) => {
          const selected = vote === name;
          return (
            <button
              key={name}
              type="button"
              aria-pressed={selected}
              onClick={() => setVote(selected ? null : name)}
              className={cn(
                "p-2 border rounded-lg font-bold text-xs flex items-center justify-center gap-1 transition-[color,border-color,background-color,scale] duration-150 active:scale-95",
                selected
                  ? "border-accent bg-accent/15 text-highlight"
                  : "border-border bg-card hover:border-accent/60 hover:text-highlight",
              )}
            >
              {name} {selected && <Check className="w-3 h-3" aria-hidden="true" />}
            </button>
          );
        })}
        <span className="p-2 border border-dashed border-border rounded-lg text-xs text-muted-foreground/70 flex items-center justify-center gap-1">
          <Lock className="w-3 h-3" aria-hidden="true" /> You
        </span>
      </div>
      <p className="mt-3 text-[11px] text-muted-foreground text-center">
        {vote ? "Vote saved. You can change it until voting closes." : "No voting for yourself."}
      </p>
    </DemoFrame>
  );
}

function ResultDemo() {
  const awards = [
    { award: "MVP", who: "Laura", note: "3 votes" },
    { award: "Most drinks", who: "Laura", note: "auto" },
    { award: "Most shots", who: "Marc", note: "auto" },
  ];
  return (
    <div className="bg-background border border-border p-4 rounded-xl max-w-md">
      <div className="space-y-2 mb-4">
        {awards.map((a) => (
          <div key={a.award} className="flex items-center justify-between p-2.5 border border-border rounded-lg bg-card text-xs">
            <span className="font-bold text-muted-foreground uppercase tracking-wider text-[10px]">{a.award}</span>
            <span className="font-bold text-foreground">
              {a.who} <span className="text-muted-foreground font-medium">&middot; {a.note}</span>
            </span>
          </div>
        ))}
      </div>
      <a
        href="#scoring"
        className="flex items-center justify-center gap-2 text-xs font-bold text-highlight hover:text-foreground transition-colors"
      >
        See how the points add up <ArrowDown className="w-3.5 h-3.5" aria-hidden="true" />
      </a>
    </div>
  );
}
