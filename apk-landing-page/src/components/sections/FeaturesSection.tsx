"use client";

import { motion } from "framer-motion";
import { WifiOff, MessageSquare, Trophy, Clock, Check, Users } from "lucide-react";

export function FeaturesSection() {
  return (
    <section className="py-32 relative bg-background border-b border-border overflow-hidden">
      {/* Subtle Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#E8E3D9_1px,transparent_1px),linear-gradient(to_bottom,#E8E3D9_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20 pointer-events-none" />

      <div className="container px-4 md:px-6 mx-auto max-w-7xl relative z-10">
        <div className="mb-20 max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            className="inline-flex rounded-full px-3 py-1 text-[10px] uppercase tracking-widest font-bold border border-border bg-card text-muted-foreground mb-6"
          >
            Core Experience
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-foreground leading-[1.1]"
          >
            Not just another social app. It's a <span className="text-accent italic">multiplayer</span> journal.
          </motion.h2>
        </div>

        {/* Asymmetrical Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 auto-rows-[24rem] gap-6">
          
          {/* Feature 1: Large Left Card (Gamify) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4 }}
            className="md:col-span-7 bg-card rounded-2xl border border-border p-8 flex flex-col justify-between relative overflow-hidden group"
          >
            <div className="relative z-10 max-w-md">
              <div className="w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center mb-6">
                <Trophy className="w-5 h-5 text-accent" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-foreground mb-3">Gamify Your Night</h3>
              <p className="text-muted-foreground leading-relaxed">
                Every drink counts. Win awards for 'Most Drinks' or 'Most Shots', and vote for the MVP. See your group's monthly ranking in real-time.
              </p>
            </div>

            {/* UI Mockup Snippet */}
            <div className="absolute right-0 bottom-0 translate-x-12 translate-y-12 group-hover:translate-x-8 group-hover:translate-y-8 transition-transform duration-500 w-72 bg-background border border-border rounded-xl p-5 shadow-2xl">
              <div className="flex items-center justify-between mb-4 border-b border-border pb-3">
                <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground">Monthly Leaderboard</span>
                <span className="text-xs font-serif font-bold text-accent">Top 3</span>
              </div>
              <div className="space-y-4">
                {[
                  { name: "Laura H.", pts: "24", pos: "1st", color: "text-accent" },
                  { name: "Marc T.", pts: "18", pos: "2nd", color: "text-foreground" },
                  { name: "Sergio P.", pts: "12", pos: "3rd", color: "text-muted-foreground" },
                ].map((u, i) => (
                  <div key={i} className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className={`font-serif font-bold ${u.color}`}>{u.pos}</span>
                      <span className="font-bold text-foreground text-sm">{u.name}</span>
                    </div>
                    <span className="text-sm font-medium bg-card border border-border px-2 py-0.5 rounded text-muted-foreground">{u.pts} pts</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Feature 2: Top Right (Chat) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="md:col-span-5 bg-card rounded-2xl border border-border p-8 flex flex-col relative overflow-hidden"
          >
            <div className="flex items-center gap-4 mb-6">
              <div className="w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center">
                <MessageSquare className="w-5 h-5 text-foreground" />
              </div>
              <h3 className="text-xl font-serif font-bold text-foreground">Private Group Chat</h3>
            </div>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Share event summaries, banter about the MVP vote, and organize the next meetup in an isolated space.
            </p>

            {/* UI Mockup: Chat Bubbles */}
            <div className="mt-auto space-y-3 relative z-10 w-full max-w-[280px]">
              <div className="bg-background border border-border p-3 rounded-2xl rounded-tl-none text-sm text-foreground shadow-sm">
                Wait, did Laura really do 5 shots?
              </div>
              <div className="bg-foreground text-background p-3 rounded-2xl rounded-tr-none text-sm self-end ml-auto w-fit shadow-sm relative">
                <span className="absolute -top-2 -left-2 bg-accent text-white text-[10px] font-bold px-1.5 rounded-full z-20 shadow-md">MVP</span>
                Yep. 🏆
              </div>
            </div>
          </motion.div>

          {/* Feature 3: Bottom Left (Offline) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.2 }}
            className="md:col-span-4 bg-card rounded-2xl border border-border p-8 flex flex-col relative overflow-hidden"
          >
            <div className="w-10 h-10 rounded-lg bg-background border border-border flex items-center justify-center mb-6">
              <WifiOff className="w-5 h-5 text-foreground" />
            </div>
            <h3 className="text-xl font-serif font-bold text-foreground mb-3">Works Offline</h3>
            <p className="text-muted-foreground leading-relaxed mb-8">
              Club lost signal? Record your drinks offline. Auto-syncs when you return.
            </p>

            {/* Structural UI floating label */}
            <div className="mt-auto self-start flex items-center gap-2 bg-background border border-border border-dashed px-3 py-2 rounded-lg">
              <div className="w-2 h-2 rounded-full bg-orange-400 animate-pulse" />
              <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider">Pending Sync (3)</span>
            </div>
          </motion.div>

          {/* Feature 4: Bottom Right (Journal) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
            className="md:col-span-8 bg-background border border-border rounded-2xl p-8 flex flex-col md:flex-row gap-8 items-center relative overflow-hidden"
          >
            <div className="flex-1 space-y-4 relative z-10">
              <div className="inline-flex items-center gap-2 px-2 py-1 bg-card border border-border rounded text-xs font-bold uppercase tracking-widest text-foreground">
                <Clock className="w-3 h-3 text-accent" /> History
              </div>
              <h3 className="text-2xl font-serif font-bold text-foreground">The Next Morning</h3>
              <p className="text-muted-foreground leading-relaxed">
                Wake up to an automatic summary of who went, what everyone had, and the final voting results. No more piecing together the night from memory.
              </p>
            </div>
            
            {/* UI Mockup: Summary Ticket */}
            <div className="w-64 bg-card border border-border rounded-lg shadow-lg rotate-3 p-4 shrink-0">
              <div className="border-b border-border border-dashed pb-3 mb-3 text-center">
                <h4 className="font-serif font-bold text-foreground">Event Summary</h4>
                <p className="text-xs text-muted-foreground mt-1">Oct 24 • 11:30 PM</p>
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total Attendees</span>
                  <span className="font-bold">8</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Total Drinks</span>
                  <span className="font-bold">32</span>
                </div>
              </div>
              <div className="bg-background border border-border rounded p-2 flex items-center gap-3">
                <Users className="w-4 h-4 text-accent" />
                <span className="text-xs font-bold">100% Attendance</span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
