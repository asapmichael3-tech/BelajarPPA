import { Metadata } from "next";
import Link from "next/link";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { Button } from "@/components/ui/button";

export const metadata: Metadata = {
  title: "Magazine Editions"
};

const editions = [
  {
    title: "Edisi Januari 2026",
    slug: "edisi-januari-2026",
    description: "AI, design systems, and creative economy."
  },
  {
    title: "Edisi Desember 2025",
    slug: "edisi-desember-2025",
    description: "Year-end curation for ambitious readers."
  }
];

export default function MagazinePage() {
  return (
    <main>
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.35em] text-primary">Editions</p>
          <h1 className="mt-3 font-display text-5xl">Digital magazine archive</h1>
          <p className="mt-4 text-lg leading-8 text-foreground/68">
            Kumpulan edisi majalah digital dengan metadata editorial, PDF reader, dan jalur distribusi yang SEO-friendly.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {editions.map((edition) => (
            <div key={edition.slug} className="rounded-[2rem] border border-border/70 bg-card p-6 shadow-soft">
              <h2 className="font-display text-3xl">{edition.title}</h2>
              <p className="mt-3 text-sm leading-7 text-foreground/65">{edition.description}</p>
              <Button asChild className="mt-6">
                <Link href={`/magazine/${edition.slug}`}>Open edition</Link>
              </Button>
            </div>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
