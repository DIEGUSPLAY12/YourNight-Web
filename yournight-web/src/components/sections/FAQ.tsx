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
      ease: "power2.out"
    });

    gsap.from(".faq-item", {
      scrollTrigger: {
        trigger: ".faq-list",
        start: "top 80%",
        toggleActions: "play none none reverse"
      },
      y: 20,
      opacity: 0,
      duration: 0.6,
      stagger: 0.1,
      ease: "power2.out"
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-32 bg-background border-b border-border">
      <div className="container px-4 md:px-6 mx-auto max-w-4xl">
        <div className="text-center mb-20">
          <h2 className="faq-header text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-foreground mb-4">
            Common Questions
          </h2>
        </div>

        <div className="faq-list space-y-4">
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
      className={`border rounded-xl bg-card transition-colors duration-300 ${
        isOpen ? "border-accent/40 bg-accent/[0.02]" : "border-border hover:border-foreground/30 hover:bg-black/[0.02]"
      }`}
    >
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-6 md:p-8 text-left outline-none group"
      >
        <span className="text-xl font-serif font-bold text-foreground pr-8">{question}</span>
        
        {/* Animated Icon via CSS */}
        <div
          className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
            isOpen 
              ? "bg-accent text-background border-accent rotate-45" 
              : "bg-transparent text-accent border-border group-hover:border-accent"
          }`}
        >
          <Plus className="w-4 h-4" />
        </div>
      </button>
      
      {/* CSS Grid Animated Accordion */}
      <div className={`grid transition-all duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'}`}>
        <div className="overflow-hidden">
          <div className="px-6 md:px-8 pb-8 text-muted-foreground leading-relaxed text-lg">
            {answer}
          </div>
        </div>
      </div>
    </div>
  );
}
