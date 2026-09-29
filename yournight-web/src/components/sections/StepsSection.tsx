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
        <div className="grid lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Sticky Header */}
          <div className="lg:col-span-5 lg:sticky lg:top-40 space-y-6">
            <div className="step-header inline-flex rounded-full px-3 py-1 text-[10px] uppercase tracking-widest font-bold border border-border bg-card text-muted-foreground">
              How It Works
            </div>
            <h2 className="step-header text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-foreground leading-[1.1]">
              A night on <br /> <span className="text-accent italic">YourNight.</span>
            </h2>
            <p className="step-header text-muted-foreground text-lg leading-relaxed max-w-md">
              Three steps to make your nights legendary, without spending the whole night glued to your phone.
            </p>
          </div>

          {/* Right Scrolling Steps */}
          <div className="lg:col-span-7 space-y-20 lg:space-y-24 relative mt-16 lg:mt-0">
            {/* Vertical Line */}
            <div className="absolute left-6 md:left-8 top-10 bottom-10 w-px bg-border border-dashed hidden md:block" />

            {/* Step 1 */}
            <div className="step-container relative pl-0 md:pl-20">
              {/* Step indicator */}
              <div className="hidden md:flex absolute left-0 top-0 w-16 h-16 bg-background items-center justify-center -translate-x-1/2">
                <div className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center font-bold text-sm text-foreground shadow-sm">
                  01
                </div>
              </div>

              <div className="bg-card border border-border p-8 rounded-2xl shadow-sm relative overflow-hidden group hover:border-accent/50 transition-colors duration-300">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-background border border-border flex items-center justify-center">
                    <CalendarClock className="w-5 h-5 text-foreground group-hover:text-accent transition-colors" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-foreground">Schedule the Event</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  Create an event with a start and end time. Everyone in your group decides whether they're going in a simple RSVP card.
                </p>

                {/* Mockup Card */}
                <div className="bg-background border border-border p-6 rounded-xl shadow-inner relative max-w-sm">
                  <div className="flex justify-between items-start mb-6">
                    <div>
                      <h4 className="font-bold text-lg text-foreground">Saturday Night</h4>
                      <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-1">Today • 10:00 PM</p>
                    </div>
                    <div className="bg-card border border-border px-2 py-1 rounded text-[10px] uppercase font-bold tracking-widest text-accent">In 4 hours</div>
                  </div>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 border border-border rounded-lg bg-card">
                      <span className="font-bold text-sm">Going</span>
                      <span className="font-serif font-bold text-accent">5 / 8</span>
                    </div>
                    <button className="w-full py-3 bg-accent text-accent-foreground font-bold text-sm rounded-lg flex items-center justify-center gap-2 hover:bg-accent/90 transition-colors">
                      RSVP <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2 */}
            <div className="step-container relative pl-0 md:pl-20">
              <div className="hidden md:flex absolute left-0 top-0 w-16 h-16 bg-background items-center justify-center -translate-x-1/2">
                <div className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center font-bold text-sm text-foreground shadow-sm">
                  02
                </div>
              </div>

              <div className="bg-card border border-border p-8 rounded-2xl shadow-sm relative overflow-hidden group hover:border-accent/50 transition-colors duration-300">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-background border border-border flex items-center justify-center">
                    <Wine className="w-5 h-5 text-foreground group-hover:text-accent transition-colors" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-foreground">Track Your Drinks</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  When the event starts, track what you drink with a single tap. Upload photos directly to the timeline so nothing gets lost.
                </p>

                {/* Mockup Card */}
                <div className="bg-background border border-border p-6 rounded-xl shadow-inner relative max-w-sm">
                  <h4 className="font-bold text-xs uppercase tracking-widest text-muted-foreground mb-4 border-b border-border pb-2">Your Consumption</h4>
                  <div className="space-y-3 relative">
                    {[
                      { name: 'Beer', count: 3 },
                      { name: 'Cocktail', count: 1 },
                      { name: 'Shot', count: 2 }
                    ].map((drink, i) => (
                      <div key={drink.name} className="flex items-center justify-between p-3 border border-border rounded-lg bg-card">
                        <span className="font-bold text-sm text-foreground">{drink.name}</span>
                        <div className="flex items-center gap-4">
                          <span className="font-serif font-bold text-lg">{drink.count}</span>
                          <button className="w-8 h-8 rounded border border-border bg-background flex items-center justify-center hover:bg-black/5 transition-colors">
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                    
                    {/* Floating Badge */}
                    <div className="absolute -left-8 top-1/2 bg-accent text-accent-foreground text-xs font-bold px-3 py-1.5 rounded shadow-lg rotate-[-5deg] group-hover:-rotate-[-10deg] group-hover:scale-110 transition-transform">
                      +1 Cocktail
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 3 */}
            <div className="step-container relative pl-0 md:pl-20">
              <div className="hidden md:flex absolute left-0 top-0 w-16 h-16 bg-background items-center justify-center -translate-x-1/2">
                <div className="w-10 h-10 rounded-full bg-card border border-border flex items-center justify-center font-bold text-sm text-foreground shadow-sm">
                  03
                </div>
              </div>

              <div className="bg-card border border-border p-8 rounded-2xl shadow-sm relative overflow-hidden group hover:border-accent/50 transition-colors duration-300">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-lg bg-background border border-border flex items-center justify-center">
                    <BarChart3 className="w-5 h-5 text-foreground group-hover:text-accent transition-colors" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-foreground">Vote & Summarize</h3>
                </div>
                <p className="text-muted-foreground leading-relaxed mb-8">
                  When the event ends, everyone votes for the MVP. An automatic summary is published to the chat, updating the global leaderboard.
                </p>

                {/* Mockup Card */}
                <div className="bg-background border border-border p-6 rounded-xl shadow-inner relative max-w-sm">
                  <div className="text-center mb-6">
                    <div className="inline-block w-12 h-12 rounded-full bg-accent/10 border border-border flex items-center justify-center mb-3">
                      <span className="text-2xl">👑</span>
                    </div>
                    <h4 className="font-serif font-bold text-lg">Cast your MVP Vote</h4>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-muted-foreground mt-1">Voting closes in 12h</p>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <button className="p-3 border border-border bg-card rounded-lg font-bold text-sm hover:border-accent hover:text-accent transition-colors">Laura</button>
                    <button className="p-3 border border-border bg-card rounded-lg font-bold text-sm hover:border-accent hover:text-accent transition-colors">Marc</button>
                    <button className="p-3 border border-accent bg-accent/10 text-accent rounded-lg font-bold text-sm flex items-center justify-center gap-2">
                      Sergio <Check className="w-3 h-3 text-accent" />
                    </button>
                    <button className="p-3 border border-border bg-card rounded-lg font-bold text-sm hover:border-accent hover:text-accent transition-colors">David</button>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}
