import { cn } from "@/lib/utils";

/** YN monogram + wordmark. `filled` is the header treatment, outline is the footer one. */
export function Logo({ filled = true, className }: { filled?: boolean; className?: string }) {
  return (
    <span className={cn("flex items-center gap-3", className)}>
      <span
        className={cn(
          "w-8 h-8 rounded-md flex items-center justify-center border-foreground",
          filled ? "border-2 bg-foreground" : "border bg-card",
        )}
        aria-hidden="true"
      >
        <span
          className={cn(
            "font-serif font-bold text-sm tracking-tight leading-none",
            filled ? "text-background" : "text-foreground",
          )}
        >
          YN
        </span>
      </span>
      <span className="text-foreground font-serif font-bold tracking-tight text-xl">YourNight</span>
    </span>
  );
}
