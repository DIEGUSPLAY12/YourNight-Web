"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle, Mail, MapPin, Loader2, ArrowRight } from "lucide-react";
import Link from "next/link";
import Script from "next/script";

gsap.registerPlugin(ScrollTrigger);

export function ContactSection() {
  const sectionRef = useRef<HTMLElement>(null);
  
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [acceptedPrivacy, setAcceptedPrivacy] = useState(false);
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useGSAP(() => {
    gsap.from(".contact-elem", {
      scrollTrigger: {
        trigger: sectionRef.current,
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

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email format";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";
    if (!acceptedPrivacy) newErrors.privacy = "You must accept the privacy policy";
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!validate()) return;

    setStatus("submitting");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: data,
      });
      const result = await response.json();

      if (result.success) {
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch (error) {
      setStatus("error");
    }
  };

  return (
    <section ref={sectionRef} className="py-32 bg-background border-b border-border relative overflow-hidden">
      {/* Cloudflare Turnstile Script */}
      <Script src="https://challenges.cloudflare.com/turnstile/v0/api.js" async defer />

      <div className="container px-4 md:px-6 mx-auto max-w-6xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Left Column: Info */}
          <div className="space-y-8">
            <div className="space-y-6">
              <div className="contact-elem inline-flex rounded-full px-3 py-1 text-[10px] uppercase tracking-widest font-bold border border-border bg-card text-muted-foreground">
                Get in touch
              </div>
              <h2 className="contact-elem text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-foreground leading-[1.1]">
                Let's make <br /> nights <span className="text-accent italic">legendary.</span>
              </h2>
              <p className="contact-elem text-muted-foreground text-lg leading-relaxed max-w-md">
                Have questions about the app, want to report a bug, or just want to say hi? We'd love to hear from you.
              </p>
            </div>

            <div className="contact-elem space-y-6 pt-4">
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center group-hover:border-accent group-hover:text-accent transition-colors duration-300">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Email Us</p>
                  <a href="mailto:luismarionag858@gmail.com" className="text-lg font-serif font-bold hover:text-accent transition-colors">luismarionag858@gmail.com</a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="contact-elem bg-card border border-border p-6 md:p-10 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.2)] relative overflow-hidden">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  className="flex flex-col items-center justify-center text-center py-12 space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8 text-accent" />
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-foreground">Message Sent!</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    Thanks for reaching out. We've received your message and will get back to you shortly.
                  </p>
                  <button 
                    onClick={() => {
                      setStatus("idle");
                      setFormData({ name: "", email: "", message: "" });
                      setAcceptedPrivacy(false);
                    }}
                    className="mt-6 px-6 py-2 bg-background border border-border rounded-lg text-sm font-bold hover:border-accent transition-colors"
                  >
                    Send another message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-6"
                >
                  {/* Web3Forms required inputs */}
                  <input type="hidden" name="access_key" value="9f4ca6ef-4284-4981-b7f3-b251bd9d0ea9" />
                  <input type="hidden" name="subject" value="New Contact Form Submission - YourNight" />
                  <input type="checkbox" name="botcheck" className="hidden" style={{ display: 'none' }} />

                  {status === "error" && (
                    <div className="p-4 bg-red-950/30 border border-red-900 rounded-lg flex items-start gap-3">
                      <AlertCircle className="w-5 h-5 text-red-500 shrink-0 mt-0.5" />
                      <p className="text-sm text-red-200">
                        There was a problem sending your message. Please try again later or contact us directly via email.
                      </p>
                    </div>
                  )}

                  <div className="space-y-1.5">
                    <label htmlFor="name" className="text-sm font-bold text-foreground">Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                      placeholder="Jane Doe"
                      className={`w-full bg-background border ${errors.name ? 'border-red-500' : 'border-border focus:border-accent'} rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-accent transition-all`}
                    />
                    {errors.name && <p className="text-xs text-red-400 font-bold mt-1">{errors.name}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="email" className="text-sm font-bold text-foreground">Email</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                      placeholder="jane@example.com"
                      className={`w-full bg-background border ${errors.email ? 'border-red-500' : 'border-border focus:border-accent'} rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-accent transition-all`}
                    />
                    {errors.email && <p className="text-xs text-red-400 font-bold mt-1">{errors.email}</p>}
                  </div>

                  <div className="space-y-1.5">
                    <label htmlFor="message" className="text-sm font-bold text-foreground">Message</label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={(e) => setFormData(prev => ({ ...prev, message: e.target.value }))}
                      placeholder="How can we help you?"
                      rows={4}
                      className={`w-full bg-background border ${errors.message ? 'border-red-500' : 'border-border focus:border-accent'} rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-accent transition-all resize-none`}
                    />
                    {errors.message && <p className="text-xs text-red-400 font-bold mt-1">{errors.message}</p>}
                  </div>

                  {/* Turnstile Widget (Privacy-friendly spam protection) */}
                  <div className="cf-turnstile" data-sitekey="YOUR_TURNSTILE_SITE_KEY_HERE" data-theme="dark"></div>

                  {/* GDPR Consent */}
                  <div className="space-y-1">
                    <label className="flex items-start gap-3 cursor-pointer group">
                      <div className="relative flex items-center justify-center shrink-0 mt-0.5">
                        <input
                          type="checkbox"
                          checked={acceptedPrivacy}
                          onChange={(e) => setAcceptedPrivacy(e.target.checked)}
                          className="peer sr-only"
                        />
                        <div className={`w-5 h-5 border rounded bg-background transition-colors flex items-center justify-center ${
                          errors.privacy ? 'border-red-500' : 'border-border peer-checked:bg-accent peer-checked:border-accent group-hover:border-accent/50'
                        }`}>
                          <CheckCircle2 className={`w-3.5 h-3.5 text-accent-foreground opacity-0 scale-50 transition-all ${acceptedPrivacy ? 'opacity-100 scale-100' : ''}`} />
                        </div>
                      </div>
                      <span className="text-sm text-muted-foreground leading-snug">
                        I have read and accept the <Link href="/legal/privacidad" className="text-accent hover:underline">Privacy Policy</Link>.
                      </span>
                    </label>
                    {errors.privacy && <p className="text-xs text-red-400 font-bold ml-8">{errors.privacy}</p>}
                  </div>

                  {/* Web3Forms Data Processing Note */}
                  <p className="text-xs text-muted-foreground/70 leading-relaxed border-t border-border/50 pt-4">
                    This form uses Web3Forms to securely deliver your message. By submitting, you acknowledge that your name, email, and message will be processed by Web3Forms in accordance with our <Link href="/legal/privacidad" className="text-accent/70 hover:text-accent underline">Privacy Policy</Link>.
                  </p>

                  <button
                    type="submit"
                    disabled={status === "submitting"}
                    className="w-full py-4 bg-accent text-accent-foreground font-bold rounded-lg flex items-center justify-center gap-2 hover:bg-accent/90 transition-colors disabled:opacity-70 disabled:cursor-not-allowed group"
                  >
                    {status === "submitting" ? (
                      <>
                        <Loader2 className="w-5 h-5 animate-spin" /> Sending...
                      </>
                    ) : (
                      <>
                        Send Message <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </>
                    )}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
