"use client";

import { useDeferredValue } from "react";
import Link from "next/link";
import { Search } from "lucide-react";
import { useArticleFilters } from "@/hooks/use-article-filters";
import { Button } from "@/components/ui/button";

const mockArticles = [
  {
    title: "Masa Depan AI dalam Editorial Modern",
    slug: "masa-depan-ai-dalam-editorial-modern",
    category: "technology",
    year: "2026",
    popularity: 94
  },
  {
    title: "Luxury Minimalism untuk Produk Konten 2026",
    slug: "luxury-minimalism-untuk-produk-konten-2026",
    category: "culture",
    year: "2026",
    popularity: 76
  },
  {
    title: "Blueprint Media Startup yang Sustainable",
    slug: "blueprint-media-startup-yang-sustainable",
    category: "business",
    year: "2025",
    popularity: 88
  }
];

export function ArticleListing() {
  const { query, setQuery, category, setCategory, sort, setSort } = useArticleFilters();
  const deferredQuery = useDeferredValue(query);

  const filtered = mockArticles
    .filter((article) => article.title.toLowerCase().includes(deferredQuery.toLowerCase()))
    .filter((article) => category === "all" || article.category === category)
    .sort((a, b) => {
      if (sort === "popular") return b.popularity - a.popularity;
      if (sort === "oldest") return a.year.localeCompare(b.year);
      return b.year.localeCompare(a.year);
    });

  return (
    <div className="space-y-6">
      <div className="grid gap-4 rounded-[2rem] border border-border/70 bg-card p-5 shadow-soft md:grid-cols-4">
        <label className="col-span-2 flex items-center gap-3 rounded-2xl bg-muted/60 px-4">
          <Search className="h-4 w-4 text-foreground/50" />
          <input
            className="h-12 w-full bg-transparent outline-none"
            placeholder="Search article, topic, tag..."
            value={query}
            onChange={(event) => setQuery(event.target.value)}
          />
        </label>
        <select className="h-12 rounded-2xl bg-muted/60 px-4 outline-none" value={category} onChange={(e) => setCategory(e.target.value)}>
          <option value="all">All categories</option>
          <option value="technology">Technology</option>
          <option value="business">Business</option>
          <option value="culture">Culture</option>
        </select>
        <select className="h-12 rounded-2xl bg-muted/60 px-4 outline-none" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="newest">Newest</option>
          <option value="oldest">Oldest</option>
          <option value="popular">Popularity</option>
        </select>
      </div>

      <div className="grid gap-4">
        {filtered.map((article) => (
          <div key={article.slug} className="flex flex-col justify-between gap-4 rounded-[1.75rem] border border-border/70 bg-card p-6 shadow-soft md:flex-row md:items-center">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-primary">{article.category}</p>
              <h3 className="mt-2 font-display text-3xl">{article.title}</h3>
              <p className="mt-2 text-sm text-foreground/62">Year {article.year} • Popularity score {article.popularity}</p>
            </div>
            <Button asChild variant="secondary">
              <Link href={`/article/${article.slug}`}>Open article</Link>
            </Button>
          </div>
        ))}
      </div>
    </div>
  );
}
