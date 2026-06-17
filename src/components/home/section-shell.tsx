import { ReactNode } from "react";

export function SectionShell({
  eyebrow,
  title,
  description,
  children
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <section className="mx-auto max-w-7xl px-4 py-12 md:px-6 md:py-16">
      <div className="mb-8 max-w-2xl space-y-3">
        <p className="text-xs uppercase tracking-[0.35em] text-primary">{eyebrow}</p>
        <h2 className="font-display text-3xl md:text-5xl">{title}</h2>
        <p className="text-base leading-7 text-foreground/66">{description}</p>
      </div>
      {children}
    </section>
  );
}
