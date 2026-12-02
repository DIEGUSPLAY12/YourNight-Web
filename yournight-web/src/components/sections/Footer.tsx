import Link from "next/link";
import { Logo } from "@/components/ui/Logo";

const legal = [
  { href: "/legal/aviso-legal", label: "Aviso Legal" },
  { href: "/legal/privacidad", label: "Privacidad" },
  { href: "/legal/cookies", label: "Cookies" },
  { href: "/legal/terminos", label: "Términos de Uso" },
];

export function Footer() {
  return (
    <footer className="py-12 bg-background">
      <div className="container px-4 md:px-6 mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
        <Logo filled={false} />

        <p className="text-muted-foreground text-sm text-center md:text-left font-medium">
          &copy; {new Date().getFullYear()} YourNight. All rights reserved. Must be 18+ to use.
        </p>

        <nav aria-label="Legal" className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium">
          {legal.map((l) => (
            <Link key={l.href} href={l.href} className="text-muted-foreground hover:text-highlight transition-colors">
              {l.label}
            </Link>
          ))}
        </nav>

        <p className="text-muted-foreground text-sm font-medium">Built with Supabase &amp; React Native</p>
      </div>
    </footer>
  );
}
