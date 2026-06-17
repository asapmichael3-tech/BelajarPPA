import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { HeroSection } from "@/components/home/hero-section";
import { ArticleGrid } from "@/components/home/article-grid";
import { AuthorStrip } from "@/components/home/author-strip";

export default function HomePage() {
  return (
    <main>
      <SiteHeader />
      <HeroSection />
      <ArticleGrid />
      <AuthorStrip />
      <SiteFooter />
    </main>
  );
}
