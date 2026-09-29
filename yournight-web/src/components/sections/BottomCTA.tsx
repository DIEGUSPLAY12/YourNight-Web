"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Download, Plus, Check, Crown } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function BottomCTA() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from(".cta-text > *", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
        toggleActions: "play none none reverse"
      },
      y: 20,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: "power2.out"
    });

    gsap.from(".cta-floating-1", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 60%",
        toggleActions: "play none none reverse"
      },
      y: 60,
      rotation: -18,
      opacity: 0,
      duration: 1,
      ease: "elastic.out(1, 0.7)"
    });

    gsap.from(".cta-floating-2", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 60%",
        toggleActions: "play none none reverse"
      },
      y: 60,
      rotation: 12,
      opacity: 0,
      duration: 1,
      delay: 0.1,
      ease: "elastic.out(1, 0.7)"
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-32 lg:py-48 bg-card relative overflow-hidden border-b border-border">
      {/* Decorative large monogram */}
      <div className="absolute -right-32 -bottom-32 text-[400px] font-serif font-bold text-foreground/5 leading-none select-none pointer-events-none">
        YN
      </div>

      <div className="container px-4 md:px-6 mx-auto max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-8 items-center">
          
          <div className="cta-text space-y-10">
            <div className="inline-flex rounded-full px-4 py-1.5 text-xs uppercase tracking-widest font-bold border border-border bg-background text-muted-foreground">
              Get Started
            </div>

            <h2 className="text-5xl md:text-7xl font-serif font-bold tracking-tight text-foreground leading-[1.05]">
              Make your next night out <span className="text-accent italic pr-2">legendary.</span>
            </h2>
            
            <div>
              <button className="group relative pl-8 pr-2 py-2 bg-accent text-accent-foreground rounded-full font-bold text-xl overflow-hidden transition-transform duration-300 active:scale-[0.98] flex items-center gap-6">
                <span className="relative z-10">Download APK</span>
                <div className="w-14 h-14 rounded-full bg-accent-foreground/10 flex items-center justify-center transition-transform duration-300 group-hover:bg-accent-foreground/20">
                  <Download className="w-6 h-6 transition-transform duration-300 group-hover:translate-y-[2px]" />
                </div>
              </button>
            </div>
          </div>

          <div className="relative h-full min-h-[300px] hidden lg:block">
            {/* Floating Composition */}
            <div className="cta-floating-1 absolute top-10 left-10 bg-background border border-border p-4 rounded-xl shadow-2xl w-64 z-20 transform -rotate-12 hover:-rotate-6 transition-transform duration-500">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center">
                  <Crown className="w-5 h-5" />
                </div>
                <div>
                  <p className="font-bold text-sm">Laura won MVP</p>
                  <p className="text-xs text-muted-foreground">Saturday Night</p>
                </div>
              </div>
            </div>

            <div className="cta-floating-2 absolute bottom-10 right-10 bg-background border border-border p-4 rounded-xl shadow-2xl w-64 z-10 transform rotate-8 hover:rotate-3 transition-transform duration-500">
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-sm">Drinks Tracked</span>
                <span className="text-accent font-serif font-bold">12</span>
              </div>
              <div className="w-full bg-card h-2 rounded-full overflow-hidden">
                <div className="bg-accent w-3/4 h-full" />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
