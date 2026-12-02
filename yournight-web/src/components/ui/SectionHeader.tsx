import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  /** Optional: used sparingly so not every section opens with the same label. */
  eyebrow?: string;
  headingPrefix?: string;
  accentText: string;
  headingSuffix?: string;
  subtitle?: string;
  alignment?: "left" | "center";
  animationClass?: string;
  id?: string;
}

export function SectionHeader({
  eyebrow,
  headingPrefix,
  accentText,
  headingSuffix,
  subtitle,
  alignment = "center",
  animationClass = "",
  id,
}: SectionHeaderProps) {
  const centered = alignment === "center";
  return (
    <div className={cn("space-y-6 max-w-2xl", centered && "text-center mx-auto")}>
      {eyebrow && (
        <div
          className={cn(
            animationClass,
            "inline-flex rounded-full px-3 py-1 text-[10px] uppercase tracking-widest font-bold border border-border bg-card text-muted-foreground",
          )}
        >
          {eyebrow}
        </div>
      )}
      <h2
        id={id}
        className={cn(
          animationClass,
          "text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-foreground leading-[1.1] pb-1",
        )}
      >
        {headingPrefix && <span>{headingPrefix} </span>}
        <span className="text-highlight italic">{accentText}</span>
        {headingSuffix && <span> {headingSuffix}</span>}
      </h2>
      {subtitle && (
        <p
          className={cn(
            animationClass,
            "text-muted-foreground text-lg leading-relaxed max-w-xl",
            centered && "mx-auto",
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
