"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import { Clipboard, Sparkles } from "lucide-react";
import { DashboardShell } from "@/components/layout/dashboard-shell";
import { SectionHeading } from "@/components/shared/section-heading";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { useToast } from "@/components/ui/toast";
import { api } from "@/lib/api";
import { contentIdeas, contentTemplates, workflowDefaults } from "@/lib/mock-data";

const fallbackPost = {
  content:
    "Launching a sharper social workflow starts with clearer systems. We built Threate to help teams generate better posts, move faster from draft to publish, and keep every channel aligned without the usual chaos.",
  hashtags: ["#AI", "#MarketingOps", "#SaaS"]
};

export default function GeneratorPage() {
  const { pushToast } = useToast();
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(fallbackPost);
  const [selectedIdea, setSelectedIdea] = useState(contentIdeas[0]);

  const handleGenerate = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      setLoading(true);
      const response = await api.post("/posts/generate", payload);
      setResult(response.data.data.generated);
      pushToast("Fresh AI draft generated", "success");
    } catch {
      setResult(fallbackPost);
      pushToast("Using a local preview draft because the API is unavailable", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = async () => {
    await navigator.clipboard.writeText(result.content);
    pushToast("Draft copied to clipboard", "success");
  };

  return (
    <DashboardShell>
      <div className="grid gap-6 xl:grid-cols-[0.92fr_1.08fr]">
        <div className="space-y-6">
          <SectionHeading
            eyebrow="Generator"
            title="Create platform-native posts in seconds"
            description="Fewer open fields, better defaults, and reusable prompt patterns so it is easier to get strong output on the first try."
          />

          <Card>
            <CardHeader>
              <h3 className="text-xl font-semibold text-foreground">Prompt controls</h3>
              <p className="text-sm text-muted">Use defaults, then adjust only the parts that matter.</p>
            </CardHeader>
            <CardContent className="space-y-5">
              <div className="grid gap-3 md:grid-cols-3">
                {contentTemplates.map((template) => (
                  <button
                    key={template.id}
                    type="button"
                    onClick={() => setSelectedIdea(template.description)}
                    className="rounded-3xl border border-border bg-card/70 p-4 text-left transition hover:border-primary/40 hover:bg-card"
                  >
                    <p className="font-medium text-foreground">{template.title}</p>
                    <p className="mt-2 text-sm leading-6 text-muted">{template.description}</p>
                  </button>
                ))}
              </div>

              <form onSubmit={handleGenerate} className="space-y-4">
                <Input name="topic" placeholder="Topic or campaign angle" defaultValue={selectedIdea} required />
                <div className="grid gap-4 md:grid-cols-2">
                  <Select name="platform" defaultValue="linkedin">
                    <option value="linkedin">LinkedIn</option>
                    <option value="x">X</option>
                    <option value="instagram">Instagram</option>
                  </Select>
                  <Select name="tone" defaultValue="professional">
                    <option value="professional">Professional</option>
                    <option value="bold">Bold</option>
                    <option value="friendly">Friendly</option>
                    <option value="educational">Educational</option>
                    <option value="witty">Witty</option>
                  </Select>
                </div>
                <Input name="callToAction" placeholder="CTA, for example: Book a demo" />
                <Input name="goal" placeholder={`Brand voice: ${workflowDefaults.brandVoice}`} />
                <Button className="w-full" disabled={loading}>
                  {loading ? "Generating..." : "Generate post"}
                </Button>
              </form>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <h3 className="text-xl font-semibold text-foreground">Idea bank</h3>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              {contentIdeas.map((idea) => (
                <button
                  key={idea}
                  type="button"
                  onClick={() => setSelectedIdea(idea)}
                  className="rounded-full border border-border bg-card/70 px-4 py-2 text-sm text-foreground transition hover:border-primary/40 hover:text-primary"
                >
                  {idea}
                </button>
              ))}
            </CardContent>
          </Card>
        </div>

        <Card className="min-h-[640px]">
          <CardHeader>
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-xl font-semibold text-foreground">AI output</h3>
                <p className="mt-1 text-sm text-muted">Keep the output centered, then copy, refine, or move straight into scheduling.</p>
              </div>
              <div className="inline-flex items-center rounded-full border border-border bg-card/70 px-3 py-1 text-xs font-medium text-primary">
                <Sparkles className="mr-2 h-3.5 w-3.5" />
                Ready to publish
              </div>
            </div>
          </CardHeader>
          <CardContent className="space-y-5">
            <Textarea value={result.content} readOnly className="min-h-[320px]" />
            <div className="rounded-3xl border border-border bg-card/70 p-5">
              <p className="text-sm font-medium text-foreground">Suggested hashtags</p>
              <div className="mt-3 flex flex-wrap gap-2">
                {result.hashtags.map((tag) => (
                  <span key={tag} className="rounded-full bg-primary/10 px-3 py-1 text-sm text-primary">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-3">
              <Button onClick={handleCopy} variant="secondary" type="button">
                <Clipboard className="mr-2 h-4 w-4" />
                Copy draft
              </Button>
              <Button variant="outline" asChild>
                <Link href="/scheduler">Send to scheduler</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardShell>
  );
}
