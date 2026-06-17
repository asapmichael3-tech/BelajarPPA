import Image from "next/image";
import { Metadata } from "next";
import { Clock3, Heart, MessageCircle, Share2 } from "lucide-react";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { ArticleEngagement } from "@/components/articles/article-engagement";
import { prisma } from "@/lib/prisma";
import { sanitizeHtml } from "@/lib/sanitize";

type Props = {
  params: Promise<{ slug: string }>;
};

export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: slug.replace(/-/g, " ")
  };
}

export default async function ArticleDetailPage({ params }: Props) {
  const { slug } = await params;
  const article = await getArticle(slug);
  const title = article?.title || slug.replace(/-/g, " ");
  const content =
    article?.content ||
    "<p>Artikel ini menjadi contoh layout editorial modern dengan whitespace luas, hierarchy tipografi yang jelas, dan ruang interaksi untuk bookmark, like, komentar, serta related stories.</p><p>Pada implementasi production, konten akan diambil dari Prisma dan ditampilkan dengan rich text renderer dari TipTap HTML yang sudah disanitasi untuk keamanan.</p><blockquote>Pembaca digital saat ini mencari kedalaman, kejelasan, dan pengalaman yang terasa curated.</blockquote>";

  return (
    <main>
      <SiteHeader />
      <article className="mx-auto max-w-4xl px-4 py-14 md:px-6">
        <p className="text-xs uppercase tracking-[0.35em] text-primary">{article?.category.name || "Technology"}</p>
        <h1 className="mt-4 font-display text-5xl capitalize md:text-6xl">{title}</h1>
        <div className="mt-6 flex flex-wrap items-center gap-5 text-sm text-foreground/62">
          <span className="inline-flex items-center gap-2">
            <Clock3 className="h-4 w-4" />
            {article?.readingTime || 8} min read
          </span>
          <span className="inline-flex items-center gap-2">
            <Heart className="h-4 w-4" />
            {article?._count.likes || "2.8k"} likes
          </span>
          <span className="inline-flex items-center gap-2">
            <MessageCircle className="h-4 w-4" />
            {article?._count.comments || 94} comments
          </span>
          <span className="inline-flex items-center gap-2">
            <Share2 className="h-4 w-4" />
            Share
          </span>
        </div>
        <Image
          src={article?.thumbnail || "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=1400&q=80"}
          alt={slug}
          width={1400}
          height={900}
          className="mt-10 h-[460px] w-full rounded-[2rem] object-cover shadow-soft"
        />
        <div
          className="prose-magazine mt-10 space-y-6 text-foreground/78 [&_blockquote]:border-l-4 [&_blockquote]:border-primary [&_blockquote]:pl-5 [&_blockquote]:font-display [&_blockquote]:text-2xl [&_blockquote]:text-foreground"
          dangerouslySetInnerHTML={{ __html: sanitizeHtml(content) }}
        />
      </article>
      <ArticleEngagement articleId={article?.id} />
      <SiteFooter />
    </main>
  );
}

async function getArticle(slug: string) {
  try {
    return await prisma.article.findUnique({
      where: { slug },
      include: {
        category: true,
        author: {
          select: {
            name: true
          }
        },
        _count: {
          select: {
            likes: true,
            comments: true
          }
        }
      }
    });
  } catch {
    return null;
  }
}
