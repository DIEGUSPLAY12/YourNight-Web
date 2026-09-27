import { ShieldCheck } from "lucide-react";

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
