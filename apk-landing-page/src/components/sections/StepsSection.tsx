"use client";

import { motion } from "framer-motion";
import { CalendarClock, Wine, BarChart3, Plus, ArrowRight, Check } from "lucide-react";

export function StepsSection() {
  return (
    <section className="py-32 bg-background border-b border-border overflow-hidden">
      <div className="container px-4 md:px-6 mx-auto max-w-7xl">
        <div className="mb-24 space-y-6 max-w-2xl">
          <motion.h2 
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-foreground mb-4"
          >
            A night on YourNight
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-muted-foreground text-lg md:text-xl"
          >
            Three steps to make your nights legendary, without spending the whole night glued to your phone.
          </motion.p>
        </div>

        <div className="space-y-32 relative">
          {/* Vertical Connecting Line */}
          <div className="hidden lg:block absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-border border-dashed border-l border-border bg-transparent z-0" />

          {/* Step 1 */}
          <div className="grid lg:grid-cols-12 gap-12 items-center relative z-10">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              className="lg:col-span-5 lg:text-right flex flex-col lg:items-end"
            >
              <div className="w-12 h-12 bg-card border border-border flex items-center justify-center rounded-xl mb-6 shadow-sm">
                <CalendarClock className="w-5 h-5 text-foreground" />
              </div>
              <div className="flex items-center gap-3 mb-3 lg:flex-row-reverse">
                <span className="text-sm font-bold text-accent uppercase tracking-widest">Step 01</span>
                <span className="w-8 h-px bg-border hidden lg:block" />
              </div>
              <h3 className="text-3xl font-serif font-bold text-foreground mb-4">Schedule the Event</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                Create an event with a start and end time. Everyone in your group decides whether they're going in a simple RSVP card.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              className="lg:col-span-6 lg:col-start-7 relative"
            >
              {/* Mockup Card */}
              <div className="bg-card border border-border p-6 rounded-2xl shadow-xl w-full max-w-sm">
                <div className="flex justify-between items-start mb-6">
                  <div>
                    <h4 className="font-bold text-lg">Saturday Night</h4>
                    <p className="text-sm text-muted-foreground">Today • 10:00 PM</p>
                  </div>
                  <div className="bg-background border border-border px-2 py-1 rounded text-xs font-bold">In 4 hours</div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between p-3 border border-border rounded-lg bg-background">
                    <span className="font-bold text-sm">Going</span>
                    <span className="font-serif font-bold text-accent">5 / 8</span>
                  </div>
                  <button className="w-full py-3 bg-foreground text-background font-bold text-sm rounded-lg flex items-center justify-center gap-2">
                    RSVP <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Step 2 */}
          <div className="grid lg:grid-cols-12 gap-12 items-center relative z-10">
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              className="lg:col-span-5 lg:col-start-8 flex flex-col lg:order-2"
            >
              <div className="w-12 h-12 bg-card border border-border flex items-center justify-center rounded-xl mb-6 shadow-sm">
                <Wine className="w-5 h-5 text-foreground" />
              </div>
              <div className="flex items-center gap-3 mb-3">
                <span className="text-sm font-bold text-accent uppercase tracking-widest">Step 02</span>
                <span className="w-8 h-px bg-border hidden lg:block" />
              </div>
              <h3 className="text-3xl font-serif font-bold text-foreground mb-4">Track Your Drinks</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                When the event starts, track what you drink with a single tap. Upload photos directly to the event timeline so nothing gets lost.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              className="lg:col-span-6 lg:col-start-2 lg:order-1 relative flex justify-end"
            >
              {/* Mockup Card */}
              <div className="bg-card border border-border p-6 rounded-2xl shadow-xl w-full max-w-sm relative">
                <h4 className="font-bold text-sm uppercase tracking-widest text-muted-foreground mb-4 border-b border-border pb-2">Your Consumption</h4>
                <div className="space-y-3">
                  {['Beer', 'Cocktail', 'Shot'].map((drink, i) => (
                    <div key={drink} className="flex items-center justify-between p-3 border border-border rounded-lg bg-background">
                      <span className="font-bold text-sm">{drink}</span>
                      <div className="flex items-center gap-4">
                        <span className="font-serif font-bold text-lg">{i === 0 ? 3 : i === 1 ? 1 : 2}</span>
                        <button className="w-8 h-8 rounded border border-border bg-card flex items-center justify-center hover:bg-black/5 transition-colors">
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                {/* Floating Badge */}
                <div className="absolute -left-6 top-1/2 bg-foreground text-background font-bold px-4 py-2 rounded-lg shadow-lg rotate-[-5deg]">
                  +1 Cocktail
                </div>
              </div>
            </motion.div>
          </div>

          {/* Step 3 */}
          <div className="grid lg:grid-cols-12 gap-12 items-center relative z-10">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              className="lg:col-span-5 lg:text-right flex flex-col lg:items-end"
            >
              <div className="w-12 h-12 bg-card border border-border flex items-center justify-center rounded-xl mb-6 shadow-sm">
                <BarChart3 className="w-5 h-5 text-foreground" />
              </div>
              <div className="flex items-center gap-3 mb-3 lg:flex-row-reverse">
                <span className="text-sm font-bold text-accent uppercase tracking-widest">Step 03</span>
                <span className="w-8 h-px bg-border hidden lg:block" />
              </div>
              <h3 className="text-3xl font-serif font-bold text-foreground mb-4">Vote & Summarize</h3>
              <p className="text-muted-foreground text-lg leading-relaxed">
                When the event ends, everyone votes for the MVP. An automatic summary is published to the chat, updating the global leaderboard.
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              className="lg:col-span-6 lg:col-start-7 relative"
            >
              {/* Mockup Card */}
              <div className="bg-background border border-border p-6 rounded-2xl shadow-xl w-full max-w-sm">
                <div className="text-center mb-6">
                  <div className="inline-block w-16 h-16 rounded-full bg-accent/10 border border-border flex items-center justify-center mb-3">
                    <span className="text-3xl">👑</span>
                  </div>
                  <h4 className="font-serif font-bold text-xl">Cast your MVP Vote</h4>
                  <p className="text-xs text-muted-foreground mt-1">Voting closes in 12h</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button className="p-3 border border-border bg-card rounded-lg font-bold text-sm hover:border-accent transition-colors">Laura</button>
                  <button className="p-3 border border-border bg-card rounded-lg font-bold text-sm hover:border-accent transition-colors">Marc</button>
                  <button className="p-3 border border-accent bg-accent/5 rounded-lg font-bold text-sm flex items-center justify-center gap-2">
                    Sergio <Check className="w-3 h-3 text-accent" />
                  </button>
                  <button className="p-3 border border-border bg-card rounded-lg font-bold text-sm hover:border-accent transition-colors">David</button>
                </div>
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
