"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import Image from "next/image";

export default function LoginPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const endpoint = mode === "login" ? "/api/auth/login" : "/api/auth/register";
      const body =
        mode === "login"
          ? { email, password }
          : { email, password, name, phone };

      const res = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(body),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Authentication failed");

      router.push("/menu");
      router.refresh();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-content px-margin-mobile max-w-md mx-auto py-8">
      <div className="text-center mb-8">
        <Image src="/logo.png" alt="Roops Delights" width={80} height={80} className="mx-auto mb-4" />
        <h1 className="font-headline-md text-primary mb-2">
          {mode === "login" ? "Welcome Back" : "Create Account"}
        </h1>
        <p className="font-body-sm text-on-surface-variant">
          {mode === "login"
            ? "Sign in to save your details for faster checkout."
            : "Register for a quicker ordering experience."}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {mode === "register" && (
          <>
            <input
              type="text"
              placeholder="Full name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="w-full bg-surface-container-low border border-outline-variant rounded-lg py-3 px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
            />
            <input
              type="tel"
              placeholder="Phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              required
              className="w-full bg-surface-container-low border border-outline-variant rounded-lg py-3 px-4 focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
            />
          </>
        )}
        <input
          type="email"
          placeholder="Email"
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
          minLength={6}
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
          {loading ? "Please wait..." : mode === "login" ? "Sign In" : "Create Account"}
        </button>
      </form>

      <p className="text-center mt-6 font-body-sm text-on-surface-variant">
        {mode === "login" ? "Don't have an account? " : "Already have an account? "}
        <button
          type="button"
          onClick={() => {
            setMode(mode === "login" ? "register" : "login");
            setError("");
          }}
          className="text-primary font-semibold"
        >
          {mode === "login" ? "Register" : "Sign In"}
        </button>
      </p>

      <p className="text-center mt-4 font-body-sm text-on-surface-variant">
        Or continue as a{" "}
        <Link href="/menu" className="text-primary font-semibold">
          guest
        </Link>
      </p>

      <div className="mt-8 pt-6 border-t border-outline-variant/30 text-center">
        <Link href="/admin/login" className="font-label-md text-on-surface-variant/60 hover:text-primary">
          Admin login
        </Link>
      </div>
    </div>
  );
}
