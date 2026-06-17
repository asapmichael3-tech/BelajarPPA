"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { demoHomepage } from "@/data/demo";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0 -z-10 bg-magazine-glow" />
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-20 md:px-6 lg:grid-cols-[1.2fr_0.8fr] lg:py-28">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-4 py-2 text-sm text-primary">
            <Sparkles className="h-4 w-4" />
            Premium editorial platform for modern publishing teams
          </div>
          <div className="space-y-5">
            <h1 className="max-w-4xl font-display text-5xl leading-tight md:text-7xl">
              Digital magazine dengan pengalaman baca yang tenang, cepat, dan premium.
            </h1>
            <p className="max-w-2xl text-lg leading-8 text-foreground/72">
              E-Aham menghadirkan homepage editorial, CMS multi-role, analytics, flipbook reader, dan workflow
              publishing yang siap scale untuk startup media modern.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/magazine/edisi-januari-2026">
                Read latest edition
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button variant="secondary" asChild size="lg">
              <Link href="/dashboard">Open CMS dashboard</Link>
            </Button>
          </div>
          <div className="grid gap-4 md:grid-cols-4">
            {demoHomepage.metrics.map((item) => (
              <motion.div
                key={item.label}
                whileHover={{ y: -6 }}
                className="glass-panel rounded-3xl p-5 shadow-soft"
              >
                <p className="text-2xl font-semibold">{item.value}</p>
                <p className="mt-1 text-sm text-foreground/62">{item.label}</p>
              </motion.div>
            ))}
          </div>
        </div>

        <div className="glass-panel rounded-[2rem] p-6 shadow-soft">
          <div className="relative overflow-hidden rounded-[1.5rem]">
            <Image
              src="https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=1200&q=80"
              alt="Magazine cover"
              width={1200}
              height={900}
              className="h-[520px] w-full object-cover"
            />
          </div>
          <div className="mt-6 space-y-3">
            <p className="text-xs uppercase tracking-[0.35em] text-foreground/50">Featured Edition</p>
            <h2 className="font-display text-3xl">Edisi Januari 2026</h2>
            <p className="text-sm leading-7 text-foreground/68">
              Eksplorasi mendalam tentang AI, premium product craft, dan ekonomi kreatif digital Asia Tenggara.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
