"use client";

import Link from "next/link";
import type { Route } from "next";
import { LogIn, Moon, Search, Sun, Menu } from "lucide-react";
import { useTheme } from "next-themes";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const navItems: Array<{ href: Route; label: string }> = [
  { href: "/articles", label: "Articles" },
  { href: "/magazine", label: "Editions" },
  { href: "/categories", label: "Categories" },
  { href: "/dashboard", label: "Dashboard" }
];

export function SiteHeader() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <motion.header
      initial={{ y: -32, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-xl"
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 md:px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary text-lg font-bold text-primary-foreground">
            E
          </div>
          <div>
            <p className="font-display text-xl leading-none">E-Aham</p>
            <p className="text-xs uppercase tracking-[0.35em] text-foreground/50">Digital Magazine</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 rounded-full border border-border/60 bg-card/70 px-2 py-2 lg:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn("rounded-full px-4 py-2 text-sm text-foreground/70 transition hover:bg-muted hover:text-foreground")}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Button variant="ghost" size="sm" aria-label="Search">
            <Search className="h-4 w-4" />
          </Button>
          <Button
            variant="ghost"
            size="sm"
            aria-label="Toggle theme"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          >
            {resolvedTheme === "dark" ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </Button>
          <Button asChild variant="outline" className="hidden md:inline-flex">
            <Link href="/login">
              <LogIn className="mr-2 h-4 w-4" />
              Login
            </Link>
          </Button>
          <Button variant="ghost" size="sm" className="lg:hidden" aria-label="Open menu">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </motion.header>
  );
}
