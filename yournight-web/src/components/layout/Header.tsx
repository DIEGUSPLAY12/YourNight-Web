"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { EASE, gsap, releaseIntro, useGSAP, withMotion } from "@/lib/motion";
import { Logo } from "@/components/ui/Logo";
import { NotifyButton } from "@/components/ui/NotifyButton";

const links = [
  { href: "#how-it-works", label: "How it works" },
  { href: "#scoring", label: "Scoring" },
  { href: "#faq", label: "FAQ" },
];

/**
 * Scroll positions (px) where the header becomes / stops being a floating island.
 * Two thresholds (hysteresis) so it never flickers while the user hovers around one value.
 */
const FLOAT_AT = 80;
const DOCK_AT = 32;

export function Header({ floatAt = FLOAT_AT, dockAt = DOCK_AT }: { floatAt?: number; dockAt?: number }) {
  const headerRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const navRef = useRef<HTMLElement>(null);
  // On the landing page anchors scroll in place; from other routes (legal pages) they go back home first.
  const isHome = usePathname() === "/";
  const NavLink = isHome ? "a" : Link;
  const prefix = isHome ? "" : "/";

  useGSAP(() => {
    releaseIntro();
    return withMotion(() => {
      gsap.from(headerRef.current, { y: -24, opacity: 0, duration: 0.6, ease: EASE.out });
    });
  });

  // Floating island: the state lives in a data attribute (no React re-renders while scrolling);
  // every visual change is a CSS transition in globals.css (.site-header).
  useEffect(() => {
    const header = headerRef.current;
    const bar = barRef.current;
    const nav = navRef.current;
    if (!header || !bar || !nav) return;

    // Island width = the content's own width in its compact layout, so the pill hugs it.
    const measure = () => {
      const css = getComputedStyle(header);
      const token = (name: string) => parseFloat(css.getPropertyValue(name)) || 0;
      const items = Array.from(bar.children).filter((el): el is HTMLElement => (el as HTMLElement).offsetWidth > 0);
      let width = 0;
      for (const el of items) {
        if (el === nav) {
          // The nav tightens its own gap when compact: count links, not the nav's current width.
          const navLinks = Array.from(nav.children) as HTMLElement[];
          width += navLinks.reduce((w, a) => w + a.getBoundingClientRect().width, 0);
          width += token("--island-nav-gap") * (navLinks.length - 1);
        } else {
          width += el.getBoundingClientRect().width;
        }
      }
      width += token("--island-gap") * (items.length - 1) + token("--island-pl") + token("--island-pr") + 2; // + 1px borders
      const max = document.documentElement.clientWidth - 2 * token("--island-margin");
      header.style.setProperty("--island-w", `${Math.ceil(Math.min(width, max))}px`);
    };

    let floating = false;
    const apply = () => {
      const y = window.scrollY;
      const next = floating ? y > dockAt : y > floatAt;
      if (next !== floating) {
        floating = next;
        header.dataset.floating = String(next);
      }
    };

    let frame = 0;
    const onScroll = () => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        apply();
      });
    };

    // Content sizes only change with fonts loading or the viewport: re-measure then.
    const observer = new ResizeObserver(measure);
    for (const el of [bar.firstElementChild, ...Array.from(nav.children), bar.lastElementChild]) {
      if (el) observer.observe(el);
    }
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", onScroll, { passive: true });

    // First paint: land directly in the right state (e.g. reload mid-page), then enable transitions.
    measure();
    apply();
    const ready = requestAnimationFrame(() => {
      header.dataset.ready = "true";
    });

    return () => {
      cancelAnimationFrame(frame);
      cancelAnimationFrame(ready);
      observer.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", onScroll);
    };
  }, [floatAt, dockAt]);

  return (
    <header ref={headerRef} data-floating="false" className="site-header fixed top-0 left-0 right-0 z-50 pointer-events-none">
      <div className="site-header__shell pointer-events-auto">
        <div ref={barRef} className="site-header__bar container mx-auto max-w-7xl flex items-center justify-between">
          <Link href="/" aria-label="YourNight home" className="shrink-0">
            <Logo />
          </Link>

          <nav
            ref={navRef}
            aria-label="Main"
            className="site-header__nav hidden md:flex items-center text-sm font-semibold text-muted-foreground"
          >
            {links.map((l) => (
              <NavLink
                key={l.href}
                href={prefix + l.href}
                className="whitespace-nowrap hover:text-foreground transition-colors duration-200"
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          <NotifyButton size="sm" href={prefix + "#contact"} className="shrink-0" />
        </div>
      </div>
    </header>
  );
}
