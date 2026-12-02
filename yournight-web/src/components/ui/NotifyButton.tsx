import Link from "next/link";
import { BellRing } from "lucide-react";
import { cn } from "@/lib/utils";

type Size = "sm" | "lg" | "xl";

const sizes: Record<Size, { root: string; icon: string; glyph: string }> = {
  sm: { root: "pl-4 pr-1 py-1 text-sm gap-3", icon: "w-7 h-7", glyph: "w-3.5 h-3.5" },
  lg: { root: "pl-8 pr-2 py-2 text-lg gap-6", icon: "w-12 h-12", glyph: "w-5 h-5" },
  xl: { root: "pl-8 pr-2 py-2 text-xl gap-6", icon: "w-14 h-14", glyph: "w-6 h-6" },
};

/**
 * The page's single primary call to action. The Android APK is not out yet,
 * so every CTA leads to the contact form, where people leave their email.
 */
export function NotifyButton({
  size = "lg",
  className,
  href = "#contact",
}: {
  size?: Size;
  className?: string;
  /** "#contact" on the home page; "/#contact" from other routes (rendered with next/link). */
  href?: string;
}) {
  const s = sizes[size];
  const Anchor = href.startsWith("/") ? Link : "a";
  return (
    <Anchor
      href={href}
      className={cn(
        "group relative inline-flex items-center justify-center bg-accent text-accent-foreground rounded-full font-bold whitespace-nowrap",
        "transition-[transform,background-color] duration-200 ease-out-strong hover:bg-[#7C3AED] active:scale-[0.97]",
        s.root,
        className,
      )}
    >
      <span className="relative z-10">Get notified</span>
      <span
        className={cn(
          "rounded-full bg-accent-foreground/10 flex items-center justify-center transition-[transform,background-color] duration-300 ease-out-strong group-hover:bg-accent-foreground/20 group-hover:-rotate-12",
          s.icon,
        )}
        aria-hidden="true"
      >
        <BellRing className={s.glyph} />
      </span>
    </Anchor>
  );
}
