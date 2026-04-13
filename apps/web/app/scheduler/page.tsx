"use client";

import { FormEvent, useState } from "react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { useToast } from "@/components/ui/toast";
import { mockAccounts, mockPosts, recommendedTimeSlots, workflowDefaults } from "@/lib/mock-data";
import { formatDateTime } from "@/lib/utils";
import type { Platform } from "@/types";

export default function SchedulerPage() {
  const { pushToast } = useToast();
  const [items, setItems] = useState(
    mockPosts.map((post, index) => ({
      id: `${post._id}-${index}`,
      content: post.content,
      time: new Date(Date.now() + (index + 1) * 3600 * 1000).toISOString(),
      platform: post.platform
    }))
  );

  const handleSchedule = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const content = String(form.get("content") ?? "");
    const scheduledFor = String(form.get("scheduledFor") ?? "");
    const platform = String(form.get("platform") ?? "linkedin") as Platform;

    setItems((current) => [{ id: Date.now().toString(), content, time: scheduledFor, platform }, ...current]);
    pushToast("Post added to the publish queue", "success");
    event.currentTarget.reset();
  };

  return (
    <DashboardShell>
      <div className="grid gap-6 xl:grid-cols-[0.85fr_1.15fr]">
        <div className="space-y-6">
          <SectionHeading
            eyebrow="Scheduler"
            title="Queue campaigns with a cleaner publishing rhythm"
            description="Add context up front with platform, account, and suggested windows so scheduling feels simpler and more reliable."
          />
          <Card>
            <CardHeader>
              <h3 className="text-xl font-semibold text-foreground">Schedule a post</h3>
              <p className="text-sm text-muted">Timezone: {workflowDefaults.timezone}</p>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="flex flex-wrap gap-2">
                {recommendedTimeSlots.map((slot) => (
                  <span key={slot} className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary">
                    {slot}
                  </span>
                ))}
              </div>
              <form onSubmit={handleSchedule} className="space-y-4">
                <Input name="content" placeholder="Paste the post content to schedule" required />
                <div className="grid gap-4 md:grid-cols-2">
                  <Select name="platform" defaultValue="linkedin">
                    <option value="linkedin">LinkedIn</option>
                    <option value="x">X</option>
                    <option value="instagram">Instagram</option>
                  </Select>
                  <Select name="account" defaultValue={mockAccounts[0]._id}>
                    {mockAccounts.map((account) => (
                      <option key={account._id} value={account._id}>
                        {account.platform} - {account.username}
                      </option>
                    ))}
                  </Select>
                </div>
                <Input name="scheduledFor" type="datetime-local" required />
                <Button className="w-full">Queue post</Button>
              </form>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <h3 className="text-xl font-semibold text-foreground">Workflow defaults</h3>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted">
              <div className="rounded-2xl border border-border bg-card/70 p-4">Approval mode: {workflowDefaults.approvalMode}</div>
              <div className="rounded-2xl border border-border bg-card/70 p-4">Target cadence: {workflowDefaults.cadence}</div>
              <div className="rounded-2xl border border-border bg-card/70 p-4">Brand voice: {workflowDefaults.brandVoice}</div>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <h3 className="text-xl font-semibold text-foreground">Upcoming queue</h3>
            <p className="text-sm text-muted">Preview what is shipping next across your connected channels.</p>
          </CardHeader>
          <CardContent className="space-y-4">
            {items.map((item, index) => (
              <div key={item.id} className="rounded-3xl border border-border bg-card/70 p-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">Slot {index + 1}</span>
                    <span className="rounded-full bg-card px-3 py-1 text-xs text-foreground">{item.platform}</span>
                  </div>
                  <span className="text-xs text-muted">{formatDateTime(item.time)}</span>
                </div>
                <p className="mt-4 text-sm leading-7 text-muted">{item.content}</p>
                <div className="mt-4 flex gap-2">
                  {mockAccounts
                    .filter((account) => account.platform === item.platform)
                    .map((account) => (
                      <span key={account._id} className="rounded-full bg-card px-3 py-1 text-xs text-foreground">
                        {account.username}
                      </span>
                    ))}
                </div>
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
