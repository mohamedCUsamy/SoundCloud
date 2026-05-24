"use client";

import { Suspense, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { useAuthStore } from "@/lib/store/authStore";
import { loginSchema } from "@/lib/utils/validators";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { Logo } from "@/components/layout/Logo";
import { MOCK_CREDENTIALS } from "@/lib/api/mock/mock-user";

export default function LoginPage() {
  return (
    <Suspense fallback={null}>
      <LoginInner />
    </Suspense>
  );
}

function LoginInner() {
  const router = useRouter();
  const search = useSearchParams();
  const next = search?.get("next") ?? "/";

  const login = useAuthStore((s) => s.login);

  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<{ identifier?: string; password?: string; form?: string }>({});
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const parsed = loginSchema.safeParse({ identifier, password });
    if (!parsed.success) {
      const fieldErrors: typeof errors = {};
      for (const issue of parsed.error.issues) {
        const k = issue.path[0] as "identifier" | "password";
        fieldErrors[k] = issue.message;
      }
      setErrors(fieldErrors);
      return;
    }
    setErrors({});
    setBusy(true);
    try {
      await login(identifier, password);
      router.replace(next.startsWith("/") ? next : "/");
    } catch (err) {
      setErrors({
        form:
          err instanceof Error
            ? err.message
            : "Login failed. Please check your credentials.",
      });
    } finally {
      setBusy(false);
    }
  }

  function fillDemo() {
    setIdentifier(MOCK_CREDENTIALS.email);
    setPassword(MOCK_CREDENTIALS.password);
  }

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      {/* Left: brand panel */}
      <div className="hidden lg:flex relative overflow-hidden bg-gradient-to-br from-primary via-primary-container to-surface-container-low">
        <div className="absolute inset-0 opacity-30 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.6),transparent_60%)]" />
        <div className="relative z-10 flex flex-col justify-between p-12 text-text-primary w-full">
          <Logo />
          <div>
            <h1 className="text-headline-xl">Sound on.</h1>
            <p className="text-body-lg mt-3 max-w-md opacity-90">
              Discover, stream, and upload. The community pulse — front and center.
            </p>
          </div>
          <p className="text-label-sm opacity-70">
            © {new Date().getFullYear()} soundstream
          </p>
        </div>
      </div>

      {/* Right: form */}
      <div className="flex items-center justify-center px-6 py-12 bg-surface">
        <form onSubmit={handleSubmit} className="w-full max-w-sm">
          <div className="lg:hidden mb-8">
            <Logo />
          </div>
          <h2 className="text-headline-lg text-text-primary">Sign in</h2>
          <p className="text-body-md text-text-secondary mt-2">
            Welcome back. Pick up where you left off.
          </p>

          <div className="mt-8 flex flex-col gap-4">
            <Input
              label="Email or username"
              name="identifier"
              autoComplete="username"
              value={identifier}
              onChange={(e) => setIdentifier(e.target.value)}
              error={errors.identifier}
            />
            <Input
              label="Password"
              type="password"
              name="password"
              autoComplete="current-password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              error={errors.password}
            />

            {errors.form && (
              <div className="rounded bg-error/10 border border-error/40 text-error px-3 py-2 text-label-lg">
                {errors.form}
              </div>
            )}

            <Button type="submit" disabled={busy} size="lg" className="w-full">
              {busy ? "Signing in…" : "Sign in"}
            </Button>

            <button
              type="button"
              onClick={fillDemo}
              className="text-label-lg text-text-secondary hover:text-text-primary text-center mt-2"
            >
              Use demo credentials
            </button>
          </div>

          <p className="text-label-sm text-text-secondary mt-8 text-center">
            New here? Account creation isn&apos;t available in this preview.
          </p>
        </form>
      </div>
    </div>
  );
}
