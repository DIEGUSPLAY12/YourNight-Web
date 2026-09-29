"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Plus } from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

const faqs = [
  {
    q: "Why is it only available as an APK?",
    a: "Because YourNight involves drinking games and tracking consumption, standard app stores have strict policies that often misinterpret our gamification. Direct download ensures you get the uncompromised experience.",
  },
  {
    q: "Do I need a constant internet connection?",
    a: "Not at all. We know clubs often have terrible reception. You can track everything offline. The moment your phone regains signal, the app automatically syncs your drinks and votes to the server.",
  },
  {
    q: "Is it a public social network?",
    a: "No, YourNight is entirely private. You can only join a group via a direct invite link/code from the administrator. No strangers, no public feeds.",
  },
  {
    q: "Why do photos disappear after 30 days?",
    a: "To keep the app free and lightning fast, we don't hoard data. Photos expire after 30 days to save server space, but don't worry—the app warns you 3 days before so you can save the best ones to your phone. Plus, event cover photos are kept forever.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(() => {
    gsap.from(".faq-header", {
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

    gsap.from(".faq-item", {
      scrollTrigger: {
        trigger: ".faq-list",
        start: "top 80%",
        toggleActions: "play none none reverse"
      },
      y: 30,
      opacity: 0,
      duration: 0.8,
      stagger: 0.1,
      ease: "power3.out"
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-32 md:py-48 bg-background border-b border-border relative overflow-hidden">
      <div className="container px-4 md:px-6 mx-auto max-w-6xl relative z-10">
        
        {/* Premium Header Treatment */}
        <div className="max-w-2xl mx-auto text-center mb-20 space-y-6">
          <div className="faq-header inline-flex rounded-full px-3 py-1 text-[10px] uppercase tracking-widest font-bold border border-border bg-card text-muted-foreground">
            The Details
          </div>
          <h2 className="faq-header text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-foreground leading-[1.1]">
            Common <span className="text-accent italic">Questions.</span>
          </h2>
          <div className="faq-header w-12 h-1 bg-accent/50 mx-auto rounded-full mt-4" />
        </div>

        {/* 2-Column Desktop Grid for rhythm/variation */}
        <div className="faq-list grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          {faqs.map((faq, idx) => (
            <div key={idx} className="faq-item">
              <FAQItem 
                question={faq.q} 
                answer={faq.a} 
                isOpen={openIndex === idx}
                onToggle={() => setOpenIndex(openIndex === idx ? null : idx)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function FAQItem({ 
  question, 
  answer, 
  isOpen, 
  onToggle 
}: { 
  question: string; 
  answer: string; 
  isOpen: boolean; 
  onToggle: () => void; 
}) {
  return (
    <div 
      className={`relative rounded-2xl transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] overflow-hidden border ${
        isOpen 
          ? "border-accent/30 bg-card shadow-[0_0_40px_rgba(109,40,217,0.1)]" 
          : "border-border bg-background hover:bg-card hover:border-accent/40"
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-start justify-between p-6 md:p-8 text-left outline-none group"
      >
        <span className={`text-xl md:text-2xl font-serif font-bold transition-colors duration-300 pr-6 ${
          isOpen ? "text-accent" : "text-foreground group-hover:text-accent/80"
        }`}>
          {question}
        </span>
        
        {/* Tactile, Filled Icon Treatment */}
        <div
          className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${
            isOpen 
              ? "bg-accent text-accent-foreground rotate-45 shadow-[0_0_15px_rgba(109,40,217,0.5)]" 
              : "bg-background border border-border text-foreground group-hover:bg-accent group-hover:border-accent group-hover:text-accent-foreground"
          }`}
        >
          <Plus className="w-5 h-5" />
        </div>
      </button>
      
      {/* Enhanced CSS Grid Animated Accordion */}
      <div className={`grid transition-all duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <div className="px-6 md:px-8 pb-8 pt-2">
            <p className="text-muted-foreground leading-relaxed text-base md:text-lg border-t border-border/50 pt-6">
              {answer}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
