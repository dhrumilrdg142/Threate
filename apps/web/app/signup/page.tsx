import Link from "next/link";
import { AuthForm } from "@/components/forms/auth-form";

export default function SignupPage() {
  return (
    <div className="flex min-h-screen items-center justify-center px-4">
      <div className="surface-panel w-full max-w-md rounded-[2rem] border border-border p-8">
        <div className="mb-8">
          <p className="text-sm font-medium text-primary">Get started</p>
          <h1 className="mt-2 text-3xl font-semibold text-foreground">Create your Threate account</h1>
          <p className="mt-2 text-sm text-muted">Go from idea to campaign with one AI-first social control center.</p>
        </div>
        <AuthForm mode="signup" />
        <p className="mt-6 text-sm text-muted">
          Already have an account?{" "}
          <Link href="/login" className="text-primary">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}
