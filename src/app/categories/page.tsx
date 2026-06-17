import { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

export const metadata: Metadata = {
  title: "Categories"
};

const categories = [
  { name: "Technology", count: 124 },
  { name: "Business", count: 86 },
  { name: "Culture", count: 63 },
  { name: "Travel", count: 28 }
];

export default function CategoriesPage() {
  return (
    <main>
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs uppercase tracking-[0.35em] text-primary">Categories</p>
          <h1 className="mt-3 font-display text-5xl">Editorial taxonomy built to scale</h1>
          <p className="mt-4 text-lg leading-8 text-foreground/68">
            Struktur kategori membantu discovery, moderation, SEO, dan penyusunan issue majalah yang lebih konsisten.
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {categories.map((category) => (
            <div key={category.name} className="glass-panel rounded-[1.75rem] p-6 shadow-soft">
              <h2 className="font-display text-3xl">{category.name}</h2>
              <p className="mt-2 text-sm text-foreground/62">{category.count} published stories</p>
            </div>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}
