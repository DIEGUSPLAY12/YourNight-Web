import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/providers/SmoothScroll";
import { Header } from "@/components/layout/Header";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const description =
  "A private night-out journal for friend groups. Track drinks with one tap, vote for the MVP, and settle the monthly ranking. Coming soon to Android.";

export const metadata: Metadata = {
  title: "YourNight - The ultimate night-out journal",
  description,
  openGraph: {
    title: "YourNight - The night-out journal for friend groups",
    description,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // suppressHydrationWarning: the inline script below adds a class to <html> before React hydrates
    <html lang="en" className={outfit.variable} suppressHydrationWarning>
      <head>
        {/* Pre-hide the intro before the first paint (released by the header/hero tweens; failsafe after 4s) */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "document.documentElement.classList.add('intro-pending');setTimeout(function(){document.documentElement.classList.remove('intro-pending')},4000)",
          }}
        />
        <link rel="icon" href={`${process.env.NEXT_PUBLIC_BASE_PATH}/favicon.ico`} sizes="any" />
      </head>
      <body
        className={`font-sans antialiased bg-background text-foreground min-h-screen selection:bg-accent/30 selection:text-foreground relative`}
      >
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:px-4 focus:py-2 focus:rounded-lg focus:bg-foreground focus:text-background focus:font-bold"
        >
          Skip to content
        </a>

        {/* Grain overlay */}
        <div className="bg-grain fixed inset-0 pointer-events-none z-[100] mix-blend-screen opacity-10"></div>

        {/* Asymmetrical Ambient Lighting (Club Glow) */}
        <div className="fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
          <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] rounded-full bg-[#4C1D95] opacity-25 blur-[140px] mix-blend-screen" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[60%] rounded-full bg-[#9F1239] opacity-[0.18] blur-[140px] mix-blend-screen" />
        </div>

        <SmoothScroll>
          <Header />
          {children}
        </SmoothScroll>
      </body>
    </html>
  );
}
