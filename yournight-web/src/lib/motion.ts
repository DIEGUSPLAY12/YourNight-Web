"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

/** Media query under which movement-based animation is allowed. */
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/** Strong ease-out used for entrances (mirrors --ease-out-strong in globals.css). */
export const EASE_OUT = "power3.out";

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
    duration: 0.7,
    stagger: 0.08,
    ease: EASE_OUT,
    ...vars,
    scrollTrigger: { trigger: trigger as Element, start, once: true },
  });
}

export { gsap, ScrollTrigger, useGSAP };
