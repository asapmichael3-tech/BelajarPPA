import { Metadata } from "next";
import { ReaderShell } from "@/components/reader/reader-shell";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return {
    title: slug.replace(/-/g, " ")
  };
}

export default async function MagazineEditionPage({ params }: Props) {
  const { slug } = await params;

  return (
    <main>
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
        <div className="mb-8 max-w-3xl">
          <p className="text-xs uppercase tracking-[0.35em] text-primary">Magazine Edition</p>
          <h1 className="mt-3 font-display text-5xl capitalize">{slug.replace(/-/g, " ")}</h1>
          <p className="mt-4 text-lg leading-8 text-foreground/68">
            Halaman ini menampilkan overview edisi, daftar artikel terkait, metadata SEO, dan reader modern untuk PDF
            serta flipbook mode.
          </p>
        </div>
        <ReaderShell />
      </section>
      <SiteFooter />
    </main>
  );
}
