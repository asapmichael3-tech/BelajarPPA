"use client";

import { FormEvent, useEffect, useState } from "react";
import { useMutation, useQuery } from "@tanstack/react-query";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Image from "@tiptap/extension-image";
import Link from "@tiptap/extension-link";
import { Bold, Heading2, ImagePlus, Italic, List, Loader2, Quote, Save, Send } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { apiRequest } from "@/lib/client-api";

type Category = {
  id: string;
  name: string;
};

type ArticleStatus = "DRAFT" | "REVIEW";

type ArticlePayload = {
  title: string;
  excerpt: string;
  content: string;
  thumbnail: string;
  categoryId: string;
  magazineEditionId: null;
  tags: string[];
  seoTitle: string;
  seoDescription: string;
  status: ArticleStatus;
  featured: boolean;
};

const defaultContent =
  "<h2>Judul bagian pertama</h2><p>Tulis pembuka artikel dengan narasi yang kuat, data yang jelas, dan ritme baca yang nyaman.</p>";
const defaultThumbnail =
  "https://images.unsplash.com/photo-1526379095098-d400fd0bf935?auto=format&fit=crop&w=1200&q=80";
const defaultTags = "ai, editorial, media";

export function ArticleEditor() {
  const [draftStatus, setDraftStatus] = useState<ArticleStatus>("DRAFT");
  const [title, setTitle] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [thumbnail, setThumbnail] = useState(defaultThumbnail);
  const [tags, setTags] = useState(defaultTags);
  const [seoTitle, setSeoTitle] = useState("");
  const [seoDescription, setSeoDescription] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const { data: categories = [], isLoading: isLoadingCategories } = useQuery({
    queryKey: ["categories"],
    queryFn: () => apiRequest<Category[]>("/api/categories")
  });

  const editor = useEditor({
    extensions: [
      StarterKit,
      Image,
      Link.configure({
        openOnClick: false
      })
    ],
    content: defaultContent,
    editorProps: {
      attributes: {
        class: "prose-magazine min-h-[260px] rounded-2xl border border-border bg-background p-5 outline-none"
      }
    }
  });

  useEffect(() => {
    const savedDraft = window.localStorage.getItem("e-aham-author-draft");

    if (!savedDraft) return;

    try {
      const parsed = JSON.parse(savedDraft) as Partial<ArticlePayload>;
      setTitle(parsed.title || "");
      setExcerpt(parsed.excerpt || "");
      setThumbnail(parsed.thumbnail || defaultThumbnail);
      setTags(parsed.tags?.join(", ") || defaultTags);
      setSeoTitle(parsed.seoTitle || "");
      setSeoDescription(parsed.seoDescription || "");
      setCategoryId(parsed.categoryId || "");
      if (parsed.content) {
        editor?.commands.setContent(parsed.content);
      }
    } catch {
      window.localStorage.removeItem("e-aham-author-draft");
    }
  }, [editor]);

  useEffect(() => {
    if (!editor) return;

    const timer = window.setInterval(() => {
      window.localStorage.setItem(
        "e-aham-author-draft",
        JSON.stringify({
          title,
          excerpt,
          thumbnail,
          categoryId,
          tags: parseTags(tags),
          seoTitle,
          seoDescription,
          content: editor.getHTML(),
          status: draftStatus,
          featured: false,
          magazineEditionId: null
        })
      );
    }, 2500);

    return () => window.clearInterval(timer);
  }, [categoryId, draftStatus, editor, excerpt, seoDescription, seoTitle, tags, thumbnail, title]);

  const mutation = useMutation({
    mutationFn: (payload: ArticlePayload) =>
      apiRequest("/api/articles", {
        method: "POST",
        body: JSON.stringify(payload)
      }),
    onSuccess: (_data, variables) => {
      toast.success(variables.status === "DRAFT" ? "Draft tersimpan" : "Artikel dikirim untuk review");
      window.localStorage.removeItem("e-aham-author-draft");
    },
    onError: (error) => toast.error(error instanceof Error ? error.message : "Gagal menyimpan artikel")
  });

  function submitArticle(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const submitter = (event.nativeEvent as SubmitEvent).submitter as HTMLButtonElement | null;
    const nextStatus = (submitter?.dataset.status as ArticleStatus | undefined) || draftStatus;
    setDraftStatus(nextStatus);

    if (!categoryId) {
      toast.error("Pilih kategori artikel");
      return;
    }

    const content = editor?.getHTML() || "";

    mutation.mutate({
      title,
      excerpt,
      content,
      thumbnail,
      categoryId,
      magazineEditionId: null,
      tags: parseTags(tags),
      seoTitle: seoTitle || title,
      seoDescription: seoDescription || excerpt,
      status: nextStatus,
      featured: false
    });
  }

  function addImage() {
    const url = window.prompt("Masukkan URL gambar");
    if (url) {
      editor?.chain().focus().setImage({ src: url }).run();
    }
  }

  return (
    <form onSubmit={submitArticle} className="grid gap-6 xl:grid-cols-[1fr_0.42fr]">
      <div className="rounded-[2rem] border border-border/70 bg-card p-6 shadow-soft">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-[0.35em] text-primary">Author Studio</p>
          <h2 className="mt-2 font-display text-3xl">Create article</h2>
        </div>

        <div className="grid gap-4">
          <input value={title} onChange={(event) => setTitle(event.target.value)} required minLength={8} placeholder="Judul artikel" className="h-14 rounded-2xl border border-border bg-background px-4 text-lg outline-none focus:border-primary" />
          <textarea value={excerpt} onChange={(event) => setExcerpt(event.target.value)} required minLength={30} placeholder="Ringkasan artikel" className="min-h-24 rounded-2xl border border-border bg-background p-4 outline-none focus:border-primary" />

          <div className="flex flex-wrap gap-2 rounded-2xl border border-border bg-muted/40 p-2">
            <Button type="button" variant="ghost" size="sm" onClick={() => editor?.chain().focus().toggleBold().run()}>
              <Bold className="h-4 w-4" />
            </Button>
            <Button type="button" variant="ghost" size="sm" onClick={() => editor?.chain().focus().toggleItalic().run()}>
              <Italic className="h-4 w-4" />
            </Button>
            <Button type="button" variant="ghost" size="sm" onClick={() => editor?.chain().focus().toggleHeading({ level: 2 }).run()}>
              <Heading2 className="h-4 w-4" />
            </Button>
            <Button type="button" variant="ghost" size="sm" onClick={() => editor?.chain().focus().toggleBulletList().run()}>
              <List className="h-4 w-4" />
            </Button>
            <Button type="button" variant="ghost" size="sm" onClick={() => editor?.chain().focus().toggleBlockquote().run()}>
              <Quote className="h-4 w-4" />
            </Button>
            <Button type="button" variant="ghost" size="sm" onClick={addImage}>
              <ImagePlus className="h-4 w-4" />
            </Button>
          </div>
          <EditorContent editor={editor} />
        </div>
      </div>

      <aside className="space-y-4 rounded-[2rem] border border-border/70 bg-card p-6 shadow-soft">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-primary">Metadata</p>
          <h3 className="mt-2 font-display text-2xl">Publishing setup</h3>
        </div>
        <input value={thumbnail} onChange={(event) => setThumbnail(event.target.value)} required placeholder="URL thumbnail" className="h-12 w-full rounded-2xl border border-border bg-background px-4 outline-none focus:border-primary" />
        <select value={categoryId} onChange={(event) => setCategoryId(event.target.value)} disabled={isLoadingCategories} className="h-12 w-full rounded-2xl border border-border bg-background px-4 outline-none focus:border-primary">
          <option value="">Pilih kategori</option>
          {categories.map((category) => (
            <option key={category.id} value={category.id}>
              {category.name}
            </option>
          ))}
        </select>
        <input value={tags} onChange={(event) => setTags(event.target.value)} required placeholder="Tags" className="h-12 w-full rounded-2xl border border-border bg-background px-4 outline-none focus:border-primary" />
        <input value={seoTitle} onChange={(event) => setSeoTitle(event.target.value)} placeholder="SEO title" className="h-12 w-full rounded-2xl border border-border bg-background px-4 outline-none focus:border-primary" />
        <textarea value={seoDescription} onChange={(event) => setSeoDescription(event.target.value)} placeholder="SEO description" className="min-h-24 w-full rounded-2xl border border-border bg-background p-4 outline-none focus:border-primary" />
        <div className="grid gap-3">
          <Button disabled={mutation.isPending} data-status="DRAFT">
            {mutation.isPending && draftStatus === "DRAFT" ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Save className="mr-2 h-4 w-4" />}
            Save draft
          </Button>
          <Button disabled={mutation.isPending} variant="secondary" data-status="REVIEW">
            {mutation.isPending && draftStatus === "REVIEW" ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Send className="mr-2 h-4 w-4" />}
            Submit review
          </Button>
        </div>
        <p className="text-xs leading-6 text-foreground/55">Draft otomatis disimpan di browser setiap beberapa detik.</p>
      </aside>
    </form>
  );
}

function parseTags(value: string) {
  return value
    .split(",")
    .map((tag) => tag.trim())
    .filter(Boolean);
}
