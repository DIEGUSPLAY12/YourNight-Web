import Image from "next/image";
import { cn } from "@/lib/utils";
import mark from "@/assets/brand/yournight-mark.png";

/** Official YourNight symbol + wordmark. Used in the header and the footer. */
export function Logo({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <Image src={mark} alt="" aria-hidden="true" width={36} height={36} className="w-9 h-9 shrink-0 object-contain" />
      <span className="text-foreground font-serif font-bold tracking-tight text-xl">YourNight</span>
    </span>
  );
}
