"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Check, QrCode } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export function Pricing() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from(".pricing-text > *", {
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

    gsap.from(".pricing-ticket", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 60%",
        toggleActions: "play none none reverse"
      },
      y: 40,
      rotation: -5,
      opacity: 0,
      duration: 0.8,
      ease: "power3.out"
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-32 bg-card border-b border-border overflow-hidden">
      <div className="container px-4 md:px-6 mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 items-center">
          
          <div className="lg:col-span-5">
            <SectionHeader
              animationClass="pricing-text"
              alignment="left"
              eyebrow="Pricing"
              accentText="Simple"
              headingSuffix="Pricing."
              subtitle="We believe your memories shouldn't be held hostage by subscriptions. No ads. No tracking. Just pure, competitive fun with your friends."
            />
          </div>

          <div className="lg:col-span-6 lg:col-start-7 relative">
            {/* Background Structural Accent */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#E8E3D9_1px,transparent_1px),linear-gradient(to_bottom,#E8E3D9_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-40 -rotate-3 rounded-3xl pointer-events-none" />
            
            <div className="pricing-ticket relative z-10 max-w-md mx-auto lg:ml-auto p-8 rounded-xl bg-background border border-border shadow-2xl transform rotate-2">
              {/* Ticket Header */}
              <div className="flex justify-between items-start border-b border-dashed border-border pb-6 mb-6">
                <div>
                  <h3 className="text-2xl font-serif font-bold text-foreground mb-1">Early Adopter</h3>
                  <p className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Lifetime Access</p>
                </div>
                <div className="bg-accent text-accent-foreground font-bold text-sm px-3 py-1 rounded-full">
                  100% Free
                </div>
              </div>
              
              <div className="flex items-baseline gap-2 mb-8">
                <span className="text-6xl font-serif font-bold text-foreground">$0</span>
                <span className="text-muted-foreground font-medium">/ forever</span>
              </div>
              
              <ul className="space-y-4 mb-8 text-sm font-medium">
                {[
                  "Unlimited events and drinks tracking",
                  "Private group chat",
                  "MVP voting & Monthly Rankings",
                  "Offline syncing",
                  "Shared photo gallery",
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4 text-foreground">
                    <div className="w-5 h-5 rounded-full bg-accent/10 flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3 text-accent" strokeWidth={3} />
                    </div>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {/* Ticket Footer / Barcode */}
              <div className="border-t border-dashed border-border pt-6 mt-2 flex items-center justify-between">
                <div className="flex flex-col gap-1">
                  <div className="flex gap-1">
                    {[1,0,1,1,0,1,0,0,1,1,1,0,1].map((bar, i) => (
                      <div key={i} className={`h-8 ${bar ? 'w-1.5' : 'w-0.5'} bg-foreground rounded-sm`} />
                    ))}
                  </div>
                  <span className="text-[10px] font-bold tracking-[0.3em] text-muted-foreground uppercase text-center">YN-84920</span>
                </div>
                <button className="bg-accent text-accent-foreground font-bold px-6 py-3 rounded-lg hover:opacity-90 transition-opacity">
                  Download
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
