"use client";

import { ReactLenis } from "lenis/react";
import { ReactNode, useEffect, useState } from "react";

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
        // In-page links (#contact, #how-it-works) scroll smoothly and clear the fixed header
        anchors: { offset: -80, immediate: reduceMotion },
      }}
    >
      {children}
    </ReactLenis>
  );
}
