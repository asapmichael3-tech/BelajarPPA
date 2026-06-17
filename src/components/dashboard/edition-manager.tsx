"use client";

import { FormEvent, useState } from "react";
import Image from "next/image";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Archive, Loader2, Pencil, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { apiRequest } from "@/lib/client-api";

type Category = {
  id: string;
  name: string;
};

type EditionStatus = "DRAFT" | "PUBLISHED" | "ARCHIVED";

type Edition = {
  id: string;
  title: string;
  slug: string;
  description: string;
  coverImage: string;
  pdfUrl: string;
  releaseDate: string;
  status: EditionStatus;
  tags: string[];
  viewCount: number;
  downloadCount: number;
  categoryId: string;
  category?: Category;
};

type EditionPayload = {
  title: string;
  slug: string;
  description: string;
  coverImage: string;
  pdfUrl: string;
  status: EditionStatus;
  releaseDate: string;
  categoryId: string;
  tags: string[];
  featuredArticleIds: string[];
};

const defaultCover = "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=1200&q=80";

function buildPayload(formData: FormData): EditionPayload {
  return {
    title: String(formData.get("title")),
    slug: String(formData.get("slug")),
    description: String(formData.get("description")),
    coverImage: String(formData.get("coverImage")),
    pdfUrl: String(formData.get("pdfUrl")),
    status: String(formData.get("status")) as EditionStatus,
    releaseDate: String(formData.get("releaseDate")),
    categoryId: String(formData.get("categoryId")),
    tags: String(formData.get("tags"))
      .split(",")
      .map((tag) => tag.trim())
      .filter(Boolean),
    featuredArticleIds: []
  };
}

