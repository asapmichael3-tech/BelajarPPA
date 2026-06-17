import { Metadata } from "next";
import { AuthForm } from "@/components/auth/auth-form";
import { SiteHeader } from "@/components/layout/site-header";

export const metadata: Metadata = {
  title: "Login"
};

export default function LoginPage() {
  return (
    <main className="min-h-screen">
      <SiteHeader />
      <section className="mx-auto grid min-h-[calc(100vh-80px)] max-w-7xl items-center gap-10 px-4 py-12 md:px-6 lg:grid-cols-[1fr_0.85fr]">
        <div className="max-w-2xl space-y-5">
          <p className="text-xs uppercase tracking-[0.35em] text-primary">CMS Access</p>
          <h1 className="font-display text-5xl leading-tight md:text-6xl">Masuk untuk mengelola publikasi digital.</h1>
          <p className="text-lg leading-8 text-foreground/68">
            Dashboard akan menyesuaikan role: user, author, moderator, atau admin. Setelah seed database, gunakan akun demo
            yang tersedia di form.
          </p>
        </div>
        <AuthForm mode="login" />
      </section>
    </main>
  );
}
