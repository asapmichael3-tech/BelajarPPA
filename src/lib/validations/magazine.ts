import { z } from "zod";

export const editionMutationSchema = z.object({
  title: z.string().min(6).max(160),
  slug: z.string().min(6).max(190),
  description: z.string().min(30).max(400),
  coverImage: z.string().url(),
  pdfUrl: z.string().url(),
  status: z.enum(["DRAFT", "PUBLISHED", "ARCHIVED"]),
  releaseDate: z.string(),
  categoryId: z.string().cuid(),
  tags: z.array(z.string()).min(1).max(10),
  featuredArticleIds: z.array(z.string().cuid()).default([])
});
