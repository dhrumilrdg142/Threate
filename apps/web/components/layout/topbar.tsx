"use client";

import { MoonStar, SunMedium } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "@/components/theme-provider";

export function Topbar() {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="flex items-center justify-between gap-4 border-b border-border/70 pb-6">
      <div>
        <p className="text-sm text-muted">Welcome back</p>
        <h1 className="text-2xl font-semibold text-foreground">Build, schedule, and ship faster.</h1>
      </div>
      <Button variant="secondary" size="sm" onClick={toggleTheme}>
        {theme === "dark" ? <SunMedium className="mr-2 h-4 w-4" /> : <MoonStar className="mr-2 h-4 w-4" />}
        {theme === "dark" ? "Light" : "Dark"} mode
      </Button>
    </div>
  );
}
