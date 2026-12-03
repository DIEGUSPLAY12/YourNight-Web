"use client";

import { useRef, useState } from "react";
import { reveal, useGSAP, withMotion } from "@/lib/motion";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { CheckCircle2, AlertCircle, Mail, Loader2, ArrowRight, BellRing } from "lucide-react";
import Link from "next/link";
import { SectionHeader } from "@/components/ui/SectionHeader";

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
  const [touched, setTouched] = useState<{ [key: string]: boolean }>({});

  const validateField = (name: string, value: string | boolean) => {
    let error = "";
    if (name === "name" && typeof value === "string" && !value.trim()) error = "Name is required";
    if (name === "email" && typeof value === "string") {
      if (!value.trim()) error = "Email is required";
      else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = "Invalid email format";
    }
    if (name === "privacy" && typeof value === "boolean" && !value) error = "You must accept the privacy policy";
    return error;
  };

  const handleBlur = (field: string) => {
    setTouched(prev => ({ ...prev, [field]: true }));
    const value = field === "privacy" ? acceptedPrivacy : formData[field as keyof typeof formData];
    const error = validateField(field, value);
    setErrors(prev => ({ ...prev, [field]: error }));
  };

  const handleChange = (field: string, value: string | boolean) => {
    if (field === "privacy") setAcceptedPrivacy(value as boolean);
    else setFormData(prev => ({ ...prev, [field]: value }));
    
    if (touched[field]) {
      const error = validateField(field, value);
      setErrors(prev => ({ ...prev, [field]: error }));
    }
  };

  useGSAP(
    () =>
      withMotion(() => {
        reveal(".contact-elem", sectionRef.current, { y: 30, duration: 0.8, stagger: 0.1 });
      }),
    { scope: sectionRef },
  );

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    const newTouched: { [key: string]: boolean } = { name: true, email: true, message: true, privacy: true };
    
    newErrors.name = validateField("name", formData.name);
    newErrors.email = validateField("email", formData.email);
    newErrors.message = validateField("message", formData.message);
    newErrors.privacy = validateField("privacy", acceptedPrivacy);
    
    // Remove empty errors
    Object.keys(newErrors).forEach(k => { if (!newErrors[k]) delete newErrors[k]; });

    setErrors(newErrors);
    setTouched(newTouched);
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
    } catch {
      setStatus("error");
    }
  };

  return (
    <section ref={sectionRef} id="contact" className="py-28 md:py-32 bg-background border-b border-border relative overflow-hidden">
      <div className="container px-4 md:px-6 mx-auto max-w-6xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">
          
          {/* Left Column: Info */}
          <div className="space-y-8 lg:pt-4">
            <SectionHeader
              animationClass="contact-elem"
              alignment="left"
              eyebrow="Coming soon"
              headingPrefix="Be first in when it"
              accentText="launches."
              subtitle="YourNight is still in the making. Leave your email and we'll write when the Android APK is ready. Questions and ideas are welcome too."
            />

            <div className="contact-elem space-y-6 pt-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-accent/15 border border-accent/30 flex items-center justify-center text-highlight">
                  <BellRing className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">One email</p>
                  <p className="text-lg font-serif font-bold">When the APK is out. Nothing else.</p>
                </div>
              </div>
              <div className="flex items-center gap-4 group">
                <div className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center group-hover:border-accent group-hover:text-highlight transition-colors duration-300">
                  <Mail className="w-5 h-5" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-sm font-bold text-muted-foreground uppercase tracking-widest">Email Us</p>
                  <a href="mailto:luismarionag858@gmail.com" className="text-lg font-serif font-bold hover:text-highlight transition-colors break-all">luismarionag858@gmail.com</a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Form */}
          <div className="contact-elem bg-card/40 backdrop-blur-xl border border-border/50 p-6 md:p-10 rounded-2xl shadow-[0_0_80px_rgba(109,40,217,0.07)] relative overflow-hidden">
            <MotionConfig reducedMotion="user" transition={{ duration: 0.3, ease: EASE_OUT_STRONG }}>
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
                      <CheckCircle2 className="w-8 h-8 text-highlight" />
                    </div>
                    <h3 className="text-2xl font-serif font-bold text-foreground">You&apos;re on the list.</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Thanks for writing. We&apos;ll email you when YourNight is ready, and reply if you asked something.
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
                        onBlur={() => handleBlur("name")}
                        onChange={(e) => handleChange("name", e.target.value)}
                        placeholder="Laura Herrera"
                        className={`w-full bg-background border ${errors.name ? 'border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.2)]' : 'border-border focus:border-accent focus:shadow-[0_0_15px_rgba(109,40,217,0.3)]'} rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-accent transition-[border-color,box-shadow] duration-300`}
                      />
                      <FieldError message={errors.name} />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="email" className="text-sm font-bold text-foreground">Email</label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        value={formData.email}
                        onBlur={() => handleBlur("email")}
                        onChange={(e) => handleChange("email", e.target.value)}
                        placeholder="laura@example.com"
                        className={`w-full bg-background border ${errors.email ? 'border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.2)]' : 'border-border focus:border-accent focus:shadow-[0_0_15px_rgba(109,40,217,0.3)]'} rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-accent transition-[border-color,box-shadow] duration-300`}
                      />
                      <FieldError message={errors.email} />
                    </div>

                    <div className="space-y-1.5">
                      <label htmlFor="message" className="text-sm font-bold text-foreground">Message <span className="font-medium text-muted-foreground">(optional)</span></label>
                      <textarea
                        id="message"
                        name="message"
                        value={formData.message}
                        onBlur={() => handleBlur("message")}
                        onChange={(e) => handleChange("message", e.target.value)}
                        placeholder="Tell us about your group, or ask anything."
                        rows={4}
                        className={`w-full bg-background border ${errors.message ? 'border-red-500 shadow-[0_0_15px_rgba(239,68,68,0.2)]' : 'border-border focus:border-accent focus:shadow-[0_0_15px_rgba(109,40,217,0.3)]'} rounded-lg px-4 py-3 text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 focus:ring-accent transition-[border-color,box-shadow] duration-300 resize-none`}
                      />
                      <FieldError message={errors.message} />
                    </div>

                    {/* GDPR Consent */}
                    <div className="space-y-1">
                      <label className="flex items-start gap-3 cursor-pointer group">
                        <div className="relative flex items-center justify-center shrink-0 mt-0.5">
                          <input
                            type="checkbox"
                            checked={acceptedPrivacy}
                            onBlur={() => handleBlur("privacy")}
                            onChange={(e) => handleChange("privacy", e.target.checked)}
                            className="peer sr-only"
                          />
                          <div className={`w-5 h-5 border rounded bg-background transition-colors flex items-center justify-center ${
                            errors.privacy ? 'border-red-500 shadow-[0_0_10px_rgba(239,68,68,0.2)]' : 'border-border peer-checked:bg-accent peer-checked:border-accent group-hover:border-accent/50 peer-focus-visible:ring-2 peer-focus-visible:ring-highlight peer-focus-visible:ring-offset-2 peer-focus-visible:ring-offset-background'
                          }`}>
                            <CheckCircle2 className={`w-3.5 h-3.5 text-accent-foreground opacity-0 scale-50 transition-all ${acceptedPrivacy ? 'opacity-100 scale-100' : ''}`} />
                          </div>
                        </div>
                        <span className="text-sm text-muted-foreground leading-snug">
                          I have read and accept the <Link href="/legal/privacidad" className="text-highlight underline-offset-2 hover:underline">Privacy Policy</Link>.
                        </span>
                      </label>
                      <FieldError message={errors.privacy} className="-mt-1 ml-8" />
                    </div>

                    {/* Web3Forms Data Processing Note */}
                    <p className="text-xs text-muted-foreground/70 leading-relaxed border-t border-border/50 pt-4">
                      This form uses Web3Forms to securely deliver your message. By submitting, you acknowledge that your name, email, and message will be processed by Web3Forms in accordance with our <Link href="/legal/privacidad" className="text-highlight/80 hover:text-highlight underline">Privacy Policy</Link>.
                    </p>

                    <button
                      type="submit"
                      disabled={status === "submitting"}
                      className="w-full py-4 bg-accent text-accent-foreground font-bold rounded-lg flex items-center justify-center gap-2 hover:bg-[#7C3AED] active:scale-[0.99] transition-[background-color,scale] duration-200 disabled:opacity-70 disabled:cursor-not-allowed group"
                    >
                      {status === "submitting" ? (
                        <>
                          <Loader2 className="w-5 h-5 animate-spin" /> Sending...
                        </>
                      ) : (
                        <>
                          Notify me <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                        </>
                      )}
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </MotionConfig>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Cubic-bezier of --ease-out-strong, for Framer Motion. */
const EASE_OUT_STRONG = [0.23, 1, 0.32, 1] as const;

/**
 * Validation message that opens its own space: height, fade and a small drop, then the reverse.
 * The wrapper is always rendered, so the field above never gains or loses its space-y margin at once
 * when an error mounts: its negative margin cancels that gap, and flow-root stops the margin from
 * collapsing through it while it is empty.
 */
function FieldError({ message, className = "-mt-1.5" }: { message?: string; className?: string }) {
  return (
    <div className={`flow-root ${className}`}>
      <AnimatePresence initial={false}>
        {message && (
          <motion.p
            key="error"
            initial={{ opacity: 0, height: 0, y: -5 }}
            animate={{ opacity: 1, height: "auto", y: 0 }}
            exit={{ opacity: 0, height: 0, y: -5 }}
            className="overflow-hidden text-xs text-red-400 font-bold"
          >
            <span className="block pt-1.5">{message}</span>
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}
