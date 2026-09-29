import { ShieldCheck } from "lucide-react";
import Link from "next/link";

export function Footer() {
  return (
    <footer className="py-12 bg-background">
      <div className="container px-4 md:px-6 mx-auto max-w-7xl flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 border border-foreground bg-card rounded-md flex items-center justify-center">
            <span className="text-foreground font-serif font-bold text-sm tracking-tight leading-none">YN</span>
          </div>
          <span className="text-foreground font-serif font-bold tracking-tight text-lg">YourNight</span>
        </div>
        
        <p className="text-muted-foreground text-sm text-center md:text-left font-medium">
          &copy; {new Date().getFullYear()} YourNight. All rights reserved. Must be 18+ to use.
        </p>

        <div className="flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-medium">
          <Link href="/legal/aviso-legal" className="text-muted-foreground hover:text-accent transition-colors">Aviso Legal</Link>
          <Link href="/legal/privacidad" className="text-muted-foreground hover:text-accent transition-colors">Privacidad</Link>
          <Link href="/legal/cookies" className="text-muted-foreground hover:text-accent transition-colors">Cookies</Link>
          <Link href="/legal/terminos" className="text-muted-foreground hover:text-accent transition-colors">Términos de Uso</Link>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 text-muted-foreground text-sm font-medium">
            <ShieldCheck className="w-4 h-4 text-accent" />
            <span>Built with Supabase & React Native</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
