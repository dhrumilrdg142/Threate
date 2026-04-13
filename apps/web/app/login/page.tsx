import Link from "next/link";
import { AuthForm } from "@/components/forms/auth-form";

export default function LoginPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="surface-panel w-full max-w-md rounded-[2rem] border border-border p-8">
        <div className="mb-8">
          <p className="text-sm font-medium text-primary">Welcome back</p>
          <h1 className="mt-2 text-3xl font-semibold text-foreground">Login to your workspace</h1>
          <p className="mt-2 text-sm text-muted">Manage content pipelines, connected channels, and AI workflows.</p>
        </div>
        <AuthForm mode="login" />
        <p className="mt-6 text-sm text-muted">
          New here?{" "}
          <Link href="/signup" className="text-primary">
            Create an account
          </Link>
        </p>
      </div>
    </div>
  );
}
