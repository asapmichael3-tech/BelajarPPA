"use client";

import { ChevronLeft, ChevronRight, Expand, Moon, Sun, ZoomIn, ZoomOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useReaderStore } from "@/store/reader-store";

export function ReaderShell() {
  const { page, zoom, darkMode, setPage, setZoom, toggleDarkMode } = useReaderStore();

  return (
    <div className="rounded-[2rem] border border-border/70 bg-card p-5 shadow-soft">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-primary">Reader</p>
          <h2 className="font-display text-2xl">Flipbook & PDF Viewer</h2>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="outline" size="sm" onClick={() => setPage(Math.max(1, page - 1))}>
            <ChevronLeft className="mr-1 h-4 w-4" />
            Prev
          </Button>
          <Button variant="outline" size="sm" onClick={() => setPage(page + 1)}>
            Next
            <ChevronRight className="ml-1 h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setZoom(Math.max(50, zoom - 10))}>
            <ZoomOut className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={() => setZoom(Math.min(200, zoom + 10))}>
            <ZoomIn className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm">
            <Expand className="h-4 w-4" />
          </Button>
          <Button variant="ghost" size="sm" onClick={toggleDarkMode}>
            {darkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
        </div>
      </div>
      <div
        className="flex min-h-[640px] items-center justify-center rounded-[1.5rem] border border-dashed border-border bg-muted/30 p-8"
        style={{
          transform: `scale(${zoom / 100})`,
          transformOrigin: "top center",
          backgroundColor: darkMode ? "#0f172a" : undefined
        }}
      >
        <div className="w-full max-w-3xl rounded-[1.2rem] bg-white p-10 text-slate-900 shadow-soft">
          <p className="text-xs uppercase tracking-[0.35em] text-slate-500">Page {page}</p>
          <h3 className="mt-4 font-serif text-4xl">Edisi Januari 2026</h3>
          <p className="mt-6 text-lg leading-8 text-slate-700">
            Area ini disiapkan untuk integrasi `react-pdf` atau flipbook engine pilihan tim. State reader, zoom,
            progress, dark mode, dan navigasi halaman sudah dipisahkan ke store Zustand agar mudah dikembangkan.
          </p>
        </div>
      </div>
    </div>
  );
}
