"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import api from "@/lib/api";

export default function VerifyOtpPage() {
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [verified, setVerified] = useState(false);

  useEffect(() => {
    setEmail(new URLSearchParams(window.location.search).get("email") || "");
  }, []);

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      await api.post("/user/verify-otp", {
        email: email.trim().toLowerCase(),
        otp,
      });
      setVerified(true);
    } catch (requestError) {
      setError(requestError.response?.data?.message || "We couldn't verify that code. Please check it and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section className="px-4 py-14 sm:py-20">
      <div className="mx-auto max-w-xl rounded-3xl bg-white px-6 py-10 text-center shadow-sm sm:px-12 sm:py-14">
        {verified ? (
          <>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-50 text-3xl text-green-700" aria-hidden="true">✓</div>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-gold">You&apos;re all set</p>
            <h1 className="mt-2 font-serif text-3xl font-bold text-brand">Email verified</h1>
            <p className="mt-3 text-sm leading-6 text-gray-500">Your account is ready. Sign in to start exploring Kurti Cove.</p>
            <Link href="/login" className="mt-7 inline-flex rounded-full bg-brand px-8 py-3 text-sm font-semibold text-white hover:bg-brand-dark">
              Continue to sign in
            </Link>
          </>
        ) : (
          <>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-cream text-2xl text-brand" aria-hidden="true">@</div>
            <p className="mt-6 text-xs font-semibold uppercase tracking-[0.2em] text-gold">One last step</p>
            <h1 className="mt-2 font-serif text-3xl font-bold text-brand">Verify your email</h1>
            <p className="mt-3 text-sm leading-6 text-gray-500">
              Enter the 6-digit code we sent to{" "}
              <span className="font-medium text-brand">{email || "your email address"}</span>.
              The code is valid for 2 minutes.
            </p>

            <form className="mt-8 space-y-5 text-left" onSubmit={handleSubmit}>
              <label className="block text-sm font-medium">
                Email address
                <input
                  type="email"
                  name="email"
                  autoComplete="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  className="mt-2 w-full rounded-xl border border-brand/15 bg-cream px-4 py-3 outline-none transition focus:border-brand"
                  placeholder="you@example.com"
                />
              </label>
              <label className="block text-sm font-medium">
                Verification code
                <input
                  type="text"
                  name="otp"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  pattern="[0-9]{6}"
                  maxLength={6}
                  value={otp}
                  onChange={(event) => setOtp(event.target.value.replace(/\D/g, "").slice(0, 6))}
                  required
                  className="mt-2 w-full rounded-xl border border-brand/15 bg-cream px-4 py-3 text-center text-xl tracking-[0.5em] outline-none transition focus:border-brand"
                  placeholder="••••••"
                />
              </label>
              {error && <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p>}
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-brand py-3 font-semibold text-white transition hover:bg-brand-dark disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? "Verifying..." : "Verify email"}
              </button>
            </form>

            <p className="mt-6 text-sm text-gray-500">
              Need help? <Link href="/contact" className="font-semibold text-brand hover:underline">Contact support</Link>
            </p>
          </>
        )}
      </div>
    </section>
  );
}
