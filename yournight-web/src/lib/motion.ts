"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Media query under which movement-based animation is allowed. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/*
 * Motion tokens: one vocabulary for every JS animation on the page.
 * CSS transitions use the matching --ease-* / --duration-* tokens in globals.css.
 */

/** Easings. `out` is the house curve (mirrors --ease-out-strong); the rest are deliberate exceptions. */
export const EASE = {
  /** Entrances and reveals: fast start, long soft landing. */
  out: "power3.out",
  /** Small state changes inside a component (counters swapping, status fades). */
  soft: "power2.out",
  /** A little overshoot for objects that "land" (floating cards, check marks). */
  pop: "back.out(1.6)",
  /** Scroll-linked movement must track the scroll 1:1. */
  scrub: "none",
} as const;

/** Durations in seconds. */
export const DUR = {
  /** Micro feedback inside a component. */
  micro: 0.3,
  /** Rows, chips and other small pieces of a component. */
  item: 0.45,
  /** Standard section reveal. */
  reveal: 0.7,
  /** Large objects (phones, boards, tickets) that need weight. */
  hero: 0.9,
} as const;

/** Stagger between siblings, in seconds. */
export const STAGGER = { tight: 0.06, base: 0.08, loose: 0.12 } as const;

/**
 * Runs `setup` only when the user has not asked for reduced motion.
 * With reduced motion the content simply renders in its final state.
 * Must be called inside a useGSAP() callback so it is reverted on unmount.
 */
export function withMotion(setup: () => void | (() => void)) {
  const mm = gsap.matchMedia();
  mm.add(MOTION_OK, setup);
  return () => mm.revert();
}

/**
 * The first-paint intro (header + hero) is pre-hidden by CSS while <html> has `intro-pending`
 * (set by an inline script in layout.tsx), so the server-rendered content does not flash
 * visible, vanish on hydration and animate in again. Call this right before building the
 * intro tweens: they then start from the hidden state in the same frame.
 */
export function releaseIntro() {
  document.documentElement.classList.remove("intro-pending");
}

/**
 * Standard reveal: a group of elements fades up once when its trigger enters the viewport.
 * Plays once (content never disappears again when scrolling back up).
 */
export function reveal(
  targets: gsap.TweenTarget,
  trigger: gsap.DOMTarget,
  vars: gsap.TweenVars = {},
  start = "top 80%",
) {
  return gsap.from(targets, {
    y: 24,
    opacity: 0,
    duration: DUR.reveal,
    stagger: STAGGER.base,
    ease: EASE.out,
    ...vars,
    scrollTrigger: { trigger: trigger as Element, start, once: true },
  });
}

export { gsap, ScrollTrigger, useGSAP };
