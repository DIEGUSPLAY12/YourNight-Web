"use client";

import { useRef } from "react";
import { WifiOff, MessageSquare, Trophy, Clock, Check, CloudUpload } from "lucide-react";
import { DUR, EASE, STAGGER, gsap, reveal, useGSAP, withMotion } from "@/lib/motion";
import { SectionHeader } from "@/components/ui/SectionHeader";

const leaderboard = [
  { name: "Laura H.", pts: 24, pos: "1st", color: "text-highlight" },
  { name: "Marc T.", pts: 18, pos: "2nd", color: "text-foreground" },
  { name: "Sergio P.", pts: 12, pos: "3rd", color: "text-muted-foreground" },
];

// Drinks recorded in a basement with no signal: kept with their real time, sent once back online
const offlineQueue = [
  { item: "Beer", time: "03:04" },
  { item: "Shot", time: "03:21" },
  { item: "Mixed drink", time: "03:47" },
];

const summary = [
  { label: "Went", value: "6 of 9" },
  { label: "Drinks", value: "41" },
  { label: "Top category", value: "Beer" },
  { label: "Peak time", value: "01:30" },
];

export function FeaturesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () =>
      withMotion(() => {
        reveal(".feature-header", sectionRef.current, {}, "top 75%");
        reveal(".feature-card", ".feature-grid", { y: 32, stagger: 0.1 });

        // Explanation: queued drinks sync one by one once the card is in view
        // Static markup shows the final, synced state; the pending state only exists while animating.
        gsap.set([".queue-pending", ".queue-status-pending"], { opacity: 1 });
        gsap.set([".queue-done", ".queue-status-done"], { opacity: 0 });
        const tl = gsap.timeline({ scrollTrigger: { trigger: ".offline-card", start: "top 65%", once: true } });
        tl.from(".queue-row", { x: -12, opacity: 0, duration: 0.4, stagger: STAGGER.loose, ease: EASE.out })
          .to(".queue-pending", { opacity: 0, duration: 0.2, stagger: 0.35, ease: EASE.soft }, "+=0.5")
          .fromTo(".queue-done", { scale: 0.6, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.3, stagger: 0.35, ease: "back.out(2)" }, "<0.1")
          .to(".queue-status-pending", { opacity: 0, duration: 0.2, ease: EASE.soft }, "-=0.1")
          .fromTo(".queue-status-done", { opacity: 0, y: 4 }, { opacity: 1, y: 0, duration: DUR.micro, ease: EASE.out });
      }),
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} className="py-32 relative bg-background border-b border-border overflow-hidden">
      <div className="absolute inset-0 bg-grid pointer-events-none" />

      <div className="container px-4 md:px-6 mx-auto max-w-7xl relative z-10">
        <div className="mb-16 md:mb-20">
          <SectionHeader
            animationClass="feature-header"
            alignment="left"
            headingPrefix="Not just another social app. It's a"
            accentText="multiplayer"
            headingSuffix="journal."
            subtitle="A journal that keeps every night, a game with clear rules, and a chat only your group can see."
          />
        </div>

        <div className="feature-grid grid grid-cols-1 md:grid-cols-12 md:auto-rows-[24rem] gap-6">
          {/* Game: awards and rankings */}
          <div className="feature-card min-h-[24rem] md:col-span-7 bg-card rounded-2xl border border-border p-8 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute -top-24 -left-24 w-72 h-72 rounded-full bg-accent/15 blur-3xl pointer-events-none" />
            <div className="relative z-10 max-w-md">
              <div className="w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center mb-6">
                <Trophy className="w-5 h-5 text-highlight" aria-hidden="true" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-foreground mb-3">Gamify your night</h3>
              <p className="text-muted-foreground leading-relaxed">
                Every drink counts. Win &lsquo;Most drinks&rsquo; or &lsquo;Most shots&rsquo;, vote for the MVP, and
                watch it all add up in your group&apos;s monthly ranking.
              </p>
            </div>

            <div
              className="mockup absolute right-0 bottom-0 translate-x-12 translate-y-12 group-hover:translate-x-8 group-hover:translate-y-8 transition-transform duration-500 ease-out-strong w-72 bg-background border border-border rounded-xl p-5 shadow-2xl shadow-black/50"
              aria-hidden="true"
            >
              <div className="flex items-center justify-between mb-4 border-b border-border pb-3">
                <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Monthly ranking</span>
                <span className="text-xs font-serif font-bold text-highlight">October</span>
              </div>
              <div className="space-y-4">
                {leaderboard.map((u) => (
                  <div key={u.name} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className={`font-serif font-bold ${u.color}`}>{u.pos}</span>
                      <span className="font-bold text-foreground text-sm">{u.name}</span>
                    </div>
                    <span className="text-sm font-medium bg-card border border-border px-2 py-0.5 rounded text-muted-foreground tabular-nums">
                      {u.pts} pts
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Chat */}
          <div className="feature-card md:col-span-5 bg-card rounded-2xl border border-border p-8 flex flex-col relative overflow-hidden">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-foreground" aria-hidden="true" />
              </div>
              <h3 className="text-xl font-serif font-bold text-foreground">Private group chat</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Banter about the MVP vote and plan the next one. Event invites and summaries post themselves.
            </p>

            <div className="mockup mt-auto flex flex-col gap-2.5 relative z-10 w-full" aria-hidden="true">
              <div className="bg-background border border-border px-3 py-2 rounded-2xl rounded-tl-none text-sm text-foreground self-start max-w-[80%]">
                Wait, did Laura really do 5 shots?
              </div>
              <div className="bg-foreground text-background px-3 py-2 rounded-2xl rounded-tr-none text-sm self-end">
                Check the summary.
              </div>
              <div className="self-start flex items-center gap-3 rounded-xl border border-accent/40 bg-accent/10 px-3 py-2.5 w-full max-w-[85%]">
                <Trophy className="w-4 h-4 text-highlight shrink-0" />
                <div className="min-w-0">
                  <p className="text-xs font-bold text-foreground truncate">Marc&apos;s Birthday &middot; summary</p>
                  <p className="text-[11px] text-muted-foreground">MVP Laura &middot; Most shots Marc</p>
                </div>
              </div>
            </div>
          </div>

          {/* Offline */}
          <div className="offline-card feature-card md:col-span-4 bg-card rounded-2xl border border-border p-8 flex flex-col relative overflow-hidden">
            <div className="w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center mb-6">
              <WifiOff className="w-5 h-5 text-foreground" aria-hidden="true" />
            </div>
            <h3 className="text-xl font-serif font-bold text-foreground mb-3">Works offline</h3>
            <p className="text-muted-foreground leading-relaxed mb-6">
              Club lost signal? Keep recording. Drinks keep their real time and sync when you&apos;re back.
            </p>

            <div className="mockup mt-auto rounded-xl border border-dashed border-border bg-background p-3 space-y-1.5" aria-hidden="true">
              {offlineQueue.map((q) => (
                <div key={q.time} className="queue-row flex items-center justify-between text-xs">
                  <span className="font-semibold text-foreground">{q.item}</span>
                  <span className="flex items-center gap-2 text-muted-foreground tabular-nums">
                    {q.time}
                    <span className="relative w-3.5 h-3.5">
                      <span className="queue-pending absolute inset-0 m-auto w-1.5 h-1.5 rounded-full bg-muted-foreground/60 opacity-0" />
                      <Check className="queue-done absolute inset-0 w-3.5 h-3.5 text-highlight" />
                    </span>
                  </span>
                </div>
              ))}
              <div className="relative pt-2 mt-1 border-t border-border text-[10px] font-bold uppercase tracking-wider h-6">
                <span className="queue-status-pending absolute left-0 top-2 flex items-center gap-1.5 text-muted-foreground opacity-0">
                  <CloudUpload className="w-3 h-3" /> Waiting for signal (3)
                </span>
                <span className="queue-status-done absolute left-0 top-2 flex items-center gap-1.5 text-highlight">
                  <Check className="w-3 h-3" /> Synced
                </span>
              </div>
            </div>
          </div>

          {/* Journal: the next morning */}
          <div className="feature-card md:col-span-8 bg-background border border-border rounded-2xl p-8 flex flex-col md:flex-row gap-8 items-center relative overflow-hidden">
            <div className="absolute -bottom-32 -right-20 w-96 h-96 rounded-full bg-[#9F1239]/15 blur-3xl pointer-events-none" />
            <div className="flex-1 space-y-4 relative z-10">
              <div className="inline-flex items-center gap-2 px-2 py-1 bg-card border border-border rounded text-xs font-bold uppercase tracking-widest text-foreground">
                <Clock className="w-3 h-3 text-highlight" aria-hidden="true" /> History
              </div>
              <h3 className="text-2xl font-serif font-bold text-foreground">The next morning</h3>
              <p className="text-muted-foreground leading-relaxed">
                An automatic summary of who went, what everyone had and who won, posted to the chat. It never changes,
                so you can relive the night months later.
              </p>
            </div>

            <div
              className="mockup relative w-64 bg-card border border-border rounded-lg shadow-lg shadow-black/40 rotate-3 p-4 shrink-0 hover:rotate-0 transition-transform duration-500 ease-out-strong"
              aria-hidden="true"
            >
              <div className="border-b border-border border-dashed pb-3 mb-3 text-center">
                <h4 className="font-serif font-bold text-foreground">Marc&apos;s Birthday</h4>
                <p className="text-xs text-muted-foreground mt-1">Saturday &middot; 22:00-05:00</p>
              </div>
              <dl className="grid grid-cols-2 gap-x-4 gap-y-2 mb-4">
                {summary.map((s) => (
                  <div key={s.label}>
                    <dt className="text-[10px] uppercase tracking-wider text-muted-foreground">{s.label}</dt>
                    <dd className="font-bold text-sm tabular-nums">{s.value}</dd>
                  </div>
                ))}
              </dl>
              <div className="bg-background border border-border rounded p-2 flex items-center gap-3">
                <Trophy className="w-4 h-4 text-highlight" />
                <span className="text-xs font-bold">MVP: Laura &middot; 3 votes</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
