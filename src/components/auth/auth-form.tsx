"use client";

import Link from "next/link";
import type { Route } from "next";
import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { Loader2, LogIn, UserPlus } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";

type AuthMode = "login" | "register";

export function AuthForm({ mode }: { mode: AuthMode }) {
  const router = useRouter();
  const [isLoading, setIsLoading] = useState(false);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsLoading(true);

    const formData = new FormData(event.currentTarget);
    const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";
    const payload =
      mode === "login"
        ? {
            email: String(formData.get("email")),
            password: String(formData.get("password"))
          }
        : {
            name: String(formData.get("name")),
            email: String(formData.get("email")),
            password: String(formData.get("password"))
          };

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result?.error?.message || "Authentication failed");
      }

      if (mode === "register") {
        toast.success("Akun berhasil dibuat. Silakan login.");
        router.push("/login");
        return;
      }

      toast.success("Login berhasil. Membuka dashboard.");
      router.push("/dashboard");
      router.refresh();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Terjadi kesalahan");
    } finally {
      setIsLoading(false);
    }
  }

  const isLogin = mode === "login";

  return (
    <form onSubmit={onSubmit} className="w-full max-w-md rounded-[2rem] border border-border/70 bg-card p-6 shadow-soft">
      <div className="mb-6 space-y-2">
        <p className="text-xs uppercase tracking-[0.35em] text-primary">{isLogin ? "Login" : "Register"}</p>
        <h1 className="font-display text-4xl">{isLogin ? "Masuk ke E-Aham" : "Buat akun pembaca"}</h1>
        <p className="text-sm leading-6 text-foreground/65">
          {isLogin
            ? "Gunakan akun demo atau akun yang sudah terdaftar untuk membuka CMS."
            : "Daftar sebagai user, lalu admin dapat menaikkan role melalui dashboard."}
        </p>
      </div>

      <div className="space-y-4">
        {!isLogin ? (
          <label className="block space-y-2">
            <span className="text-sm font-medium">Nama</span>
            <input
              name="name"
              required
              minLength={2}
              className="h-12 w-full rounded-2xl border border-border bg-background px-4 outline-none focus:border-primary"
              placeholder="Nama lengkap"
            />
          </label>
        ) : null}
        <label className="block space-y-2">
          <span className="text-sm font-medium">Email</span>
          <input
            name="email"
            type="email"
            required
            className="h-12 w-full rounded-2xl border border-border bg-background px-4 outline-none focus:border-primary"
            placeholder="admin@eaham.id"
          />
        </label>
        <label className="block space-y-2">
          <span className="text-sm font-medium">Password</span>
          <input
            name="password"
            type="password"
            required
            minLength={8}
            className="h-12 w-full rounded-2xl border border-border bg-background px-4 outline-none focus:border-primary"
            placeholder="Password123"
          />
        </label>
      </div>

      <Button disabled={isLoading} className="mt-6 w-full">
        {isLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : isLogin ? <LogIn className="mr-2 h-4 w-4" /> : <UserPlus className="mr-2 h-4 w-4" />}
        {isLogin ? "Login" : "Register"}
      </Button>

      <p className="mt-5 text-center text-sm text-foreground/65">
        {isLogin ? "Belum punya akun?" : "Sudah punya akun?"}{" "}
        {isLogin ? (
          <Link href={"/register" as Route} className="font-semibold text-primary">
            Register
          </Link>
        ) : (
          <Link href={"/login" as Route} className="font-semibold text-primary">
            Login
          </Link>
        )}
      </p>

      {isLogin ? (
        <div className="mt-5 rounded-2xl bg-muted/60 p-4 text-xs leading-6 text-foreground/65">
          Demo: `admin@eaham.id`, `moderator@eaham.id`, `author@eaham.id`, atau `user@eaham.id` dengan password
          `Password123`.
        </div>
      ) : null}
    </form>
  );
}
