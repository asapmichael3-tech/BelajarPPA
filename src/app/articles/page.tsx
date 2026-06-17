import { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ArticleListing } from "@/components/articles/article-listing";

export const metadata: Metadata = {
  title: "Articles"
};

export default function ArticlesPage() {
  return (
    <main>
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.35em] text-primary">Discover</p>
          <h1 className="mt-3 font-display text-5xl">Search and filter stories</h1>
          <p className="mt-4 text-lg leading-8 text-foreground/68">
            Realtime search, filter kategori, tahun, popularitas, dan sort order untuk pengalaman discovery yang cepat.
          </p>
        </div>
        <ArticleListing />
      </section>
      <SiteFooter />
    </main>
  );
}
