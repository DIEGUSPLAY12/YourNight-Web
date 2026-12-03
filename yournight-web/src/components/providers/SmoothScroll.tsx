"use client";

import { ReactLenis, useLenis } from "lenis/react";
import { ReactNode, useEffect, useState } from "react";
import { gsap, ScrollTrigger } from "@/lib/motion";

export default function SmoothScroll({ children }: { children: ReactNode }) {
  // Smooth wheel inertia is movement: turn it off for users who ask for reduced motion.
  const [reduceMotion, setReduceMotion] = useState(false);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduceMotion(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);

  return (
    <ReactLenis
      root
      options={{
        lerp: 0.1,
        smoothWheel: !reduceMotion,
        // Driven by GSAP's ticker (ScrollSync) so scroll and scroll-linked animation share one frame
        autoRaf: false,
        // In-page links (#contact, #how-it-works) scroll smoothly and clear the fixed header
        anchors: { offset: -80, immediate: reduceMotion },
      }}
    >
      <ScrollSync />
      {children}
    </ReactLenis>
  );
}

/**
 * One animation loop for the whole page: GSAP's ticker advances Lenis, and every Lenis scroll
 * updates ScrollTrigger in that same frame. Without this, Lenis and GSAP ran two separate
 * requestAnimationFrame loops and scrubbed parallax could trail the scroll by a frame.
 */
function ScrollSync() {
  const lenis = useLenis(ScrollTrigger.update);

  useEffect(() => {
    if (!lenis) return;
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    // Lenis already smooths; GSAP's lag smoothing would make the scroll jump after a long frame
    gsap.ticker.lagSmoothing(0);
    return () => gsap.ticker.remove(tick);
  }, [lenis]);

  // Scroll triggers cache their positions. When content above them changes height after load
  // (an FAQ opening, fonts or images settling), re-measure once the page stops changing size.
  useEffect(() => {
    let timer = 0;
    let lastHeight = document.body.scrollHeight;
    const observer = new ResizeObserver(() => {
      const height = document.body.scrollHeight;
      if (height === lastHeight) return;
      lastHeight = height;
      clearTimeout(timer);
      timer = window.setTimeout(() => ScrollTrigger.refresh(), 200);
    });
    observer.observe(document.body);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
    };
  }, []);

  return null;
}
