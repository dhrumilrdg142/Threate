"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowRight, ArrowUpRight, BarChart3, CalendarClock, CheckCircle2, Link2, Sparkles, Zap } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { SectionHeading } from "@/components/shared/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { api } from "@/lib/api";
import { mockAccounts, mockOverview, quickStartChecklist, recommendedTimeSlots } from "@/lib/mock-data";
import { formatDateTime } from "@/lib/utils";
import { useAppStore } from "@/store/app-store";

const metricItems = [
  { key: "connectedAccounts", label: "Connected accounts", icon: Link2 },
  { key: "totalPosts", label: "Generated posts", icon: BarChart3 },
  { key: "queuedPosts", label: "Queued posts", icon: CalendarClock },
  { key: "engagementRate", label: "Avg. engagement", icon: ArrowUpRight }
] as const;

export default function DashboardPage() {
  const overview = useAppStore((state) => state.overview);
  const setOverview = useAppStore((state) => state.setOverview);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const response = await api.get("/posts/dashboard");
        setOverview(response.data.data);
      } catch {
        setOverview(mockOverview);
      } finally {
        setLoading(false);
      }
    };

    void load();
  }, [setOverview]);

  const data = overview ?? mockOverview;
  const completedChecklist = quickStartChecklist.filter((item) => item.done).length;
  const checklistProgress = Math.round((completedChecklist / quickStartChecklist.length) * 100);

  return (
    <DashboardShell>
      <div className="space-y-8">
        <SectionHeading
          eyebrow="Overview"
          title="Control center for content velocity"
          description="Watch account health, launch new drafts quickly, and keep your pipeline moving from idea to scheduled publish."
          action={
            <div className="flex gap-3">
              <Button variant="secondary" asChild>
                <Link href="/scheduler">Open scheduler</Link>
              </Button>
              <Button asChild>
                <Link href="/generator">Generate a post</Link>
              </Button>
            </div>
          }
        />

        <div className="grid gap-4 xl:grid-cols-[1.3fr_0.7fr]">
          <Card className="overflow-hidden">
            <CardContent className="p-0">
              <div className="grid gap-6 bg-hero-grid p-6 md:grid-cols-[1fr_auto] md:p-8">
                <div className="space-y-4">
                  <Badge className="bg-primary/15 text-primary">AI workflow cockpit</Badge>
                  <div className="space-y-3">
                    <h3 className="text-3xl font-semibold tracking-tight text-foreground">
                      Make this week&apos;s content feel organized, not improvised.
                    </h3>
                    <p className="max-w-2xl text-sm leading-7 text-muted">
                      Create faster with brand-aware prompts, keep account context visible, and move from draft to queue in one focused workspace.
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    <Button asChild>
                      <Link href="/generator">
                        Start with AI
                        <ArrowRight className="ml-2 h-4 w-4" />
                      </Link>
                    </Button>
                    <Button variant="outline" asChild>
                      <Link href="/settings">Tune workspace defaults</Link>
                    </Button>
                  </div>
                </div>
                <div className="surface-panel min-w-[260px] rounded-[1.75rem] border border-border p-5">
                  <div className="flex items-center gap-3">
                    <div className="rounded-2xl bg-primary/15 p-3 text-primary">
                      <Zap className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-medium text-foreground">Weekly momentum</p>
                      <p className="text-xs text-muted">Best publish windows</p>
                    </div>
                  </div>
                  <div className="mt-5 space-y-3">
                    {recommendedTimeSlots.map((slot) => (
                      <div key={slot} className="rounded-2xl border border-border bg-card/70 px-4 py-3 text-sm text-foreground">
                        {slot}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">Quick start</h3>
                  <p className="mt-1 text-sm text-muted">A cleaner path for first-run setup.</p>
                </div>
                <Badge>{checklistProgress}% complete</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="h-2 rounded-full bg-muted">
                <div className="h-2 rounded-full bg-primary" style={{ width: `${checklistProgress}%` }} />
              </div>
              {quickStartChecklist.map((item) => (
                <div key={item.id} className="flex items-center gap-3 rounded-2xl border border-border bg-card/70 px-4 py-3">
                  <CheckCircle2 className={`h-5 w-5 ${item.done ? "text-accent" : "text-muted"}`} />
                  <span className={item.done ? "text-foreground" : "text-muted"}>{item.label}</span>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {metricItems.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.key}>
                <CardHeader className="flex-row items-center justify-between">
                  <div>
                    <p className="text-sm text-muted">{item.label}</p>
                    {loading ? (
                      <Skeleton className="mt-2 h-8 w-20" />
                    ) : (
                      <h3 className="mt-2 text-3xl font-semibold text-foreground">
                        {item.key === "engagementRate" ? `${data.metrics[item.key]}%` : data.metrics[item.key]}
                      </h3>
                    )}
                  </div>
                  <div className="rounded-2xl bg-primary/15 p-3 text-primary">
                    <Icon className="h-5 w-5" />
                  </div>
                </CardHeader>
              </Card>
            );
          })}
        </div>

        <div className="grid gap-6 xl:grid-cols-[0.95fr_1.05fr]">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">Connected channels</h3>
                  <p className="mt-1 text-sm text-muted">Keep account context visible while you create.</p>
                </div>
                <Button variant="secondary" size="sm" asChild>
                  <Link href="/settings">Manage</Link>
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {mockAccounts.map((account) => (
                <div key={account._id} className="rounded-3xl border border-border bg-card/70 p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2">
                        <Badge>{account.platform}</Badge>
                        <Badge>{account.status}</Badge>
                      </div>
                      <p className="mt-3 text-base font-medium text-foreground">{account.username}</p>
                      <p className="mt-1 text-sm text-muted">{account.audience}</p>
                    </div>
                    <div className="text-right text-sm">
                      <p className="font-medium text-foreground">{account.followers?.toLocaleString()} followers</p>
                      <p className="text-muted">Synced {account.lastSyncAt ? formatDateTime(account.lastSyncAt) : "just now"}</p>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-xl font-semibold text-foreground">Recent AI drafts</h3>
                  <p className="mt-1 text-sm text-muted">Your latest generated and scheduled content.</p>
                </div>
                <Badge>Live pipeline</Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {loading
                ? Array.from({ length: 3 }).map((_, index) => <Skeleton key={index} className="h-24 w-full" />)
                : data.recentPosts.map((post) => (
                    <div key={post._id} className="rounded-3xl border border-border bg-card/70 p-5">
                      <div className="flex flex-wrap items-center gap-3">
                        <Badge>{post.platform}</Badge>
                        <Badge>{post.status}</Badge>
                        <span className="text-xs text-muted">{formatDateTime(post.createdAt)}</span>
                      </div>
                      <p className="mt-4 text-base leading-7 text-foreground">{post.content}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {post.hashtags.map((tag) => (
                          <span key={tag} className="rounded-full bg-primary/10 px-3 py-1 text-xs text-primary">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardContent className="grid gap-4 p-6 md:grid-cols-3">
            <div className="rounded-3xl border border-border bg-card/70 p-5">
              <Sparkles className="h-5 w-5 text-primary" />
              <p className="mt-4 text-base font-medium text-foreground">Brand-aware prompts</p>
              <p className="mt-2 text-sm leading-7 text-muted">Save your tone defaults once and stop re-explaining your voice on every prompt.</p>
            </div>
            <div className="rounded-3xl border border-border bg-card/70 p-5">
              <CalendarClock className="h-5 w-5 text-primary" />
              <p className="mt-4 text-base font-medium text-foreground">Cleaner queue planning</p>
              <p className="mt-2 text-sm leading-7 text-muted">Use recommended publish windows and simple campaign slots instead of raw dates alone.</p>
            </div>
            <div className="rounded-3xl border border-border bg-card/70 p-5">
              <Link2 className="h-5 w-5 text-primary" />
              <p className="mt-4 text-base font-medium text-foreground">Account context in view</p>
              <p className="mt-2 text-sm leading-7 text-muted">See audience and account health while creating, so each post feels native to the channel.</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
