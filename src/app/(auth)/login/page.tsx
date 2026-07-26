"use client";

import Link from "next/link";
import { useActionState } from "react";
import { loginAction } from "./actions";
import { ThemeToggle } from "@/components/theme/ThemeToggle";

export default function LoginPage() {
  const [error, formAction, pending] = useActionState(loginAction, null);

  return (
    <main className="relative mx-auto flex min-h-screen w-full max-w-form flex-col justify-center px-4 py-6 sm:px-6">
      <div className="absolute right-4 top-4 sm:right-6 sm:top-6">
        <ThemeToggle compact />
      </div>

      <h1 className="mb-4 text-heading-lg text-text-primary sm:mb-6">Log in</h1>

      <form action={formAction} className="w-full space-y-4">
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
            autoComplete="current-password"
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
          {pending ? "Logging in…" : "Log in"}
        </button>
      </form>

      <p className="mt-4 text-body-sm text-text-secondary">
        No account?{" "}
        <Link href="/signup" className="text-brand-primary underline underline-offset-2">
          Sign up
        </Link>
      </p>
    </main>
  );
}
