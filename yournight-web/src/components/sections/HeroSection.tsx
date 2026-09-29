"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Download, ShieldCheck, Trophy, Sparkles } from "lucide-react";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
    
    tl.from(".hero-content > *", {
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      delay: 0.1
    })
    .from(".hero-mockup", {
      x: 30,
      opacity: 0,
      duration: 1,
      rotation: 5
    }, "-=0.6")
    .from(".hero-accent", {
      scale: 0.8,
      opacity: 0,
      duration: 0.6,
      ease: "back.out(1.7)"
    }, "-=0.4");
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="relative min-h-[100dvh] flex items-center justify-center pt-32 pb-24 overflow-hidden border-b border-border">
      <div className="container px-4 md:px-6 relative z-10 mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          
          <div className="hero-content lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left space-y-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-card text-foreground text-xs font-semibold tracking-widest uppercase">
              <Sparkles className="w-3.5 h-3.5 text-accent" strokeWidth={2.5} />
              <span>Version 1.2</span>
            </div>

            <h1 className="text-5xl md:text-7xl font-serif text-foreground leading-[1.05] tracking-tight">
              The definitive <br className="hidden md:block" />
              <span className="text-accent italic pr-2">night-out</span> journal.
            </h1>

            <p className="text-lg md:text-xl text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
              What used to be scattered across group messages and lost photos is now an organized record. Track drinks, vote for the MVP, and compete in monthly rankings.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-6 pt-4 w-full sm:w-auto">
              <button className="group relative w-full sm:w-auto pl-8 pr-2 py-2 bg-accent text-accent-foreground rounded-full font-bold text-lg overflow-hidden transition-transform duration-300 active:scale-[0.98] flex items-center justify-center gap-6">
                <span className="relative z-10">Download APK</span>
                <div className="w-12 h-12 rounded-full bg-accent-foreground/10 flex items-center justify-center transition-transform duration-300 group-hover:bg-accent-foreground/20">
                  <Download className="w-5 h-5 transition-transform duration-300 group-hover:translate-y-[2px]" />
                </div>
              </button>
              
              <div className="flex items-center gap-2 text-sm text-muted-foreground font-medium">
                <ShieldCheck className="w-4 h-4 text-accent" />
                <span>For Android &middot; Free</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-5 relative w-full max-w-md mx-auto lg:ml-auto">
            {/* Structural Mockup */}
            <div className="hero-mockup p-3 rounded-t-[3rem] rounded-b-[3rem] bg-card border border-border shadow-2xl shadow-black/5 transform -rotate-2 hover:rotate-0 transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)]">
              <div className="relative aspect-[9/16] w-full rounded-[calc(3rem-0.75rem)] bg-background border border-border overflow-hidden">
                {/* Minimal Header */}
                <div className="absolute top-0 inset-x-0 h-16 border-b border-border bg-card/80 backdrop-blur-md flex items-center px-6 z-20">
                  <span className="font-serif font-bold text-lg">Marc's Birthday</span>
                </div>
                
                {/* Vintage Photo */}
                <div className="absolute inset-x-0 top-16 bottom-0 bg-[url('https://images.unsplash.com/photo-1514525253161-7a46d19cd819?q=80&w=2564&auto=format&fit=crop')] bg-cover bg-center opacity-90 saturate-50 contrast-125"></div>
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent pointer-events-none" />
                
                {/* Content Overlay */}
                <div className="absolute bottom-6 left-5 right-5 bg-card/95 backdrop-blur-md p-5 rounded-2xl border border-border">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                      <Trophy className="w-5 h-5 text-accent" />
                    </div>
                    <div>
                      <p className="text-xs font-bold tracking-widest text-muted-foreground uppercase">MVP of the Night</p>
                      <h3 className="text-lg font-serif font-bold text-foreground">Laura H.</h3>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Total Points</span>
                      <span className="text-foreground font-bold">8 pts</span>
                    </div>
                    <div className="w-full h-1.5 bg-border rounded-full overflow-hidden">
                      <div className="h-full w-[80%] bg-accent" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Structural Accent Element */}
            <div className="hero-accent absolute -right-6 top-1/4 bg-card border border-border px-5 py-4 rounded-xl shadow-xl transform rotate-3">
              <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Status</p>
              <p className="text-sm font-serif font-bold text-foreground">Event Live</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
