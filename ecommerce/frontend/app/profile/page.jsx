"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import api from "@/lib/api";

export default function ProfilePage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [status, setStatus] = useState("loading");
  const [error, setError] = useState("");
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    let active = true;
    api.get("/user/auth/me")
      .then((response) => {
        if (active) {
          setUser(response.data.user);
          setStatus("ready");
        }
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.response?.data?.message || "Please sign in to view your profile.");
          setStatus("unauthenticated");
        }
      });

    return () => { active = false; };
  }, []);

  async function handleLogout() {
    setLoggingOut(true);
    setError("");
    try {
      await api.get("/user/logout");
      router.replace("/login");
      router.refresh();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "We couldn't sign you out. Please try again.");
      setLoggingOut(false);
    }
  }

  if (status === "loading") {
    return <div className="mx-auto max-w-3xl px-4 py-20 text-center text-sm text-gray-500">Loading your profile...</div>;
  }

  if (status === "unauthenticated") {
    return (
      <section className="mx-auto max-w-xl px-4 py-16 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Your account</p>
        <h1 className="mt-3 font-serif text-3xl font-bold text-brand">Sign in to see your profile</h1>
        <p className="mt-3 text-sm text-gray-500">{error}</p>
        <Link href="/login" className="mt-6 inline-flex rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white hover:bg-brand-dark">Sign in</Link>
      </section>
    );
  }

  const name = user?.name || "Kurti Cove customer";
  return (
    <section className="mx-auto max-w-5xl px-4 py-12 sm:py-16">
      <div className="mb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Your account</p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-brand sm:text-4xl">Hello, {name}</h1>
        <p className="mt-2 text-sm text-gray-500">Manage your account and keep track of your shopping.</p>
      </div>
      {error && <p role="alert" className="mb-5 rounded-xl bg-red-50 p-4 text-sm text-red-700">{error}</p>}

      <div className="grid gap-6 md:grid-cols-[280px_1fr]">
        <aside className="rounded-2xl bg-brand p-6 text-white">
          <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/15 font-serif text-2xl">
            {name.charAt(0).toUpperCase()}
          </div>
          <h2 className="mt-4 font-semibold">{name}</h2>
          <p className="mt-1 break-all text-sm text-white/75">{user?.email}</p>
          <button type="button" onClick={handleLogout} disabled={loggingOut} className="mt-7 rounded-full border border-white/40 px-5 py-2 text-sm font-medium hover:bg-white/10 disabled:opacity-60">
            {loggingOut ? "Signing out..." : "Sign out"}
          </button>
        </aside>

        <div className="space-y-4">
          <Link href="/orders" className="flex items-center justify-between rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md">
            <div><h2 className="font-serif text-xl font-bold text-brand">Your orders</h2><p className="mt-1 text-sm text-gray-500">View your order history and track deliveries.</p></div>
            <span className="text-xl text-gold" aria-hidden="true">→</span>
          </Link>
          <Link href="/cart" className="flex items-center justify-between rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md">
            <div><h2 className="font-serif text-xl font-bold text-brand">Your shopping bag</h2><p className="mt-1 text-sm text-gray-500">Review the pieces you have picked out.</p></div>
            <span className="text-xl text-gold" aria-hidden="true">→</span>
          </Link>
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="font-serif text-xl font-bold text-brand">Account details</h2>
            <dl className="mt-4 grid gap-4 text-sm sm:grid-cols-2">
              <div><dt className="text-gray-500">Name</dt><dd className="mt-1 font-medium">{name}</dd></div>
              <div><dt className="text-gray-500">Email</dt><dd className="mt-1 break-all font-medium">{user?.email || "—"}</dd></div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
