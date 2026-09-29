import React from "react";

interface SectionHeaderProps {
  eyebrow: string;
  headingPrefix?: string;
  accentText: string;
  headingSuffix?: string;
  subtitle?: string;
  alignment?: "left" | "center";
  animationClass?: string;
}

export function SectionHeader({
  eyebrow,
  headingPrefix,
  accentText,
  headingSuffix,
  subtitle,
  alignment = "center",
  animationClass = "",
}: SectionHeaderProps) {
  return (
    <div className={`space-y-6 ${alignment === "center" ? "text-center mx-auto" : ""} max-w-2xl`}>
      <div
        className={`${animationClass} inline-flex rounded-full px-3 py-1 text-[10px] uppercase tracking-widest font-bold border border-border bg-card text-muted-foreground`}
      >
        {eyebrow}
      </div>
      <h2
        className={`${animationClass} text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight text-foreground leading-[1.1]`}
      >
        {headingPrefix && <span>{headingPrefix} </span>}
        <span className="text-accent italic">{accentText}</span>
        {headingSuffix && <span> {headingSuffix}</span>}
      </h2>
      {subtitle && (
        <p
          className={`${animationClass} text-muted-foreground text-lg leading-relaxed ${
            alignment === "center" ? "mx-auto" : ""
          } max-w-xl`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
