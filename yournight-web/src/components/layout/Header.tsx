"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { gsap, useGSAP, withMotion } from "@/lib/motion";
import { Logo } from "@/components/ui/Logo";
import { NotifyButton } from "@/components/ui/NotifyButton";

const links = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#scoring", label: "Scoring" },
  { href: "#faq", label: "FAQ" },
];

export function Header() {
  const headerRef = useRef<HTMLElement>(null);
  // On the landing page anchors scroll in place; from other routes (legal pages) they go back home first.
  const isHome = usePathname() === "/";
  const NavLink = isHome ? "a" : Link;
  const prefix = isHome ? "" : "/";

  useGSAP(() =>
    withMotion(() => {
      gsap.from(headerRef.current, { y: -24, opacity: 0, duration: 0.6, ease: "power3.out" });
    }),
  );

  return (
    <header
      ref={headerRef}
      className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border"
    >
      <div className="container mx-auto max-w-7xl px-4 md:px-6 py-3 flex items-center justify-between gap-6">
        <Link href="/" aria-label="YourNight home">
          <Logo />
        </Link>

        <nav aria-label="Main" className="hidden md:flex items-center gap-8 text-sm font-semibold text-muted-foreground">
          {links.map((l) => (
            <NavLink key={l.href} href={prefix + l.href} className="hover:text-foreground transition-colors duration-200">
              {l.label}
            </NavLink>
          ))}
        </nav>

        <NotifyButton size="sm" href={prefix + "#contact"} />
      </div>
    </header>
  );
}
