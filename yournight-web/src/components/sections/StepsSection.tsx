"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CalendarClock, Wine, BarChart3, Plus, ArrowRight, Check } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function StepsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
        toggleActions: "play none none reverse"
      }
    });

    tl.from(".step-header", {
      y: 20,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
      stagger: 0.1
    });

    // Animate each step card sequentially
    const steps = gsap.utils.toArray('.step-container');
    steps.forEach((step: any, i) => {
      // Alternate animation direction for desktop
      const isEven = i % 2 !== 0;
      
      gsap.from(step, {
        scrollTrigger: {
          trigger: step,
          start: "top 85%",
          toggleActions: "play none none reverse"
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        ease: "power3.out"
      });
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-32 bg-background border-b border-border overflow-hidden relative">
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#E8E3D9_1px,transparent_1px),linear-gradient(to_bottom,#E8E3D9_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20 pointer-events-none" />

      <div className="container px-4 md:px-6 mx-auto max-w-7xl relative z-10">
        
        {/* Centered Header */}
        <div className="max-w-3xl mx-auto text-center mb-24 space-y-6">
          <div className="step-header inline-flex rounded-full px-3 py-1 text-[10px] uppercase tracking-widest font-bold border border-border bg-card text-muted-foreground">
            How It Works
          </div>
          <h2 className="step-header text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-foreground leading-[1.1]">
            A night on <br className="hidden md:block" /> <span className="text-accent italic">YourNight.</span>
          </h2>
          <p className="step-header text-muted-foreground text-lg leading-relaxed mx-auto max-w-md">
            Three steps to make your nights legendary, without spending the whole night glued to your phone.
          </p>
        </div>

        {/* Alternating Timeline */}
        <div className="relative max-w-4xl mx-auto">
          {/* Vertical Center Line */}
          <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border border-dashed md:-translate-x-1/2" />

          <div className="space-y-12 md:space-y-8">
            
            {/* Step 1: Left */}
            <div className="step-container relative flex flex-col md:flex-row items-center md:justify-between group">
              {/* Desktop Connector */}
              <div className="hidden md:block absolute top-1/2 left-1/2 w-12 h-px bg-border border-dashed -translate-y-1/2 -translate-x-full group-hover:border-accent/50 transition-colors duration-300" />
              
              {/* Marker */}
              <div className="absolute left-0 md:left-1/2 top-0 md:top-1/2 w-12 h-12 bg-background border border-border rounded-full flex items-center justify-center font-bold text-sm text-foreground shadow-sm md:-translate-x-1/2 md:-translate-y-1/2 z-10 group-hover:border-accent transition-colors duration-300">
                01
              </div>
              
              {/* Card - Left */}
              <div className="w-full md:w-[calc(50%-3rem)] pl-16 md:pl-0">
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm group-hover:border-accent/50 transition-colors duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center">
                      <CalendarClock className="w-4 h-4 text-foreground group-hover:text-accent transition-colors" />
                    </div>
                    <h3 className="text-xl font-serif font-bold text-foreground">Schedule Event</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    Create an event with a start and end time. Everyone in your group decides whether they're going in a simple RSVP card.
                  </p>

                  <div className="bg-background border border-border p-4 rounded-xl shadow-inner relative max-w-sm">
                    <div className="flex justify-between items-start mb-4">
                      <div>
                        <h4 className="font-bold text-sm text-foreground">Saturday Night</h4>
                        <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mt-1">Today • 10:00 PM</p>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between p-2.5 border border-border rounded-lg bg-card">
                        <span className="font-bold text-xs">Going</span>
                        <span className="font-serif font-bold text-xs text-accent">5 / 8</span>
                      </div>
                      <button className="w-full py-2.5 bg-accent text-accent-foreground font-bold text-xs rounded-lg flex items-center justify-center gap-2 hover:bg-accent/90 transition-colors">
                        RSVP <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Empty Space Right */}
              <div className="hidden md:block md:w-[calc(50%-3rem)]" />
            </div>

            {/* Step 2: Right */}
            <div className="step-container relative flex flex-col md:flex-row items-center md:justify-between group">
              {/* Desktop Connector */}
              <div className="hidden md:block absolute top-1/2 right-1/2 w-12 h-px bg-border border-dashed -translate-y-1/2 translate-x-full group-hover:border-accent/50 transition-colors duration-300" />
              
              {/* Marker */}
              <div className="absolute left-0 md:left-1/2 top-0 md:top-1/2 w-12 h-12 bg-background border border-border rounded-full flex items-center justify-center font-bold text-sm text-foreground shadow-sm md:-translate-x-1/2 md:-translate-y-1/2 z-10 group-hover:border-accent transition-colors duration-300">
                02
              </div>
              
              {/* Empty Space Left */}
              <div className="hidden md:block md:w-[calc(50%-3rem)]" />
              
              {/* Card - Right */}
              <div className="w-full md:w-[calc(50%-3rem)] pl-16 md:pl-0">
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm group-hover:border-accent/50 transition-colors duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center">
                      <Wine className="w-4 h-4 text-foreground group-hover:text-accent transition-colors" />
                    </div>
                    <h3 className="text-xl font-serif font-bold text-foreground">Track Your Drinks</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    When the event starts, track what you drink with a single tap. Upload photos directly to the timeline so nothing gets lost.
                  </p>

                  <div className="bg-background border border-border p-4 rounded-xl shadow-inner relative max-w-sm">
                    <h4 className="font-bold text-[10px] uppercase tracking-widest text-muted-foreground mb-3 border-b border-border pb-2">Consumption</h4>
                    <div className="space-y-2 relative">
                      {[
                        { name: 'Beer', count: 3 },
                        { name: 'Cocktail', count: 1 },
                      ].map((drink, i) => (
                        <div key={drink.name} className="flex items-center justify-between p-2.5 border border-border rounded-lg bg-card">
                          <span className="font-bold text-xs text-foreground">{drink.name}</span>
                          <div className="flex items-center gap-3">
                            <span className="font-serif font-bold text-sm">{drink.count}</span>
                            <button className="w-6 h-6 rounded border border-border bg-background flex items-center justify-center hover:bg-black/5 transition-colors">
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                        </div>
                      ))}
                      {/* Floating Badge */}
                      <div className="absolute -left-6 top-1/2 bg-accent text-accent-foreground text-[10px] font-bold px-2 py-1 rounded shadow-lg rotate-[-5deg] group-hover:-rotate-[-10deg] group-hover:scale-110 transition-transform">
                        +1 Cocktail
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3: Left */}
            <div className="step-container relative flex flex-col md:flex-row items-center md:justify-between group">
              {/* Desktop Connector */}
              <div className="hidden md:block absolute top-1/2 left-1/2 w-12 h-px bg-border border-dashed -translate-y-1/2 -translate-x-full group-hover:border-accent/50 transition-colors duration-300" />
              
              {/* Marker */}
              <div className="absolute left-0 md:left-1/2 top-0 md:top-1/2 w-12 h-12 bg-background border border-border rounded-full flex items-center justify-center font-bold text-sm text-foreground shadow-sm md:-translate-x-1/2 md:-translate-y-1/2 z-10 group-hover:border-accent transition-colors duration-300">
                03
              </div>
              
              {/* Card - Left */}
              <div className="w-full md:w-[calc(50%-3rem)] pl-16 md:pl-0">
                <div className="bg-card border border-border p-6 rounded-2xl shadow-sm group-hover:border-accent/50 transition-colors duration-300">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center">
                      <BarChart3 className="w-4 h-4 text-foreground group-hover:text-accent transition-colors" />
                    </div>
                    <h3 className="text-xl font-serif font-bold text-foreground">Vote & Summarize</h3>
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-6">
                    When the event ends, everyone votes for the MVP. An automatic summary is published to the chat, updating the global leaderboard.
                  </p>

                  <div className="bg-background border border-border p-4 rounded-xl shadow-inner relative max-w-sm">
                    <div className="text-center mb-4">
                      <div className="inline-block w-10 h-10 rounded-full bg-accent/10 border border-border flex items-center justify-center mb-2">
                        <span className="text-lg">👑</span>
                      </div>
                      <h4 className="font-serif font-bold text-sm">Cast your MVP Vote</h4>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <button className="p-2 border border-border bg-card rounded-lg font-bold text-[10px] hover:border-accent hover:text-accent transition-colors">Laura</button>
                      <button className="p-2 border border-border bg-card rounded-lg font-bold text-[10px] hover:border-accent hover:text-accent transition-colors">Marc</button>
                      <button className="p-2 border border-accent bg-accent/10 text-accent rounded-lg font-bold text-[10px] flex items-center justify-center gap-1">
                        Sergio <Check className="w-2.5 h-2.5 text-accent" />
                      </button>
                      <button className="p-2 border border-border bg-card rounded-lg font-bold text-[10px] hover:border-accent hover:text-accent transition-colors">David</button>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Empty Space Right */}
              <div className="hidden md:block md:w-[calc(50%-3rem)]" />
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
