import { PrismaClient, Role, ArticleStatus, EditionStatus, NotificationType } from "@prisma/client";
import { hashPassword } from "../src/lib/auth";
import { calculateReadingTime, slugify } from "../src/lib/utils";

const prisma = new PrismaClient();

async function main() {
  await prisma.analyticsEvent.deleteMany();
  await prisma.activityLog.deleteMany();
  await prisma.report.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.follow.deleteMany();
  await prisma.like.deleteMany();
  await prisma.bookmark.deleteMany();
  await prisma.comment.deleteMany();
  await prisma.article.deleteMany();
  await prisma.editionAuthor.deleteMany();
  await prisma.edition.deleteMany();
  await prisma.magazine.deleteMany();
  await prisma.category.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await hashPassword("Password123");

  const [admin, moderator, author, user] = await Promise.all([
    prisma.user.create({
      data: {
        name: "Ayla Putri",
        email: "admin@eaham.id",
        passwordHash,
        role: Role.ADMIN,
        bio: "Platform administrator and editorial strategist."
      }
    }),
    prisma.user.create({
      data: {
        name: "Raka Saputra",
        email: "moderator@eaham.id",
        passwordHash,
        role: Role.MODERATOR,
        bio: "Content moderator and newsroom quality guard."
      }
    }),
    prisma.user.create({
      data: {
        name: "Dina Larasati",
        email: "author@eaham.id",
        passwordHash,
        role: Role.AUTHOR,
        bio: "Writes about AI, product design, and future culture."
      }
    }),
    prisma.user.create({
      data: {
        name: "Bima Prakoso",
        email: "user@eaham.id",
        passwordHash,
        role: Role.USER,
        bio: "Avid digital reader and startup enthusiast."
      }
    })
  ]);

  const categories = await Promise.all(
    ["Technology", "Business", "Culture", "Travel"].map((name) =>
      prisma.category.create({
        data: {
          name,
          slug: slugify(name),
          description: `${name} insights curated for modern digital readers.`
        }
      })
    )
  );

  const magazine = await prisma.magazine.create({
    data: {
      name: "E-Aham Review",
      slug: "e-aham-review",
      description: "A premium monthly digital magazine blending technology, culture, and modern business."
    }
  });

  const edition = await prisma.edition.create({
    data: {
      magazineId: magazine.id,
      title: "Edisi Januari 2026",
      slug: "edisi-januari-2026",
      description: "Deep dives into generative AI, premium product craft, and Southeast Asia creative economy.",
      coverImage: "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=1200&q=80",
      pdfUrl: "https://res.cloudinary.com/demo/raw/upload/sample.pdf",
      releaseDate: new Date("2026-01-15"),
      status: EditionStatus.PUBLISHED,
      categoryId: categories[0].id,
      tags: ["ai", "design", "innovation"]
    }
  });

  await prisma.editionAuthor.create({
    data: {
      editionId: edition.id,
      userId: author.id
    }
  });

  const articleContent = `
    <h2>Era Baru Editorial Digital</h2>
    <p>Majalah digital tidak lagi sekadar memindahkan halaman cetak ke layar. Ia menjadi pengalaman editorial yang dinamis, cepat, dan kaya data.</p>
    <p>Dengan AI, tim editorial kini dapat menganalisis pola baca, menyusun edisi tematik, dan mengoptimalkan distribusi lintas kanal tanpa mengorbankan kualitas penulisan.</p>
    <blockquote>Produk editorial terbaik lahir dari perpaduan craft, kejelasan, dan distribusi yang cerdas.</blockquote>
    <p>Platform generasi baru harus memadukan reader experience, author workflow, moderation, serta monetization readiness dalam satu sistem.</p>
  `;

  const article = await prisma.article.create({
    data: {
      title: "Masa Depan AI dalam Editorial Modern",
      slug: "masa-depan-ai-dalam-editorial-modern",
      excerpt: "Bagaimana redaksi digital memanfaatkan AI tanpa kehilangan suara, kualitas, dan integritas editorial.",
      content: articleContent,
      thumbnail: "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=1200&q=80",
      readingTime: calculateReadingTime(articleContent),
      seoTitle: "Masa Depan AI dalam Editorial Modern",
      seoDescription: "Analisis mendalam tentang penggunaan AI di newsroom digital modern.",
      featured: true,
      status: ArticleStatus.PUBLISHED,
      publishedAt: new Date("2026-01-10"),
      categoryId: categories[0].id,
      authorId: author.id,
      magazineEditionId: edition.id,
      tags: ["ai", "editorial", "media"],
      viewCount: 14892
    }
  });

  await prisma.comment.create({
    data: {
      articleId: article.id,
      authorId: user.id,
      content: "Sudut pandangnya kuat sekali. Menarik kalau ada lanjutan soal workflow editor dan moderator."
    }
  });

  await prisma.bookmark.create({
    data: {
      articleId: article.id,
      userId: user.id
    }
  });

  await prisma.like.create({
    data: {
      articleId: article.id,
      userId: user.id
    }
  });

  await prisma.follow.create({
    data: {
      followerId: user.id,
      followingId: author.id
    }
  });

  await prisma.notification.createMany({
    data: [
      {
        userId: author.id,
        title: "Article published",
        message: "Your article has been published in Edisi Januari 2026.",
        type: NotificationType.PUBLISH
      },
      {
        userId: user.id,
        title: "New edition released",
        message: "Edisi Januari 2026 is now live for all subscribers.",
        type: NotificationType.NEWSLETTER
      }
    ]
  });

  await prisma.analyticsEvent.createMany({
    data: [
      {
        type: "ARTICLE_VIEW",
        targetId: article.id,
        articleId: article.id,
        userId: user.id
      },
      {
        type: "EDITION_DOWNLOAD",
        targetId: edition.id,
        editionId: edition.id,
        userId: user.id
      }
    ]
  });

  await prisma.activityLog.create({
    data: {
      actorId: admin.id,
      action: "CREATE_EDITION",
      entityType: "edition",
      entityId: edition.id,
      description: "Admin created and published the January 2026 edition."
    }
  });
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (error) => {
    console.error(error);
    await prisma.$disconnect();
    process.exit(1);
  });
