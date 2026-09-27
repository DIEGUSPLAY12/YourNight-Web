"use client";

import { motion } from "framer-motion";
import { Download, Plus, Check } from "lucide-react";

export function BottomCTA() {
  return (
    <section className="py-32 lg:py-48 bg-card relative overflow-hidden border-b border-border">
      {/* Decorative large monogram */}
      <div className="absolute -right-32 -bottom-32 text-[400px] font-serif font-bold text-foreground/5 leading-none select-none pointer-events-none">
        YN
      </div>

      <div className="container px-4 md:px-6 mx-auto max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-8 items-center">
          
          <div className="space-y-10">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6 }}
              className="inline-flex rounded-full px-4 py-1.5 text-xs uppercase tracking-widest font-bold border border-border bg-background text-muted-foreground"
            >
              Get Started
            </motion.div>

            <motion.h2 
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-5xl md:text-7xl font-serif font-bold tracking-tight text-foreground leading-[1.05]"
            >
              Make your next night out <span className="text-accent italic pr-2">legendary.</span>
            </motion.h2>
            
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.5 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <button className="group relative pl-8 pr-2 py-2 bg-foreground text-background rounded-full font-bold text-xl overflow-hidden transition-transform duration-300 active:scale-[0.98] flex items-center gap-6">
                <span className="relative z-10">Download APK</span>
                <div className="w-14 h-14 rounded-full bg-background/10 flex items-center justify-center transition-transform duration-300 group-hover:bg-background/20">
                  <Download className="w-6 h-6 transition-transform duration-300 group-hover:translate-y-[2px]" />
                </div>
              </button>
            </motion.div>
          </div>

          <div className="relative h-full min-h-[300px] hidden lg:block">
            {/* Floating Composition */}
            <motion.div 
              initial={{ opacity: 0, y: 40, rotate: -5 }}
              whileInView={{ opacity: 1, y: 0, rotate: -12 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, type: "spring" }}
              className="absolute top-10 left-10 bg-background border border-border p-4 rounded-xl shadow-2xl w-64 z-20"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent text-white flex items-center justify-center text-xl">👑</div>
                <div>
                  <p className="font-bold text-sm">Laura won MVP</p>
                  <p className="text-xs text-muted-foreground">Saturday Night</p>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 40, rotate: 5 }}
              whileInView={{ opacity: 1, y: 0, rotate: 8 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.1, type: "spring" }}
              className="absolute bottom-10 right-10 bg-background border border-border p-4 rounded-xl shadow-2xl w-64 z-10"
            >
              <div className="flex items-center justify-between mb-2">
                <span className="font-bold text-sm">Drinks Tracked</span>
                <span className="text-accent font-serif font-bold">12</span>
              </div>
              <div className="w-full bg-card h-2 rounded-full overflow-hidden">
                <div className="bg-accent w-3/4 h-full" />
              </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}
