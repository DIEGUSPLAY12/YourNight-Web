"use client";

import { useId, useRef, useState } from "react";
import { Plus } from "lucide-react";
import { STAGGER, reveal, useGSAP, withMotion } from "@/lib/motion";
import { SectionHeader } from "@/components/ui/SectionHeader";

const faqs = [
  {
    q: "Why an APK instead of Google Play?",
    a: "Apps that award points for drinking risk being rejected by Google Play. YourNight will ship as a direct APK download for Android, so your group can install it without waiting on store approval.",
  },
  {
    q: "Do I need a constant internet connection?",
    a: "No. Clubs often have terrible reception, so drinks are saved on your phone with their real time and sent when the signal returns. Anything recorded inside the event's schedule still counts.",
  },
  {
    q: "Who can see our group?",
    a: "Only its members. You join a group with a code or link from someone already in it. There are no public feeds, profiles or strangers.",
  },
  {
    q: "Can we change how points work?",
    a: "Yes. Group admins choose the drink categories, how many points each award and each vote is worth (zero included), how long voting lasts and how long photos are kept. Closed nights are never recalculated.",
  },
  {
    q: "What if someone forgets to vote?",
    a: "Voting lasts 24 hours and closes early if everyone has voted. Anyone who hasn't voted gets a reminder a few hours before it closes. If nobody votes, there's simply no MVP that night.",
  },
  {
    q: "Why do photos disappear after 30 days?",
    a: "Storage is what keeps the app free, so photos expire after 30 days (groups can shorten it). The app warns you 3 days before so you can save them, and each event's cover photo is kept forever. Points, rankings and summaries never expire.",
  },
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () =>
      withMotion(() => {
        reveal(".faq-header", sectionRef.current, {}, "top 75%");
        reveal(".faq-item", ".faq-list", { y: 24, stagger: STAGGER.tight });
      }),
    { scope: sectionRef },
  );

  return (
    <section ref={sectionRef} id="faq" className="py-28 md:py-32 bg-background border-b border-border relative overflow-hidden">
      <div className="container px-4 md:px-6 mx-auto max-w-6xl relative z-10">
        <div className="mb-14 md:mb-16">
          <SectionHeader animationClass="faq-header" alignment="left" headingPrefix="Common" accentText="questions." />
        </div>

        <div className="faq-list grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 items-start">
          {faqs.map((faq, idx) => (
            <div key={faq.q} className="faq-item">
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
  onToggle,
}: {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}) {
  const id = useId();
  const panelId = `${id}-panel`;
  const buttonId = `${id}-button`;

  return (
    <div
      className={`relative rounded-2xl transition-[background-color,border-color,box-shadow] duration-500 ease-out-strong overflow-hidden border ${
        isOpen
          ? "border-accent/30 bg-card shadow-[0_0_40px_rgba(109,40,217,0.1)]"
          : "border-border bg-background hover:bg-card hover:border-accent/40"
      }`}
    >
      <h3>
        <button
          id={buttonId}
          type="button"
          onClick={onToggle}
          aria-expanded={isOpen}
          aria-controls={panelId}
          className="w-full flex items-start justify-between p-6 md:p-8 text-left group rounded-2xl"
        >
          <span
            className={`text-lg md:text-2xl font-serif font-bold transition-colors duration-300 pr-6 ${
              isOpen ? "text-highlight" : "text-foreground group-hover:text-highlight/90"
            }`}
          >
            {question}
          </span>

          <span
            aria-hidden="true"
            className={`shrink-0 w-10 h-10 rounded-full flex items-center justify-center transition-[rotate,background-color,border-color,color] duration-300 ease-out-strong ${
              isOpen
                ? "bg-accent text-accent-foreground rotate-45"
                : "bg-background border border-border text-foreground group-hover:bg-accent group-hover:border-accent group-hover:text-accent-foreground"
            }`}
          >
            <Plus className="w-5 h-5" />
          </span>
        </button>
      </h3>

      <div
        id={panelId}
        role="region"
        aria-labelledby={buttonId}
        className={`grid ${isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
        // Opening: the panel makes room first, then the answer fades in.
        // Closing: the answer fades out quickly while the panel folds, so text never collapses visibly.
        style={{
          transition: isOpen
            ? "grid-template-rows 500ms var(--ease-glide), opacity 320ms var(--ease-out-strong) 120ms"
            : "grid-template-rows 420ms var(--ease-glide), opacity 180ms var(--ease-out-strong)",
        }}
      >
        <div className="overflow-hidden" inert={!isOpen}>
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
