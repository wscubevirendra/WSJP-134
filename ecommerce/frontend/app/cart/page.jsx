
"use client";

import Image from "next/image";
import Link from "next/link";
import useCart from "@/hooks/useCart";

export default function CartPage() {

    const {
        items,
        removeItem,
        updateQuantity,
        subtotal,
        totalItems
    } = useCart();

    return (
        <section className="mx-auto max-w-6xl px-4 py-12 sm:py-16">

            <div className="mb-9 flex flex-wrap items-end justify-between gap-4">
                <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
                        Your edit
                    </p>

                    <h1 className="mt-2 font-serif text-3xl font-bold text-brand sm:text-4xl">
                        Shopping bag
                    </h1>
                </div>

                <Link href="/shop" className="text-sm font-semibold text-brand hover:underline">
                    Continue shopping →
                </Link>
            </div>

            {items.length === 0 ? (

                <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm">
                    <p className="text-4xl" aria-hidden="true">♡</p>

                    <h2 className="mt-4 font-serif text-2xl font-bold text-brand">
                        Your bag is waiting for something lovely
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                        Explore our collection and find a style that feels like you.
                    </p>

                    <Link
                        href="/shop"
                        className="mt-6 inline-flex rounded-full bg-brand px-7 py-3 text-sm font-semibold text-white hover:bg-brand-dark"
                    >
                        Explore the collection
                    </Link>
                </div>

            ) : (

                <div className="grid gap-8 lg:grid-cols-[1fr_350px]">

                    {/* Cart Items */}

                    <div className="divide-y divide-brand/10 rounded-2xl bg-white px-5 shadow-sm sm:px-7">

                        {items.map((product) => (

                            <article key={product.id} className="flex gap-4 py-5 sm:gap-6">

                                <div className="relative h-32 w-24 shrink-0 overflow-hidden rounded-xl bg-cream sm:h-40 sm:w-32">

                                    {product.thumbnail && (
                                        <Image
                                            src={product.thumbnail}
                                            alt={product.name}
                                            fill
                                            sizes="128px"
                                            className="object-cover"
                                        />
                                    )}

                                </div>

                                <div className="flex min-w-0 flex-1 flex-col justify-between sm:flex-row sm:items-center">

                                    <div>
                                        <h2 className="font-medium">
                                            {product.name}
                                        </h2>

                                        <p className="mt-1 text-sm font-semibold text-brand">
                                            ₹{product.price.toLocaleString("en-IN")}
                                        </p>

                                        {product.mrp > product.price && (
                                            <p className="text-xs text-gray-400 line-through">
                                                ₹{product.mrp.toLocaleString("en-IN")}
                                            </p>
                                        )}
                                    </div>

                                    <div className="mt-4 flex items-center justify-between gap-5 sm:mt-0 sm:flex-col sm:items-end">

                                        {/* Quantity */}

                                        <div className="flex items-center rounded-full border border-brand/15">

                                            <button
                                                type="button"
                                                aria-label={`Decrease quantity of ${product.name}`}
                                                onClick={() => updateQuantity(product.id, product.qty - 1)}
                                                className="px-3 py-1.5 text-brand hover:text-brand-dark"
                                            >
                                                −
                                            </button>

                                            <span className="min-w-7 text-center text-sm">
                                                {product.qty}
                                            </span>

                                            <button
                                                type="button"
                                                aria-label={`Increase quantity of ${product.name}`}
                                                onClick={() => updateQuantity(product.id, product.qty + 1)}
                                                className="px-3 py-1.5 text-brand hover:text-brand-dark"
                                            >
                                                +
                                            </button>

                                        </div>

                                        {/* Remove */}

                                        <button
                                            type="button"
                                            onClick={() => removeItem(product.id)}
                                            className="text-xs text-gray-500 underline hover:text-brand"
                                        >
                                            Remove
                                        </button>

                                    </div>

                                </div>

                            </article>

                        ))}

                    </div>

                    {/* Order Summary */}

                    <aside className="h-fit rounded-2xl bg-white p-6 shadow-sm">

                        <h2 className="font-serif text-xl font-bold text-brand">
                            Order summary
                        </h2>

                        <div className="mt-5 flex justify-between text-sm text-gray-600">
                            <span>Subtotal ({totalItems} items)</span>

                            <span>
                                ₹{subtotal.toLocaleString("en-IN")}
                            </span>
                        </div>

                        <div className="mt-3 flex justify-between text-sm text-gray-600">
                            <span>Shipping</span>

                            <span className="text-green-700">
                                Calculated at checkout
                            </span>
                        </div>

                        <div className="mt-5 border-t border-brand/10 pt-5">

                            <div className="flex justify-between font-semibold">
                                <span>Estimated total</span>

                                <span className="text-brand">
                                    ₹{subtotal.toLocaleString("en-IN")}
                                </span>
                            </div>

                            <Link
                                href="/checkout"
                                className="mt-6 block rounded-full bg-brand py-3 text-center text-sm font-semibold text-white hover:bg-brand-dark"
                            >
                                Continue to checkout
                            </Link>

                            <p className="mt-3 text-center text-xs text-gray-500">
                                Secure checkout · Easy returns
                            </p>

                        </div>

                    </aside>

                </div>

            )}

        </section>
    );
}
