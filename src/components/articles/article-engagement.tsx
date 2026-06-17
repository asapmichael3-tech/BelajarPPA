"use client";

import { FormEvent } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Bookmark, Heart, Loader2, MessageCircle, Share2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { apiRequest } from "@/lib/client-api";

type Comment = {
  id: string;
  content: string;
  createdAt: string;
  author: {
    name: string;
    avatar?: string | null;
  };
};

export function ArticleEngagement({ articleId }: { articleId?: string }) {
  const queryClient = useQueryClient();
  const { data: comments = [], isLoading } = useQuery({
    queryKey: ["comments", articleId],
    queryFn: () => apiRequest<Comment[]>(`/api/comments?articleId=${articleId}`),
    enabled: Boolean(articleId)
  });

  const likeMutation = useMutation({
    mutationFn: () => guardedRequest<{ liked: boolean }>("/api/likes", articleId),
    onSuccess: (result) => toast.success(result.liked ? "Artikel disukai" : "Like dibatalkan"),
    onError: showInteractionError
  });

  const bookmarkMutation = useMutation({
    mutationFn: () => guardedRequest("/api/bookmarks", articleId),
    onSuccess: () => toast.success("Artikel disimpan ke bookmark"),
    onError: showInteractionError
  });

  const commentMutation = useMutation({
    mutationFn: (content: string) => {
      if (!articleId) throw new Error("Database artikel belum tersedia");
      return apiRequest("/api/comments", {
        method: "POST",
        body: JSON.stringify({ articleId, content })
      });
    },
    onSuccess: async () => {
      toast.success("Komentar terkirim");
      await queryClient.invalidateQueries({ queryKey: ["comments", articleId] });
    },
    onError: showInteractionError
  });

  function submitComment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const formData = new FormData(form);
    const content = String(formData.get("content"));
    commentMutation.mutate(content);
    form.reset();
  }

  return (
    <section className="mx-auto max-w-4xl px-4 pb-16 md:px-6">
      <div className="flex flex-wrap gap-3 border-y border-border py-5">
        <Button variant="outline" onClick={() => likeMutation.mutate()} disabled={likeMutation.isPending}>
          {likeMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Heart className="mr-2 h-4 w-4" />}
          Like
        </Button>
        <Button variant="outline" onClick={() => bookmarkMutation.mutate()} disabled={bookmarkMutation.isPending}>
          {bookmarkMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bookmark className="mr-2 h-4 w-4" />}
          Bookmark
        </Button>
        <Button
          variant="outline"
          type="button"
          onClick={() => {
            navigator.clipboard.writeText(window.location.href);
            toast.success("Link artikel disalin");
          }}
        >
          <Share2 className="mr-2 h-4 w-4" />
          Share
        </Button>
      </div>

      <div className="mt-8 rounded-[2rem] border border-border/70 bg-card p-6 shadow-soft">
        <div className="mb-5 flex items-center gap-3">
          <MessageCircle className="h-5 w-5 text-primary" />
          <h2 className="font-display text-3xl">Komentar</h2>
        </div>
        <form onSubmit={submitComment} className="grid gap-3">
          <textarea
            name="content"
            required
            minLength={3}
            placeholder={articleId ? "Tulis komentar..." : "Seed database untuk mencoba komentar pada artikel nyata"}
            className="min-h-24 rounded-2xl border border-border bg-background p-4 outline-none focus:border-primary"
          />
          <Button disabled={!articleId || commentMutation.isPending} className="justify-self-start">
            {commentMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
            Kirim komentar
          </Button>
        </form>

        <div className="mt-6 grid gap-3">
          {isLoading ? <p className="text-sm text-foreground/60">Memuat komentar...</p> : null}
          {comments.map((comment) => (
            <div key={comment.id} className="rounded-2xl bg-muted/60 p-4">
              <p className="font-semibold">{comment.author.name}</p>
              <p className="mt-2 text-sm leading-6 text-foreground/70">{comment.content}</p>
            </div>
          ))}
          {articleId && comments.length === 0 && !isLoading ? (
            <p className="text-sm text-foreground/60">Belum ada komentar. Jadilah pembaca pertama yang merespon.</p>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function guardedRequest<T>(url: string, articleId?: string) {
  if (!articleId) {
    throw new Error("Database artikel belum tersedia");
  }

  return apiRequest<T>(url, {
    method: "POST",
    body: JSON.stringify({ articleId })
  });
}

function showInteractionError(error: unknown) {
  toast.error(error instanceof Error ? error.message : "Login diperlukan untuk aksi ini");
}
