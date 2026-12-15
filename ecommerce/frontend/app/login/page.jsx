"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    const formData = new FormData(event.currentTarget);
    try {
      await api.post("/user/login", {
        email: formData.get("email"),
        password: formData.get("password"),
      });
      router.push("/profile");
      router.refresh();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "We couldn't sign you in. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="px-4 py-14 sm:py-20">
      <div className="mx-auto grid max-w-5xl overflow-hidden rounded-3xl bg-white shadow-sm md:grid-cols-2">
        <div className="flex flex-col justify-center bg-brand px-8 py-12 text-white sm:px-12">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold">Welcome back</p>
          <h1 className="mt-4 font-serif text-4xl font-bold leading-tight">Your next favourite look is waiting.</h1>
          <p className="mt-5 max-w-sm text-sm leading-6 text-white/80">
            Sign in to pick up where you left off and keep your orders close.
          </p>
          <div className="mt-10 border-t border-white/20 pt-6 text-sm text-white/80">
            Thoughtful styles, made to feel like you.
          </div>
        </div>

        <div className="px-6 py-10 sm:px-12 sm:py-14">
          <p className="text-sm font-medium text-gold">KURTI COVE</p>
          <h2 className="mt-2 font-serif text-3xl font-bold text-brand">Sign in</h2>
          <p className="mt-2 text-sm text-gray-500">Enter your details to access your account.</p>

          <form className="mt-8 space-y-5" onSubmit={handleSubmit}>
            <label className="block text-sm font-medium">
              Email address
              <input
                type="email"
                name="email"
                autoComplete="email"
                required
                className="mt-2 w-full rounded-xl border border-brand/15 bg-cream px-4 py-3 outline-none transition focus:border-brand"
                placeholder="you@example.com"
              />
            </label>
            <label className="block text-sm font-medium">
              Password
              <input
                type="password"
                name="password"
                autoComplete="current-password"
                required
                className="mt-2 w-full rounded-xl border border-brand/15 bg-cream px-4 py-3 outline-none transition focus:border-brand"
                placeholder="Your password"
              />
            </label>
            {error && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-brand py-3 font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign in"}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-gray-500">
            New to Kurti Cove? <Link href="/register" className="font-semibold text-brand hover:underline">Create an account</Link>
          </p>
        </div>
      </div>
    </section>
  );
}
