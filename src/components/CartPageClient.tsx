"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import type { Product } from "@/types";
import { formatPrice } from "@/lib/utils";

interface CartPageProps {
  products: Product[];
  whatsappNumber: string;
}

export function CartPageClient({ products, whatsappNumber }: CartPageProps) {
  const router = useRouter();
  const { items, updateQuantity, removeItem, clearCart, hydrated } = useCart();
  const [deliveryMethod, setDeliveryMethod] = useState<"pickup" | "delivery">("pickup");
  const [customerName, setCustomerName] = useState("");
  const [customerPhone, setCustomerPhone] = useState("");
  const [customerEmail, setCustomerEmail] = useState("");
  const [deliveryAddress, setDeliveryAddress] = useState("");
  const [notes, setNotes] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [itemsExpanded, setItemsExpanded] = useState(false);

  const PREVIEW_COUNT = 2;

  const cartProducts = useMemo(() => {
    return items
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        return { ...item, product };
      })
      .filter(Boolean) as Array<{
      productId: string;
      quantity: number;
      giftNote?: string;
      product: Product;
    }>;
  }, [items, products]);

  const subtotal = cartProducts.reduce(
    (sum, i) => sum + i.product.price * i.quantity,
    0
  );
  const total = subtotal;

  const handlePlaceOrder = async () => {
    if (!customerName.trim() || !customerPhone.trim()) {
      setError("Please enter your name and phone number.");
      return;
    }
    if (deliveryMethod === "delivery" && !deliveryAddress.trim()) {
      setError("Please enter your delivery address.");
      return;
    }
    if (cartProducts.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cartProducts.map((i) => ({
            productId: i.productId,
            quantity: i.quantity,
            giftNote: i.giftNote,
          })),
          customerName: customerName.trim(),
          customerPhone: customerPhone.trim(),
          customerEmail: customerEmail.trim() || undefined,
          deliveryMethod,
          deliveryAddress: deliveryMethod === "delivery" ? deliveryAddress.trim() : undefined,
          notes: notes.trim() || undefined,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "Failed to place order");
      }

      const order = await res.json();
      clearCart();
      router.push(`/order/${order.id}?whatsapp=${encodeURIComponent(whatsappNumber)}`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (!hydrated) {
    return (
      <div className="max-content px-margin-mobile max-w-2xl mx-auto py-16 text-center">
        <p className="font-body-md text-on-surface-variant">Loading your basket...</p>
      </div>
    );
  }

  if (cartProducts.length === 0) {
    return (
      <div className="max-content px-margin-mobile text-center py-16">
        <span className="material-symbols-outlined text-6xl text-on-surface-variant/40 mb-4 block">
          shopping_basket
        </span>
        <h1 className="font-headline-md text-primary mb-3">Your basket is empty</h1>
        <p className="font-body-md text-on-surface-variant mb-8">
          Browse our menu and add some delicious treats!
        </p>
        <Link
          href="/menu"
          className="inline-block bg-primary text-on-primary px-8 py-3 rounded-xl font-label-lg"
        >
          Browse Menu
        </Link>
      </div>
    );
  }

  return (
    <div className="max-content px-margin-mobile max-w-2xl mx-auto">
      <h1 className="font-headline-md text-on-surface mb-6">Checkout</h1>

      <section className="mb-8">
        <div className="clay-card rounded-xl overflow-hidden shadow-sm">
          <div className="px-4 pt-4 pb-2 flex items-center justify-between">
            <h2 className="font-headline-sm text-on-surface">
              Your Order ({cartProducts.length} item{cartProducts.length !== 1 ? "s" : ""})
            </h2>
            <span className="font-label-lg text-primary">{formatPrice(subtotal)}</span>
          </div>

          <div className="px-4 pb-2 space-y-2">
            {(itemsExpanded ? cartProducts : cartProducts.slice(0, PREVIEW_COUNT)).map(
              ({ product, quantity, productId }) => (
                <div
                  key={productId}
                  className="flex items-center gap-3 py-2 border-b border-outline-variant/15 last:border-0"
                >
                  <div className="w-12 h-12 rounded-lg overflow-hidden bg-surface-container relative shrink-0">
                    <Image src={product.image} alt={product.name} fill className="object-cover" />
                  </div>
                  <div className="flex-grow min-w-0">
                    <h3 className="font-label-lg text-on-surface truncate text-sm">
                      {product.name}
                    </h3>
                    <p className="font-label-md text-on-surface-variant/70 text-[11px]">
                      {quantity} × {formatPrice(product.price)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <div className="flex items-center bg-surface-container-low rounded-full px-1">
                      <button
                        type="button"
                        onClick={() => updateQuantity(productId, quantity - 1)}
                        className="w-6 h-6 flex items-center justify-center text-primary"
                      >
                        <span className="material-symbols-outlined text-[16px]">remove</span>
                      </button>
                      <span className="px-1.5 font-label-md text-[11px] min-w-[1rem] text-center">
                        {quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQuantity(productId, quantity + 1)}
                        className="w-6 h-6 flex items-center justify-center text-primary"
                      >
                        <span className="material-symbols-outlined text-[16px]">add</span>
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(productId)}
                      className="text-error/70 hover:text-error transition-colors"
                    >
                      <span className="material-symbols-outlined text-[18px]">delete</span>
                    </button>
                  </div>
                </div>
              )
            )}
          </div>

          {cartProducts.length > PREVIEW_COUNT && (
            <button
              type="button"
              onClick={() => setItemsExpanded((prev) => !prev)}
              className="w-full flex items-center justify-center gap-1.5 py-3 border-t border-outline-variant/20 text-primary font-label-lg hover:bg-surface-container-low transition-colors"
            >
              <span className="material-symbols-outlined text-[20px] transition-transform duration-200" style={{ transform: itemsExpanded ? "rotate(180deg)" : "rotate(0deg)" }}>
                expand_more
              </span>
              {itemsExpanded
                ? "Show less"
                : `Show ${cartProducts.length - PREVIEW_COUNT} more item${cartProducts.length - PREVIEW_COUNT !== 1 ? "s" : ""}`}
            </button>
          )}
        </div>
      </section>

      {/* Delivery method - no time slots */}
      <section className="mb-8">
        <h2 className="font-headline-md text-on-surface mb-4">How to Get It</h2>
        <div className="grid grid-cols-2 gap-3 mb-6">
          <button
            type="button"
            onClick={() => setDeliveryMethod("pickup")}
            className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
              deliveryMethod === "pickup"
                ? "border-primary bg-primary-fixed/30 text-primary"
                : "border-outline-variant bg-surface-container-lowest text-on-surface-variant"
            }`}
          >
            <span className="material-symbols-outlined mb-2">storefront</span>
            <span className="font-label-md">Local Pickup</span>
          </button>
          <button
            type="button"
            onClick={() => setDeliveryMethod("delivery")}
            className={`flex flex-col items-center justify-center p-4 rounded-xl border-2 transition-all ${
              deliveryMethod === "delivery"
                ? "border-primary bg-primary-fixed/30 text-primary"
                : "border-outline-variant bg-surface-container-lowest text-on-surface-variant"
            }`}
          >
            <span className="material-symbols-outlined mb-2">moped</span>
            <span className="font-label-md">Delivery</span>
          </button>
        </div>
      </section>

      {/* Customer details */}
      <section className="mb-8 space-y-4">
        <h2 className="font-headline-md text-on-surface">Your Details</h2>
        <p className="font-body-sm text-on-surface-variant">
          No account needed — order as a guest, or{" "}
          <Link href="/login" className="text-primary underline">
            sign in
          </Link>{" "}
          to save your details.
        </p>
        <input
          type="text"
          placeholder="Full name *"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          className="w-full bg-surface-container-low border border-outline-variant rounded-lg py-3 px-4 text-base focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
        />
        <input
          type="tel"
          placeholder="Phone number *"
          value={customerPhone}
          onChange={(e) => setCustomerPhone(e.target.value)}
          className="w-full bg-surface-container-low border border-outline-variant rounded-lg py-3 px-4 text-base focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
        />
        <input
          type="email"
          placeholder="Email (optional)"
          value={customerEmail}
          onChange={(e) => setCustomerEmail(e.target.value)}
          className="w-full bg-surface-container-low border border-outline-variant rounded-lg py-3 px-4 text-base focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none"
        />
        {deliveryMethod === "delivery" && (
          <textarea
            placeholder="Delivery address *"
            value={deliveryAddress}
            onChange={(e) => setDeliveryAddress(e.target.value)}
            rows={3}
            className="w-full bg-surface-container-low border border-outline-variant rounded-lg py-3 px-4 text-base focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none resize-none"
          />
        )}
        <textarea
          placeholder="Order notes (optional)"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          rows={2}
          className="w-full bg-surface-container-low border border-outline-variant rounded-lg py-3 px-4 text-base focus:ring-2 focus:ring-primary/20 focus:border-primary outline-none resize-none"
        />
      </section>

      {/* Summary */}
      <section className="mb-8 clay-card rounded-2xl p-6 shadow-sm">
        <h2 className="font-headline-sm text-on-surface mb-4">Order Summary</h2>
        <div className="space-y-2 text-on-surface-variant">
          <div className="flex justify-between">
            <span>Subtotal</span>
            <span>{formatPrice(subtotal)}</span>
          </div>
          <div className="flex justify-between">
            <span>{deliveryMethod === "pickup" ? "Pickup" : "Delivery"}</span>
            <span className="text-primary font-semibold">Free</span>
          </div>
          <div className="h-px bg-outline-variant/30 my-4" />
          <div className="flex justify-between">
            <span className="font-headline-sm text-on-surface">Total</span>
            <span className="font-headline-sm text-primary">{formatPrice(total)}</span>
          </div>
        </div>
      </section>

      {/* WhatsApp notice */}
      <div className="mb-6 bg-primary-fixed/40 border border-primary/20 rounded-xl p-4 flex gap-3">
        <span className="material-symbols-outlined text-primary shrink-0">chat</span>
        <p className="font-body-sm text-on-surface-variant">
          After placing your order, you&apos;ll receive an order number. Track your order anytime
          via WhatsApp — we&apos;ll keep you updated!
        </p>
      </div>

      {error && (
        <div className="mb-4 bg-error-container text-error rounded-lg p-3 font-body-sm">{error}</div>
      )}

      <button
        type="button"
        onClick={handlePlaceOrder}
        disabled={loading}
        className="w-full bg-primary text-on-primary py-4 rounded-xl font-headline-sm shadow-xl hover:bg-primary-container transition-colors active:scale-[0.98] disabled:opacity-60 mb-24 md:mb-8"
      >
        {loading ? "Placing Order..." : "Place Order"}
      </button>
    </div>
  );
}
