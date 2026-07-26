"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { authCredentialsSchema } from "@/lib/auth-schema";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

export default function SignupPage() {
  const router = useRouter();
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const formData = new FormData(event.currentTarget);
    const input = {
      username: formData.get("username"),
      password: formData.get("password"),
    };

    const parsed = authCredentialsSchema.safeParse(input);
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Invalid input");
      return;
    }

    setPending(true);

    try {
      const response = await fetch("/api/signup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed.data),
      });

      const data = (await response.json()) as { error?: string };

      if (!response.ok) {
        setError(data.error ?? "Failed to create account");
        return;
      }

      router.push("/login");
    } catch {
      setError("Failed to create account");
    } finally {
      setPending(false);
    }
  }

  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-form flex-col justify-center px-4 py-6 sm:px-6">
      <div className="absolute right-4 top-4 sm:right-6 sm:top-6">
        <ThemeToggle compact />
      </div>

      <h1 className="mb-4 text-heading-lg text-text-primary sm:mb-6">Sign up</h1>

      <form onSubmit={handleSubmit} className="w-full space-y-4">
        <div>
          <label htmlFor="username" className="mb-1 block text-body-sm font-medium text-text-primary">
            Username
          </label>
          <input
            id="username"
            name="username"
            type="text"
            autoComplete="username"
            required
            className="min-h-11 w-full rounded-sm border border-border-hairline bg-bg-surface px-md py-sm text-body-md text-text-primary transition-base focus-ring"
          />
        </div>

        <div>
          <label htmlFor="password" className="mb-1 block text-body-sm font-medium text-text-primary">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            autoComplete="new-password"
            required
            className="min-h-11 w-full rounded-sm border border-border-hairline bg-bg-surface px-md py-sm text-body-md text-text-primary transition-base focus-ring"
          />
        </div>

        {error && (
          <p role="alert" className="text-body-sm text-danger">
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="min-h-11 w-full rounded-full bg-brand-primary px-lg py-sm text-body-sm font-bold text-text-inverse shadow-card transition-base enabled:hover:brightness-105 disabled:opacity-50 focus-ring"
        >
          {pending ? "Creating account…" : "Sign up"}
        </button>
      </form>

      <p className="mt-4 text-body-sm text-text-secondary">
        Already have an account?{" "}
        <Link href="/login" className="text-brand-primary underline underline-offset-2">
          Log in
        </Link>
      </p>
    </main>
  );
}
