"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Login failed");

      router.push("/admin/dashboard");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-primary-container flex items-center justify-center px-4">
      <div className="w-full max-w-md bg-surface-container-lowest rounded-2xl p-8 shadow-xl">
        <div className="text-center mb-8">
          <Image src="/logo.png" alt="Roops Delights" width={72} height={72} className="mx-auto mb-4" />
          <h1 className="font-headline-md text-primary mb-1">Admin Dashboard</h1>
          <p className="font-body-sm text-on-surface-variant">Sign in to manage orders</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="email"
            placeholder="Admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full bg-surface-container-low border border-outline-variant rounded-lg py-3 px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full bg-surface-container-low border border-outline-variant rounded-lg py-3 px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
          />

          {error && (
            <div className="bg-error-container text-error rounded-lg p-3 font-body-sm">{error}</div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-primary text-on-primary py-3 rounded-xl font-label-lg disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="text-center mt-6 font-label-md text-on-surface-variant/60">
          Default: admin@roopsdelights.com / admin123
        </p>
      </div>
    </div>
  );
}
