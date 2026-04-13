"use client";

import { FormEvent, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";
import { api } from "@/lib/api";
import { mockAccounts, workflowDefaults } from "@/lib/mock-data";
import { useAppStore } from "@/store/app-store";
import type { Platform, SocialAccount } from "@/types";

export default function SettingsPage() {
  const { pushToast } = useToast();
  const searchParams = useSearchParams();
  const accounts = useAppStore((state) => state.accounts);
  const setAccounts = useAppStore((state) => state.setAccounts);
  const [connectingPlatform, setConnectingPlatform] = useState<Platform | null>(null);

  useEffect(() => {
    const status = searchParams.get("socialConnect");
    const platform = searchParams.get("platform");
    const message = searchParams.get("message");

    if (status === "success" && platform) {
      pushToast(`${platform} connected successfully`, "success");
    }

    if (status === "error" && platform) {
      pushToast(message ?? `Could not connect ${platform}`, "error");
    }
  }, [pushToast, searchParams]);

  useEffect(() => {
    const loadAccounts = async () => {
      try {
        const response = await api.get("/social-accounts");
        setAccounts(response.data.data.accounts as SocialAccount[]);
      } catch {
        setAccounts(mockAccounts);
      }
    };

    void loadAccounts();
  }, [setAccounts]);

  const handleSave = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    pushToast("Settings saved locally. Connect the API to persist changes.", "success");
  };

  const handleConnect = async (platform: Platform) => {
    try {
      setConnectingPlatform(platform);
      const response = await api.post(`/social-accounts/oauth/${platform}/start`);
      window.location.href = response.data.data.authorizationUrl as string;
    } catch (error) {
      pushToast(error instanceof Error ? error.message : `Could not connect ${platform}`, "error");
      setConnectingPlatform(null);
    }
  };

  const displayedAccounts = accounts.length ? accounts : mockAccounts;

  return (
    <DashboardShell>
      <div className="space-y-8">
        <SectionHeading
          eyebrow="Settings"
          title="Configure the platform around your team"
          description="Workspace admins configure the app once, while each end user connects their own social accounts securely with OAuth."
        />
        <div className="grid gap-6 xl:grid-cols-2">
          <Card>
            <CardHeader>
              <h3 className="text-xl font-semibold text-foreground">Profile and brand voice</h3>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSave} className="space-y-4">
                <Input placeholder="Your name" defaultValue="Morgan Lee" />
                <Input placeholder="Company" defaultValue="Threate Labs" />
                <Select defaultValue={workflowDefaults.timezone}>
                  <option value="Asia/Calcutta">Asia/Calcutta</option>
                  <option value="UTC">UTC</option>
                  <option value="America/New_York">America/New_York</option>
                </Select>
                <Textarea placeholder="Short bio" defaultValue="Building faster AI-assisted content systems for modern SaaS teams." />
                <Textarea placeholder="Brand voice guidance" defaultValue={workflowDefaults.brandVoice} />
                <Button>Save profile</Button>
              </form>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <h3 className="text-xl font-semibold text-foreground">AI and publishing defaults</h3>
            </CardHeader>
            <CardContent className="space-y-4">
              <Input placeholder="Encrypted Groq key reference" defaultValue="gsk_live_encrypted_reference" />
              <Select defaultValue="llama-3.3-70b-versatile">
                <option value="llama-3.3-70b-versatile">llama-3.3-70b-versatile</option>
                <option value="llama-3.1-8b-instant">llama-3.1-8b-instant</option>
                <option value="mixtral-8x7b-32768">mixtral-8x7b-32768</option>
              </Select>
              <Select defaultValue={workflowDefaults.approvalMode}>
                <option value="One-step review">One-step review</option>
                <option value="Draft then approve">Draft then approve</option>
              </Select>
              <Input placeholder="Publishing cadence" defaultValue={workflowDefaults.cadence} />
              <Button variant="secondary">Update AI configuration</Button>
              <div className="rounded-3xl border border-border bg-card/70 p-5 text-sm text-muted">
                Store provider secrets server-side only in production. The frontend surfaces the workflow, while the Express API owns secure persistence.
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
          <Card>
            <CardHeader>
              <h3 className="text-xl font-semibold text-foreground">Connected accounts</h3>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="rounded-3xl border border-border bg-card/70 p-5 text-sm text-muted">
                End users should not paste social media secrets into the app. In production, your team configures provider apps on the backend once,
                then every user clicks Connect and authorizes their own accounts from the frontend.
              </div>
              <div className="grid gap-3 md:grid-cols-3">
                {(["linkedin", "x", "instagram"] as Platform[]).map((platform) => (
                  <Button
                    key={platform}
                    variant="secondary"
                    type="button"
                    disabled={connectingPlatform === platform}
                    onClick={() => handleConnect(platform)}
                  >
                    {connectingPlatform === platform ? "Connecting..." : `Connect ${platform}`}
                  </Button>
                ))}
              </div>
              {displayedAccounts.map((account) => (
                <div key={account._id} className="rounded-3xl border border-border bg-card/70 p-5">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="font-medium text-foreground">{account.platform}</p>
                      <p className="mt-1 text-sm text-muted">{account.username}</p>
                    </div>
                    <Button variant="outline" size="sm" type="button" onClick={() => handleConnect(account.platform)}>
                      Reconnect
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="text-xl font-semibold text-foreground">Workspace notifications</h3>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-muted">
              <label className="flex items-center justify-between rounded-3xl border border-border bg-card/70 p-5">
                <span>Email me when scheduled publishing fails</span>
                <input type="checkbox" defaultChecked className="h-4 w-4 accent-[rgb(var(--color-primary))]" />
              </label>
              <label className="flex items-center justify-between rounded-3xl border border-border bg-card/70 p-5">
                <span>Show AI prompt suggestions in the generator</span>
                <input type="checkbox" defaultChecked className="h-4 w-4 accent-[rgb(var(--color-primary))]" />
              </label>
              <label className="flex items-center justify-between rounded-3xl border border-border bg-card/70 p-5">
                <span>Notify me before the weekly queue runs low</span>
                <input type="checkbox" defaultChecked className="h-4 w-4 accent-[rgb(var(--color-primary))]" />
              </label>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardShell>
  );
}
