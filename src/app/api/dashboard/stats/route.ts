import { prisma } from "@/lib/prisma";
import { ok } from "@/lib/http";

export async function GET() {
  const [totalUsers, totalArticles, totalViews, mostViewedArticle, mostActiveAuthor, downloads] = await Promise.all([
    prisma.user.count(),
    prisma.article.count(),
    prisma.article.aggregate({
      _sum: {
        viewCount: true
      }
    }),
    prisma.article.findFirst({
      orderBy: {
        viewCount: "desc"
      },
      select: {
        id: true,
        title: true,
        viewCount: true
      }
    }),
    prisma.user.findFirst({
      where: {
        role: "AUTHOR"
      },
      orderBy: {
        articles: {
          _count: "desc"
        }
      },
      select: {
        id: true,
        name: true,
        _count: {
          select: {
            articles: true
          }
        }
      }
    }),
    prisma.edition.aggregate({
      _sum: {
        downloadCount: true
      }
    })
  ]);

  return ok({
    totalUsers,
    totalArticles,
    totalViews: totalViews._sum.viewCount ?? 0,
    mostViewedArticle,
    mostActiveAuthor,
    downloadStatistics: downloads._sum.downloadCount ?? 0
  });
}
