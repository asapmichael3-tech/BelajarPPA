import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { demoHomepage } from "@/data/demo";
import { SectionShell } from "@/components/home/section-shell";

export function ArticleGrid() {
  return (
    <SectionShell
      eyebrow="Trending"
      title="Stories that shape the next edition"
      description="Tampilan editorial dirancang fokus pada readability, hierarchy yang bersih, dan ritme visual yang terasa premium."
    >
      <div className="grid gap-6 lg:grid-cols-2">
        {demoHomepage.trending.map((article) => (
          <Link
            key={article.slug}
            href={`/article/${article.slug}`}
            className="group overflow-hidden rounded-[2rem] border border-border/70 bg-card shadow-soft transition hover:-translate-y-1"
          >
            <Image
              src={article.image}
              alt={article.title}
              width={1200}
              height={720}
              className="h-72 w-full object-cover transition group-hover:scale-[1.02]"
            />
            <div className="space-y-4 p-6">
              <div className="flex items-center justify-between">
                <span className="rounded-full bg-muted px-3 py-1 text-xs uppercase tracking-[0.25em] text-foreground/55">
                  {article.category}
                </span>
                <ArrowUpRight className="h-4 w-4 text-foreground/45" />
              </div>
              <h3 className="font-display text-3xl leading-tight">{article.title}</h3>
              <p className="text-sm leading-7 text-foreground/68">{article.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </SectionShell>
  );
}
