import { Metadata } from "next";
import { SiteHeader } from "@/components/layout/site-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { DashboardWorkbench } from "@/components/dashboard/dashboard-workbench";

export const metadata: Metadata = {
  title: "Dashboard"
};

export default function DashboardPage() {
  return (
    <main>
      <SiteHeader />
      <section className="mx-auto max-w-7xl px-4 py-14 md:px-6">
        <DashboardWorkbench />
      </section>
      <SiteFooter />
    </main>
  );
}
