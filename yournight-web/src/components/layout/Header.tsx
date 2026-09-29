"use client";

import { motion } from "framer-motion";
import { Download } from "lucide-react";

export function Header() {
  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border"
    >
      <div className="container mx-auto max-w-7xl px-4 md:px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 border-2 border-foreground bg-foreground rounded-md flex items-center justify-center">
            <span className="text-background font-serif font-bold text-sm tracking-tight leading-none">YN</span>
          </div>
          <span className="text-foreground font-serif font-bold tracking-tight text-xl">YourNight</span>
        </div>

        <button className="hidden sm:flex items-center gap-2 px-5 py-2 bg-foreground hover:bg-foreground/90 text-background text-sm font-bold rounded-full transition-colors">
          <Download className="w-4 h-4" />
          Download APK
        </button>
      </div>
    </motion.header>
  );
}
