import Link from "next/link";
import { ArrowRight, CalendarClock, Sparkles, WandSparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";

const features = [
  {
    title: "AI generation that understands the channel",
    description: "Create platform-native posts for Instagram, X, and LinkedIn with tone, structure, and CTA optimization.",
    icon: WandSparkles
  },
  {
    title: "Scheduling that stays ahead of your team",
    description: "Queue weeks of content, preview campaign cadence, and keep publishing moving without manual follow-up.",
    icon: CalendarClock
  },
  {
    title: "One dashboard for every social workflow",
    description: "See connected accounts, recent drafts, upcoming campaigns, and plan usage in a single focused workspace.",
    icon: Sparkles
  }
];

export default function LandingPage() {
  return (
    <div className="min-h-screen px-4 py-4 md:px-6">
      <div className="surface-panel mx-auto flex min-h-[calc(100vh-2rem)] max-w-[1500px] flex-col rounded-[2rem] border border-border p-6 md:p-10">
        <header className="flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-primary">Threate</p>
            <h1 className="mt-2 text-lg font-semibold text-foreground">AI social media operating system</h1>
          </div>
          <div className="flex gap-3">
            <Button variant="ghost" asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">Start free</Link>
            </Button>
          </div>
        </header>

        <section className="grid flex-1 items-center gap-10 py-16 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="space-y-8">
            <div className="inline-flex rounded-full border border-border bg-card px-4 py-2 text-sm text-muted">
              Built for AI-first marketing teams and founders
            </div>
            <div className="space-y-6">
              <h2 className="max-w-4xl text-5xl font-semibold tracking-tight text-foreground md:text-7xl">
                Move from content idea to scheduled campaign without leaving the dashboard.
              </h2>
              <p className="max-w-2xl text-lg leading-8 text-muted">
                Threate combines AI content generation, social account management, publishing workflows, and SaaS usage controls
                inside a premium, distraction-free workspace.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <Button size="lg" asChild>
                <Link href="/signup">
                  Launch your workspace
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button variant="secondary" size="lg" asChild>
                <Link href="/dashboard">Preview dashboard</Link>
              </Button>
            </div>
          </div>

          <div className="grid gap-5">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <Card key={feature.title} className="overflow-hidden">
                  <CardHeader>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/15 text-primary">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground">{feature.title}</h3>
                  </CardHeader>
                  <CardContent>
                    <p className="leading-7 text-muted">{feature.description}</p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </section>
      </div>
    </div>
  );
}
