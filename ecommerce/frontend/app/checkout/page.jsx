"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { readCart } from "@/lib/guestCart";

export default function CheckoutPage() {
  const [items, setItems] = useState([]);
  const [notice, setNotice] = useState("");
  const subtotal = items.reduce((total, item) => total + item.product.price * item.quantity, 0);

  useEffect(() => {
    setItems(readCart());
  }, []);

  function handleSubmit(event) {
    event.preventDefault();
    setNotice("Your details are ready, but online order placement is not available yet. Your cart has been saved.");
  }

  if (!items.length) {
    return (
      <section className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="font-serif text-3xl font-bold text-brand">Nothing to check out yet</h1>
        <p className="mt-3 text-sm text-gray-500">Add something lovely to your bag before checking out.</p>
        <Link href="/shop" className="mt-6 inline-flex rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white hover:bg-brand-dark">Explore the collection</Link>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">
      <div className="mb-9">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">Almost yours</p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-brand sm:text-4xl">Checkout</h1>
      </div>

      <div className="grid items-start gap-8 lg:grid-cols-[1fr_360px]">
        <form onSubmit={handleSubmit} className="space-y-6">
          <fieldset className="rounded-2xl bg-white p-5 shadow-sm sm:p-7">
            <legend className="px-1 font-serif text-xl font-bold text-brand">01 &nbsp; Contact details</legend>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium sm:col-span-2">Email address
                <input type="email" name="email" autoComplete="email" required className="mt-2 w-full rounded-xl border border-brand/15 bg-cream px-4 py-3 outline-none focus:border-brand" placeholder="you@example.com" />
              </label>
              <label className="text-sm font-medium">First name
                <input name="firstName" autoComplete="given-name" required className="mt-2 w-full rounded-xl border border-brand/15 bg-cream px-4 py-3 outline-none focus:border-brand" />
              </label>
              <label className="text-sm font-medium">Last name
                <input name="lastName" autoComplete="family-name" required className="mt-2 w-full rounded-xl border border-brand/15 bg-cream px-4 py-3 outline-none focus:border-brand" />
              </label>
              <label className="text-sm font-medium sm:col-span-2">Phone number
                <input type="tel" name="phone" autoComplete="tel" required className="mt-2 w-full rounded-xl border border-brand/15 bg-cream px-4 py-3 outline-none focus:border-brand" placeholder="+91" />
              </label>
            </div>
          </fieldset>

          <fieldset className="rounded-2xl bg-white p-5 shadow-sm sm:p-7">
            <legend className="px-1 font-serif text-xl font-bold text-brand">02 &nbsp; Delivery address</legend>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <label className="text-sm font-medium sm:col-span-2">Address
                <input name="address" autoComplete="street-address" required className="mt-2 w-full rounded-xl border border-brand/15 bg-cream px-4 py-3 outline-none focus:border-brand" placeholder="House number and street" />
              </label>
              <label className="text-sm font-medium">City
                <input name="city" autoComplete="address-level2" required className="mt-2 w-full rounded-xl border border-brand/15 bg-cream px-4 py-3 outline-none focus:border-brand" />
              </label>
              <label className="text-sm font-medium">State
                <input name="state" autoComplete="address-level1" required className="mt-2 w-full rounded-xl border border-brand/15 bg-cream px-4 py-3 outline-none focus:border-brand" />
              </label>
              <label className="text-sm font-medium sm:col-span-2">PIN code
                <input name="postalCode" autoComplete="postal-code" inputMode="numeric" required className="mt-2 w-full rounded-xl border border-brand/15 bg-cream px-4 py-3 outline-none focus:border-brand" />
              </label>
            </div>
          </fieldset>

          <fieldset className="rounded-2xl bg-white p-5 shadow-sm sm:p-7">
            <legend className="px-1 font-serif text-xl font-bold text-brand">03 &nbsp; Payment method</legend>
            <label className="mt-4 flex cursor-pointer items-start gap-3 rounded-xl border border-brand/15 p-4 text-sm">
              <input type="radio" name="payment" value="cod" defaultChecked className="mt-1 accent-brand" />
              <span><span className="font-semibold">Cash on delivery</span><span className="mt-1 block text-gray-500">Pay when your order arrives.</span></span>
            </label>
            <label className="mt-3 flex cursor-pointer items-start gap-3 rounded-xl border border-brand/15 p-4 text-sm">
              <input type="radio" name="payment" value="online" className="mt-1 accent-brand" />
              <span><span className="font-semibold">Online payment</span><span className="mt-1 block text-gray-500">UPI, cards and net banking.</span></span>
            </label>
          </fieldset>

          {notice && <p role="status" className="rounded-xl border border-gold/40 bg-white p-4 text-sm text-brand">{notice}</p>}
          <button type="submit" className="w-full rounded-full bg-brand py-3.5 font-semibold text-white hover:bg-brand-dark">
            Place order · ₹{subtotal.toLocaleString("en-IN")}
          </button>
        </form>

        <aside className="rounded-2xl bg-white p-6 shadow-sm">
          <h2 className="font-serif text-xl font-bold text-brand">Your order</h2>
          <div className="mt-5 space-y-4">
            {items.map(({ id, product, quantity }) => (
              <div key={id} className="flex justify-between gap-4 text-sm">
                <span className="text-gray-600">{product.name} <span className="text-gray-400">× {quantity}</span></span>
                <span className="shrink-0 font-medium">₹{(product.price * quantity).toLocaleString("en-IN")}</span>
              </div>
            ))}
          </div>
          <div className="mt-5 flex justify-between border-t border-brand/10 pt-5 font-semibold">
            <span>Total</span><span className="text-brand">₹{subtotal.toLocaleString("en-IN")}</span>
          </div>
          <Link href="/cart" className="mt-5 inline-block text-sm font-medium text-brand hover:underline">← Edit your bag</Link>
          <p className="mt-5 rounded-xl bg-cream p-4 text-xs leading-5 text-gray-600">Free shipping on orders above ₹999. Easy returns within 15 days.</p>
        </aside>
      </div>
    </section>
  );
}
