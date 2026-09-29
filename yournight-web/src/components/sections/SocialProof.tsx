"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "Finally, we don't have to argue about who drank the most. The monthly ranking is basically our fantasy football now.",
    author: "Marc T.",
    role: "Weekend Crew Admin"
  },
  {
    quote: "I love that it works even when the club is in a basement with zero signal. It just syncs when I get outside.",
    author: "Laura G.",
    role: "Back-to-back MVP"
  },
  {
    quote: "The auto-summaries the next morning are legendary. It's like having a sports recap for our Saturday nights.",
    author: "Sergio P.",
    role: "Occasional MVP"
  }
];

export function SocialProof() {
  return (
    <section className="py-32 bg-background border-b border-border">
      <div className="container px-4 md:px-6 mx-auto max-w-7xl">
        <div className="grid lg:grid-cols-12 gap-16 lg:gap-8 items-start">
          <div className="lg:col-span-5 lg:sticky lg:top-32 space-y-6">
            <motion.h2 
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-foreground"
            >
              Loved by friend groups.
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-muted-foreground text-lg"
            >
              Don't just take our word for it. See what early adopters are saying about their nights out.
            </motion.p>
          </div>

          <div className="lg:col-span-7 flex flex-col gap-6">
            {testimonials.map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="p-8 rounded-2xl bg-card border border-border flex flex-col sm:flex-row gap-6 items-start"
              >
                <div className="text-accent text-6xl font-serif leading-none pt-2">"</div>
                <div>
                  <p className="text-foreground text-xl md:text-2xl font-serif leading-relaxed mb-6">
                    {t.quote}
                  </p>
                  <div>
                    <p className="text-foreground font-bold tracking-tight">{t.author}</p>
                    <p className="text-sm text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
