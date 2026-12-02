import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return (
    <main id="main" lang="es" className="min-h-screen pt-32 pb-24 bg-background relative z-10">
      <div className="container px-4 md:px-6 mx-auto max-w-3xl">
        <div className="mb-12">
          <Link href="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-highlight transition-colors font-bold text-sm">
            <ArrowLeft className="w-4 h-4" /> Volver al inicio
          </Link>
        </div>
        <div className="
          [&>h1]:text-4xl [&>h1]:md:text-5xl [&>h1]:font-serif [&>h1]:font-bold [&>h1]:text-foreground [&>h1]:mb-8
          [&>h2]:text-2xl [&>h2]:font-serif [&>h2]:font-bold [&>h2]:text-foreground [&>h2]:mt-12 [&>h2]:mb-4
          [&>h3]:text-xl [&>h3]:font-serif [&>h3]:font-bold [&>h3]:text-foreground [&>h3]:mt-8 [&>h3]:mb-3
          [&>p]:text-muted-foreground [&>p]:leading-relaxed [&>p]:mb-6
          [&>ul]:text-muted-foreground [&>ul]:list-disc [&>ul]:pl-6 [&>ul]:mb-6 [&>ul>li]:mb-2 [&>ul>li]:leading-relaxed
          [&>a]:text-highlight [&>a]:underline hover:[&>a]:text-highlight/80
          [&>strong]:text-foreground
        ">
          {children}
        </div>
      </div>
    </main>
  );
}