export function EditionManager() {
  const queryClient = useQueryClient();
  const [editingEdition, setEditingEdition] = useState<Edition | null>(null);
  const { data: categories = [], isLoading: isLoadingCategories } = useQuery({
    queryKey: ["categories"],
    queryFn: () => apiRequest<Category[]>("/api/categories")
  });
  const { data: editions = [], isLoading: isLoadingEditions } = useQuery({
    queryKey: ["editions"],
    queryFn: () => apiRequest<Edition[]>("/api/editions")
  });

  const saveMutation = useMutation({
    mutationFn: (payload: EditionPayload) =>
      editingEdition
        ? apiRequest<Edition>(`/api/editions/${editingEdition.id}`, {
            method: "PATCH",
            body: JSON.stringify(payload)
          })
        : apiRequest<Edition>("/api/editions", {
            method: "POST",
            body: JSON.stringify(payload)
          }),
    onSuccess: async () => {
      toast.success(editingEdition ? "Edisi berhasil diperbarui" : "Edisi baru berhasil dibuat");
      setEditingEdition(null);
      await queryClient.invalidateQueries({ queryKey: ["editions"] });
    },
    onError: (error) => toast.error(error instanceof Error ? error.message : "Gagal menyimpan edisi")
  });

  const deleteMutation = useMutation({
    mutationFn: (id: string) =>
      apiRequest<{ deleted: boolean; id: string }>(`/api/editions/${id}`, {
        method: "DELETE"
      }),
    onSuccess: async () => {
      toast.success("Edisi berhasil dihapus");
      await queryClient.invalidateQueries({ queryKey: ["editions"] });
    },
    onError: (error) => toast.error(error instanceof Error ? error.message : "Gagal menghapus edisi")
  });

  const archiveMutation = useMutation({
    mutationFn: (edition: Edition) =>
      apiRequest<Edition>(`/api/editions/${edition.id}`, {
        method: "PATCH",
        body: JSON.stringify({ status: edition.status === "ARCHIVED" ? "DRAFT" : "ARCHIVED" })
      }),
    onSuccess: async () => {
      toast.success("Status edisi diperbarui");
      await queryClient.invalidateQueries({ queryKey: ["editions"] });
    }
  });

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const payload = buildPayload(new FormData(event.currentTarget));

    if (!payload.categoryId) {
      toast.error("Pilih kategori terlebih dahulu");
      return;
    }

    saveMutation.mutate(payload);
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[0.78fr_1.22fr]">
      <form onSubmit={onSubmit} className="rounded-[2rem] border border-border/70 bg-card p-6 shadow-soft">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-[0.35em] text-primary">Admin Magazine</p>
          <h2 className="mt-2 font-display text-3xl">{editingEdition ? "Edit edisi" : "Tambah edisi"}</h2>
        </div>

        <div className="grid gap-4">
          <input name="title" defaultValue={editingEdition?.title} required placeholder="Judul edisi" className="h-12 rounded-2xl border border-border bg-background px-4 outline-none focus:border-primary" />
          <input name="slug" defaultValue={editingEdition?.slug} required placeholder="slug-edisi" className="h-12 rounded-2xl border border-border bg-background px-4 outline-none focus:border-primary" />
          <textarea name="description" defaultValue={editingEdition?.description} required minLength={30} placeholder="Deskripsi edisi" className="min-h-28 rounded-2xl border border-border bg-background p-4 outline-none focus:border-primary" />
          <input name="coverImage" defaultValue={editingEdition?.coverImage || defaultCover} required placeholder="URL cover majalah" className="h-12 rounded-2xl border border-border bg-background px-4 outline-none focus:border-primary" />
          <input name="pdfUrl" defaultValue={editingEdition?.pdfUrl || "https://res.cloudinary.com/demo/raw/upload/sample.pdf"} required placeholder="URL PDF majalah" className="h-12 rounded-2xl border border-border bg-background px-4 outline-none focus:border-primary" />
          <div className="grid gap-4 md:grid-cols-2">
            <input name="releaseDate" type="date" defaultValue={editingEdition?.releaseDate?.slice(0, 10) || "2026-01-15"} required className="h-12 rounded-2xl border border-border bg-background px-4 outline-none focus:border-primary" />
            <select name="status" defaultValue={editingEdition?.status || "DRAFT"} className="h-12 rounded-2xl border border-border bg-background px-4 outline-none focus:border-primary">
              <option value="DRAFT">Draft</option>
              <option value="PUBLISHED">Published</option>
              <option value="ARCHIVED">Archived</option>
            </select>
          </div>
          <select name="categoryId" defaultValue={editingEdition?.categoryId || ""} disabled={isLoadingCategories} className="h-12 rounded-2xl border border-border bg-background px-4 outline-none focus:border-primary">
            <option value="">Pilih kategori</option>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          <input name="tags" defaultValue={editingEdition?.tags.join(", ") || "ai, design, culture"} required placeholder="Tags dipisah koma" className="h-12 rounded-2xl border border-border bg-background px-4 outline-none focus:border-primary" />
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Button disabled={saveMutation.isPending}>
            {saveMutation.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Plus className="mr-2 h-4 w-4" />}
            {editingEdition ? "Simpan perubahan" : "Tambah edisi"}
          </Button>
          {editingEdition ? (
            <Button type="button" variant="outline" onClick={() => setEditingEdition(null)}>
              Batal edit
            </Button>
          ) : null}
        </div>
      </form>

      <div className="rounded-[2rem] border border-border/70 bg-card p-6 shadow-soft">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-primary">Library</p>
            <h2 className="mt-2 font-display text-3xl">Daftar edisi</h2>
          </div>
          {isLoadingEditions ? <Loader2 className="h-5 w-5 animate-spin text-primary" /> : null}
        </div>

        <div className="grid gap-4">
          {editions.length === 0 && !isLoadingEditions ? (
            <div className="rounded-2xl border border-dashed border-border p-6 text-sm text-foreground/65">
              Belum ada edisi. Buat edisi pertama dari form admin.
            </div>
          ) : null}
          {editions.map((edition) => (
            <div key={edition.id} className="grid gap-4 rounded-[1.5rem] border border-border/70 p-4 md:grid-cols-[120px_1fr_auto]">
              <Image
                src={edition.coverImage}
                alt={edition.title}
                width={240}
                height={320}
                className="h-32 w-full rounded-2xl object-cover md:w-28"
              />
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-muted px-3 py-1 text-xs uppercase tracking-[0.2em] text-foreground/55">
                    {edition.status}
                  </span>
                  <span className="text-sm text-foreground/55">{edition.category?.name}</span>
                </div>
                <h3 className="mt-3 font-display text-2xl">{edition.title}</h3>
                <p className="mt-2 line-clamp-2 text-sm leading-6 text-foreground/65">{edition.description}</p>
                <p className="mt-2 text-xs text-foreground/50">
                  {edition.viewCount} views · {edition.downloadCount} downloads
                </p>
              </div>
              <div className="flex gap-2 md:flex-col">
                <Button type="button" variant="outline" size="sm" onClick={() => setEditingEdition(edition)}>
                  <Pencil className="h-4 w-4" />
                </Button>
                <Button type="button" variant="outline" size="sm" onClick={() => archiveMutation.mutate(edition)}>
                  <Archive className="h-4 w-4" />
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    if (window.confirm(`Hapus ${edition.title}?`)) {
                      deleteMutation.mutate(edition.id);
                    }
                  }}
                >
                  <Trash2 className="h-4 w-4" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
