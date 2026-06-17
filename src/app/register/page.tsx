import { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";
import { SiteHeader } from "@/components/layout/site-header";

export const metadata: Metadata = {
  title: "Register"
};

export default function RegisterPage() {
  return (
    <main className="min-h-screen">
      <SiteHeader />
      <section className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-10 px-4 py-12 md:px-6 lg:grid-cols-[1fr_0.85fr]">
        <div className="max-w-2xl space-y-5">
          <p className="text-xs uppercase tracking-[0.35em] text-primary">Join E-Aham</p>
          <h1 className="font-display text-5xl leading-tight md:text-6xl">Mulai sebagai pembaca, tumbuh menjadi contributor.</h1>
          <p className="text-lg leading-8 text-foreground/68">
            Akun baru otomatis masuk sebagai user. Role author, moderator, dan admin disiapkan untuk workflow CMS yang lebih
            matang.
          </p>
        </div>
        <AuthForm mode="register" />
      </section>
    </main>
  );
}
