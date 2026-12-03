"use client";

import { useRef } from "react";
import { KeyRound, EyeOff, BadgeCheck, Droplets } from "lucide-react";
import { STAGGER, reveal, useGSAP, withMotion } from "@/lib/motion";

const pillars = [
  {
    icon: KeyRound,
    title: "Invite-only",
    body: "Groups are joined with a code or link. No public profiles, no strangers.",
  },
  {
    icon: EyeOff,
    title: "Private by default",
    body: "Each group is its own world. Only members see its events, photos and chat.",
  },
  {
    icon: BadgeCheck,
    title: "18+ only",
    body: "Everyone confirms they're of legal drinking age when they sign up.",
  },
  {
    icon: Droplets,
    title: "Look after each other",
    body: "A friendly nudge to drink water past a set amount, and points any group can set to zero.",
  },
];

export function TrustSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () =>
      withMotion(() => {
        reveal(".trust-head", sectionRef.current, {}, "top 80%");
        reveal(".trust-item", ".trust-grid", { y: 20, stagger: STAGGER.base }, "top 85%");
      }),
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} aria-labelledby="trust-title" className="py-24 md:py-28 bg-card border-b border-border relative overflow-hidden">
      <div className="container px-4 md:px-6 mx-auto max-w-7xl">
        <div className="trust-head flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14">
          <h2 id="trust-title" className="text-3xl md:text-4xl font-serif font-bold tracking-tight text-foreground max-w-xl leading-tight">
            Built for friends who <span className="text-highlight italic">trust each other.</span>
          </h2>
          <p className="text-muted-foreground max-w-sm">
            The rules prevent mistakes and cheating the clock. They are not there to monitor anyone.
          </p>
        </div>

        <ul className="trust-grid grid sm:grid-cols-2 lg:grid-cols-4 gap-x-10 gap-y-10">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <li key={p.title} className="trust-item border-t border-border pt-6">
                <Icon className="w-6 h-6 text-highlight mb-5" strokeWidth={1.75} aria-hidden="true" />
                <h3 className="font-bold text-lg text-foreground mb-2">{p.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{p.body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
