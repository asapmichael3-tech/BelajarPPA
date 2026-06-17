import { z } from "zod";

export const articleMutationSchema = z.object({
  title: z.string().min(8).max(180),
  excerpt: z.string().min(30).max(300),
  content: z.string().min(120),
  thumbnail: z.string().url(),
  categoryId: z.string().cuid(),
  magazineEditionId: z.string().cuid().optional().nullable(),
  tags: z.array(z.string().min(2)).min(1).max(8),
  seoTitle: z.string().min(8).max(160),
  seoDescription: z.string().min(30).max(200),
  status: z.enum(["DRAFT", "REVIEW", "PUBLISHED", "REJECTED"]).default("DRAFT"),
  featured: z.boolean().default(false)
});

export const commentSchema = z.object({
  articleId: z.string().cuid(),
  content: z.string().min(3).max(500)
});
