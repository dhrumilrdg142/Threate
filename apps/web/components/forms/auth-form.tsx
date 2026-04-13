"use client";

import { useRouter } from "next/navigation";
import { FormEvent, useState } from "react";
import { api } from "@/lib/api";
import { useAppStore } from "@/store/app-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useToast } from "@/components/ui/toast";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const router = useRouter();
  const { pushToast } = useToast();
  const setToken = useAppStore((state) => state.setToken);
  const setUser = useAppStore((state) => state.setUser);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      setLoading(true);
      const endpoint = mode === "login" ? "/auth/login" : "/auth/signup";
      const response = await api.post(endpoint, payload);
      setToken(response.data.data.token);
      setUser(response.data.data.user);
      pushToast(mode === "login" ? "Logged in successfully" : "Account created successfully", "success");
      router.push("/dashboard");
    } catch (error) {
      pushToast(error instanceof Error ? error.message : "Authentication failed", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {mode === "signup" ? <Input name="name" placeholder="Full name" required /> : null}
      <Input name="email" type="email" placeholder="Work email" required />
      <Input name="password" type="password" placeholder="Password" required />
      <Button className="w-full" disabled={loading}>
        {loading ? "Please wait..." : mode === "login" ? "Login" : "Create account"}
      </Button>
    </form>
  );
}
