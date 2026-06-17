"use client";

import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis } from "recharts";
import { DashboardMetric } from "@/types";

const chartData = [
  { name: "Jan", readers: 1400 },
  { name: "Feb", readers: 1800 },
  { name: "Mar", readers: 2600 },
  { name: "Apr", readers: 3200 },
  { name: "May", readers: 4200 },
  { name: "Jun", readers: 5300 }
];

const metrics: DashboardMetric[] = [
  { label: "Total users", value: "24,812", change: "+18.6%" },
  { label: "Published articles", value: "1,284", change: "+9.2%" },
  { label: "Edition downloads", value: "98,420", change: "+22.1%" },
  { label: "Avg. read depth", value: "74%", change: "+6.4%" }
];

export function AnalyticsOverview() {
  return (
    <div className="grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
      <div className="rounded-[2rem] border border-border/70 bg-card p-6 shadow-soft">
        <div className="mb-6">
          <p className="text-xs uppercase tracking-[0.35em] text-primary">Analytics</p>
          <h3 className="mt-2 font-display text-3xl">Reading momentum</h3>
        </div>
        <div className="h-80">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData}>
              <defs>
                <linearGradient id="colorReaders" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#ea580c" stopOpacity={0.5} />
                  <stop offset="95%" stopColor="#ea580c" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.15} />
              <XAxis dataKey="name" />
              <Tooltip />
              <Area type="monotone" dataKey="readers" stroke="#ea580c" fillOpacity={1} fill="url(#colorReaders)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div className="grid gap-4">
        {metrics.map((metric) => (
          <div key={metric.label} className="rounded-[1.75rem] border border-border/70 bg-card p-5 shadow-soft">
            <p className="text-sm text-foreground/60">{metric.label}</p>
            <p className="mt-2 text-3xl font-semibold">{metric.value}</p>
            <p className="mt-2 text-sm text-primary">{metric.change} vs last month</p>
          </div>
        ))}
      </div>
    </div>
  );
}
