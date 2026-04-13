"use client";

import Link from "next/link";
import type { Route } from "next";
import { usePathname } from "next/navigation";
import { CalendarClock, LayoutDashboard, Settings, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

const items = [
  { href: "/dashboard", label: "Overview", icon: LayoutDashboard },
  { href: "/generator", label: "Generator", icon: Sparkles },
  { href: "/scheduler", label: "Scheduler", icon: CalendarClock },
  { href: "/settings", label: "Settings", icon: Settings }
] satisfies Array<{ href: Route; label: string; icon: typeof LayoutDashboard }>;

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <aside className="surface-panel hidden w-72 flex-col justify-between rounded-[2rem] border border-border p-4 lg:flex">
      <div className="space-y-8">
        <div className="rounded-[1.75rem] border border-border bg-card/70 p-5">
          <p className="text-xs uppercase tracking-[0.24em] text-primary">Threate</p>
          <h1 className="mt-3 text-2xl font-semibold text-foreground">AI social ops, finally in one place.</h1>
        </div>
        <nav className="space-y-2">
          {items.map((item) => {
            const isActive = pathname === item.href;
            const Icon = item.icon;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm transition",
                  isActive ? "bg-primary text-white shadow-glow" : "text-muted hover:bg-card hover:text-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>
      </div>
      <div className="rounded-[1.75rem] border border-border bg-card/70 p-5 text-sm text-muted">
        <p className="font-medium text-foreground">Growth plan</p>
        <p className="mt-2">500 AI generations, 15 connected accounts, and premium analytics.</p>
      </div>
    </aside>
  );
}
