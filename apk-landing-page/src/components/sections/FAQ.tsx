"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Plus } from "lucide-react";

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

  return (
    <section className="py-32 bg-background border-b border-border">
      <div className="container px-4 md:px-6 mx-auto max-w-4xl">
        <div className="text-center mb-20">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-foreground mb-4">
            Common Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, idx) => (
            <FAQItem 
              key={idx} 
              question={faq.q} 
              answer={faq.a} 
              isOpen={openIndex === idx}
              onToggle={() => setOpenIndex(openIndex === idx ? null : idx)}
            />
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
        
        {/* Animated Icon */}
        <motion.div
          animate={{ rotate: isOpen ? 45 : 0 }}
          transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
          className={`shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-colors duration-300 ${
            isOpen 
              ? "bg-accent text-background border-accent" 
              : "bg-transparent text-accent border-border group-hover:border-accent"
          }`}
        >
          <Plus className="w-4 h-4" />
        </motion.div>
      </button>
      
      <AnimatePresence initial={false}>
        {isOpen && (
          <motion.div
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
            className="overflow-hidden"
          >
            <motion.div 
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.25, ease: "easeOut", delay: 0.05 }}
              className="px-6 md:px-8 pb-8 text-muted-foreground leading-relaxed text-lg"
            >
              {answer}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
