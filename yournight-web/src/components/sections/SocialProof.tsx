"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Quote } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const testimonials = [
  {
    quote: "Finally, we don't have to argue about who drank the most. The monthly ranking is basically our fantasy football now.",
    author: "Marc T.",
    role: "Weekend Crew Admin",
    color: "bg-blue-500/10 text-blue-500"
  },
  {
    quote: "I love that it works even when the club is in a basement with zero signal. It just syncs when I get outside.",
    author: "Laura G.",
    role: "Back-to-back MVP",
    color: "bg-orange-500/10 text-orange-500"
  },
  {
    quote: "The auto-summaries the next morning are legendary. It's like having a sports recap for our Saturday nights.",
    author: "Sergio P.",
    role: "Occasional MVP",
    color: "bg-purple-500/10 text-purple-500"
  }
];

export function SocialProof() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 75%",
        toggleActions: "play none none reverse"
      }
    });

    tl.from(".proof-header", {
      y: 20,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
      stagger: 0.1
    })
    .from(".proof-card", {
      y: 30,
      opacity: 0,
      duration: 0.6,
      ease: "power2.out",
      stagger: 0.15
    }, "-=0.2");
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-32 bg-background border-b border-border overflow-hidden relative">
      {/* Subtle Background Elements */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
      
      <div className="container px-4 md:px-6 mx-auto max-w-7xl relative z-10">
        <div className="flex flex-col items-center text-center max-w-3xl mx-auto mb-20 space-y-6">
          <div className="proof-header inline-flex rounded-full px-3 py-1 text-[10px] uppercase tracking-widest font-bold border border-border bg-card text-muted-foreground">
            Wall of Fame
          </div>
          <h2 className="proof-header text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-foreground leading-[1.1]">
            Loved by friend groups.
          </h2>
          <p className="proof-header text-muted-foreground text-lg max-w-xl mx-auto leading-relaxed">
            Don't just take our word for it. See what early adopters are saying about their nights out.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, idx) => (
            <div
              key={idx}
              className="proof-card bg-card border border-border p-8 rounded-2xl shadow-sm flex flex-col justify-between relative group hover:border-accent/50 transition-colors duration-300"
            >
              <Quote className="w-8 h-8 text-accent/20 mb-6 group-hover:text-accent/40 transition-colors" />
              <p className="text-foreground text-lg leading-relaxed mb-8 flex-1">
                "{t.quote}"
              </p>
              
              <div className="flex items-center gap-4 pt-6 border-t border-border">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-serif font-bold ${t.color}`}>
                  {t.author.charAt(0)}
                </div>
                <div>
                  <p className="text-foreground font-bold tracking-tight text-sm">{t.author}</p>
                  <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
