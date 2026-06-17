"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { BarChart3, BookOpen, FileText, LogOut, ShieldCheck, Users } from "lucide-react";
import { useRouter } from "next/navigation";
import { AnalyticsOverview } from "@/components/dashboard/analytics-overview";
import { ArticleEditor } from "@/components/dashboard/article-editor";
import { EditionManager } from "@/components/dashboard/edition-manager";
import { Button } from "@/components/ui/button";
import { apiRequest } from "@/lib/client-api";
import { cn } from "@/lib/utils";

type Role = "USER" | "AUTHOR" | "MODERATOR" | "ADMIN";

type CurrentUser = {
  id: string;
  name: string;
  email: string;
  role: Role;
  _count: {
    articles: number;
    bookmarks: number;
    followers: number;
    following: number;
  };
};

const tabs = [
  { id: "overview", label: "Overview", icon: BarChart3 },
  { id: "articles", label: "Article Studio", icon: FileText },
  { id: "editions", label: "Edition Manager", icon: BookOpen },
  { id: "moderation", label: "Moderation", icon: ShieldCheck }
] as const;

type TabId = (typeof tabs)[number]["id"];

function canAccess(tab: TabId, role: Role) {
  if (tab === "overview") return true;
  if (tab === "articles") return ["AUTHOR", "MODERATOR", "ADMIN"].includes(role);
  if (tab === "editions") return role === "ADMIN";
  if (tab === "moderation") return ["MODERATOR", "ADMIN"].includes(role);
  return false;
}

export function DashboardWorkbench() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabId>("overview");
  const { data: user, isLoading } = useQuery({
    queryKey: ["me"],
    queryFn: () => apiRequest<CurrentUser>("/api/auth/me"),
    retry: false
  });

  const role = user?.role || "USER";
  const visibleTabs = tabs.filter((tab) => canAccess(tab.id, role));

  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }

  return (
    <div className="space-y-8">
      <div className="grid gap-5 rounded-[2rem] border border-border/70 bg-card p-6 shadow-soft lg:grid-cols-[1fr_0.35fr]">
        <div>
          <p className="text-xs uppercase tracking-[0.35em] text-primary">CMS Workspace</p>
          <h1 className="mt-3 font-display text-5xl">Editorial dashboard</h1>
          <p className="mt-4 max-w-2xl text-lg leading-8 text-foreground/68">
            {isLoading
              ? "Memuat sesi pengguna..."
              : `Selamat datang, ${user?.name || "reader"}. Workspace ini menyesuaikan hak akses role ${role}.`}
          </p>
        </div>
        <div className="rounded-[1.5rem] bg-muted/60 p-5">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm text-foreground/60">Signed in as</p>
              <p className="font-semibold">{user?.email || "Loading session"}</p>
            </div>
          </div>
          <Button variant="outline" className="mt-5 w-full" onClick={logout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
          <div className="mt-5 grid grid-cols-2 gap-3 text-sm">
            <div className="rounded-2xl bg-background p-3">
              <p className="text-foreground/50">Articles</p>
              <p className="text-xl font-semibold">{user?._count.articles ?? 0}</p>
            </div>
            <div className="rounded-2xl bg-background p-3">
              <p className="text-foreground/50">Bookmarks</p>
              <p className="text-xl font-semibold">{user?._count.bookmarks ?? 0}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {visibleTabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <Button
              key={tab.id}
              variant={activeTab === tab.id ? "default" : "outline"}
              onClick={() => setActiveTab(tab.id)}
              className={cn(activeTab === tab.id ? "" : "bg-card")}
            >
              <Icon className="mr-2 h-4 w-4" />
              {tab.label}
            </Button>
          );
        })}
      </div>

      {activeTab === "overview" ? <AnalyticsOverview /> : null}
      {activeTab === "articles" ? <ArticleEditor /> : null}
      {activeTab === "editions" ? <EditionManager /> : null}
      {activeTab === "moderation" ? <ModerationPanel /> : null}
    </div>
  );
}

function ModerationPanel() {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {["Review Queue", "Comment Reports", "Featured Slots"].map((title) => (
        <div key={title} className="rounded-[1.75rem] border border-border/70 bg-card p-6 shadow-soft">
          <p className="text-xs uppercase tracking-[0.3em] text-primary">Moderator</p>
          <h2 className="mt-3 font-display text-3xl">{title}</h2>
          <p className="mt-3 text-sm leading-7 text-foreground/65">
            Panel ini siap dihubungkan ke queue artikel, reports, dan editorial curation API.
          </p>
        </div>
      ))}
    </div>
  );
}
